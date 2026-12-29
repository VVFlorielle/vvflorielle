import express from 'express';
import cors from 'cors';
import pg from 'pg';

const { Pool } = pg;

const app = express();
const PORT = Number(process.env.PORT || 3000);
const DEFAULT_STORE_CODE = normalizeStoreCode(process.env.STORE_CODE) || 'florielle';
const DATABASE_URL = (process.env.DATABASE_URL || '').trim();
const ENV_APPS_SCRIPT_WEBHOOK_URL = (process.env.APPS_SCRIPT_WEBHOOK_URL || '').trim();

const STORE_META = {
  florielle: {
    name: 'V&V Florielle',
    domain: 'https://vvflorielle.pages.dev/',
    hotline: '0973.973.161',
    address: '105 Doãn Kế Thiện, Phú Diễn, Hà Nội',
    logo: 'https://vvflorielle.pages.dev/logo-vvflorielle-square.webp',
    webhookUrl:
      'https://script.google.com/macros/s/AKfycbyVgQBIRrzEZPu0tOZfY6gZNbeYJLaiLSgPL3pT29zRCsMJEeEqWcays4ZROZFphsGw/exec'
  },
  anvat: {
    name: 'Bummi',
    domain: 'https://bummi.pages.dev/',
    hotline: '0973.973.161',
    address: '105 Doãn Kế Thiện, Phú Diễn, Hà Nội',
    logo: 'https://bummi.pages.dev/bummi-icon.png',
    webhookUrl:
      'https://script.google.com/macros/s/AKfycbzVo0owiW1urYaeteIS2KarnoBPbE2Mfo_4gOctR3Ur5ZzlO_yUlQAHH4yO5IrhZIpKvA/exec'
  }
};

const DEFAULT_CORS_ORIGINS = [
  'https://vvflorielle.pages.dev',
  'https://bummi.pages.dev',
  'https://vvbrandgateway.pages.dev',
  'https://tiemnhovv.pages.dev',
  'https://vvanvat.pages.dev',
  'http://localhost:5173',
  'http://localhost:4173',
  'http://localhost:5180'
];

const configuredOrigins = (process.env.CORS_ORIGINS || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

const allowedOrigins = new Set(configuredOrigins.length > 0 ? configuredOrigins : DEFAULT_CORS_ORIGINS);

app.use(
  cors({
    origin(origin, callback) {
      if (
        !origin ||
        allowedOrigins.has(origin) ||
        /^https:\/\/[a-z0-9-]+\.(vvflorielle|bummi|vvbrandgateway|tiemnhovv)\.pages\.dev$/i.test(origin)
      ) {
        callback(null, true);
        return;
      }
      callback(null, true);
    },
    credentials: false
  })
);

app.use(express.json({ limit: '15mb' }));

if (!DATABASE_URL) {
  console.warn('[API] DATABASE_URL is not set. Database endpoints will return 503 until configured.');
}

const pool = DATABASE_URL
  ? new Pool({
      connectionString: DATABASE_URL,
      ssl: DATABASE_URL.includes('localhost') || DATABASE_URL.includes('127.0.0.1')
        ? false
        : { rejectUnauthorized: false }
    })
  : null;

function normalizeStoreCode(raw) {
  const val = String(raw || '').trim().toLowerCase();
  if (val === 'florielle' || val === 'anvat') return val;
  return null;
}

function inferStoreCodeFromPayload(item, fallback = 'florielle') {
  const explicit =
    normalizeStoreCode(item?.storeCode) ||
    normalizeStoreCode(item?.storeId) ||
    normalizeStoreCode(item?.card?.storeCode) ||
    normalizeStoreCode(item?.customer?.storeCode) ||
    normalizeStoreCode(item?.components?.storeCode);
  if (explicit) return explicit;

  const id = String(item?.id || '').trim();
  if (/^(BM|AV)-?/i.test(id) || /^(mc|mt|lm|av|bm|du|cb|snack)-/i.test(id)) return 'anvat';

  const cat = String(item?.categoryId || item?.category || '').trim();
  if (['my-cay', 'my-tron', 'lau-mini', 'an-vat-chien', 'tra-tra-sua', 'combo-nhom'].includes(cat)) {
    return 'anvat';
  }

  return DEFAULT_STORE_CODE || fallback;
}

let dbReady = false;

async function ensureSchema() {
  if (!pool) return;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS vv_orders (
      id TEXT PRIMARY KEY,
      store_code TEXT NOT NULL DEFAULT 'florielle',
      status TEXT NOT NULL DEFAULT 'PENDING',
      payload JSONB NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_vv_orders_store_created
      ON vv_orders (store_code, created_at DESC);
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS vv_products (
      id TEXT PRIMARY KEY,
      store_code TEXT NOT NULL DEFAULT 'florielle',
      is_archived BOOLEAN NOT NULL DEFAULT FALSE,
      payload JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_vv_products_store_archived
      ON vv_products (store_code, is_archived);
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS vv_admin_alerts (
      id TEXT PRIMARY KEY,
      store_code TEXT NOT NULL DEFAULT 'florielle',
      order_id TEXT NOT NULL DEFAULT '',
      title TEXT NOT NULL,
      message TEXT NOT NULL,
      alert_type TEXT NOT NULL DEFAULT 'WARNING',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_vv_admin_alerts_store_created
      ON vv_admin_alerts (store_code, created_at DESC);
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS vv_store_config (
      store_code TEXT PRIMARY KEY,
      payload JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  dbReady = true;
}

const lastHousekeepingByStore = new Map();
const HOUSEKEEPING_THROTTLE_MS = 2 * 60 * 1000;
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

function formatDurationLeftVi(msLeft) {
  const safe = Math.max(0, Math.floor(msLeft / 1000));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  if (hrs > 0) return `${hrs} giờ ${mins} phút`;
  return `${Math.max(1, mins)} phút`;
}

async function dispatchReminderWebhook(webhookUrl, payload) {
  if (!webhookUrl || !webhookUrl.startsWith('http')) return false;
  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    return res.ok;
  } catch (err) {
    console.warn('[Cron] Email reminder webhook dispatch error:', err?.message || err);
    return false;
  }
}

async function runHousekeeping(targetStore = null) {
  if (!pool) return { checked: 0, expired: 0, remindersSent: 0, deletedCancelled: 0, deletedDrafts: 0 };
  if (!dbReady) await ensureSchema();

  const store = normalizeStoreCode(targetStore) || DEFAULT_STORE_CODE;
  const result = store
    ? await pool.query('SELECT id, store_code, status, payload, created_at, updated_at FROM vv_orders WHERE store_code = $1', [store])
    : await pool.query('SELECT id, store_code, status, payload, created_at, updated_at FROM vv_orders');

  const now = Date.now();
  let expired = 0;
  let remindersSent = 0;
  let deletedCancelled = 0;
  let deletedDrafts = 0;

  for (const row of result.rows) {
    const sc = row.store_code || 'florielle';
    const meta = STORE_META[sc] || STORE_META.florielle;
    const payload = row.payload && typeof row.payload === 'object' ? { ...row.payload } : {};
    const webhookUrl = ENV_APPS_SCRIPT_WEBHOOK_URL || String(payload.reminderWebhookUrl || '').trim() || meta.webhookUrl;
    const createdAtMs = Number(payload.createdAtMs) || new Date(row.created_at).getTime() || now;

    const isUnpaidFullDraft =
      Boolean(payload.isUnpaidFullDraft) &&
      !Boolean(payload.isDepositPaid) &&
      (row.status === 'DRAFT' || row.status === 'PENDING' || row.status === 'WAITING_DEPOSIT');

    if (isUnpaidFullDraft) {
      const expiresAtMs = Number(payload.draftExpiresAtMs) || createdAtMs + DAY_MS;
      if (now >= expiresAtMs) {
        const nextPayload = {
          ...payload,
          id: row.id,
          storeCode: sc,
          status: 'CANCELLED',
          isUnpaidFullDraft: false,
          cancelledAtMs: now,
          cancelledBy: 'SYSTEM_EXPIRED',
          depositStatus: 'REJECTED',
          cancellationReason:
            payload.draftExpiredReason || 'Quá thời hạn thanh toán 100% (hệ thống tự động hủy)'
        };
        await pool.query(
          'UPDATE vv_orders SET status = $1, payload = $2::jsonb, updated_at = NOW() WHERE id = $3 AND store_code = $4',
          ['CANCELLED', JSON.stringify(nextPayload), row.id, sc]
        );
        expired++;

        if (payload.customerEmail && webhookUrl) {
          const ok = await dispatchReminderWebhook(webhookUrl, {
            action: 'SEND_ORDER_REMINDER_EMAIL',
            reminderType: 'EXPIRED_AUTO_CANCEL',
            recipient: payload.customerEmail,
            orderId: row.id,
            customerName: payload.senderName || 'Quý khách',
            totalAmount: Number(payload.totalAmount || 0),
            storeName: meta.name,
            storeHotline: meta.hotline,
            storeAddress: meta.address,
            storeDomain: meta.domain,
            storeLogo: meta.logo,
            reason: nextPayload.cancellationReason
          });
          if (ok) remindersSent++;
        }
        continue;
      }

      if (payload.customerEmail && webhookUrl) {
        const elapsedHours = (now - createdAtMs) / (60 * 60 * 1000);
        const reached = [6, 12, 18].filter((m) => elapsedHours >= m);
        const alreadySent = Array.isArray(payload.emailedMilestones) ? payload.emailedMilestones : [];
        const unsent = reached.filter((m) => !alreadySent.includes(m));
        if (unsent.length > 0) {
          const latestMilestone = unsent[unsent.length - 1];
          const updatedPayload = {
            ...payload,
            emailedMilestones: [...new Set([...alreadySent, ...reached])]
          };
          await pool.query(
            'UPDATE vv_orders SET payload = $1::jsonb, updated_at = NOW() WHERE id = $2 AND store_code = $3',
            [JSON.stringify(updatedPayload), row.id, sc]
          );
          const ok = await dispatchReminderWebhook(webhookUrl, {
            action: 'SEND_ORDER_REMINDER_EMAIL',
            reminderType: 'REMINDER_6H',
            milestoneHours: latestMilestone,
            recipient: payload.customerEmail,
            orderId: row.id,
            customerName: payload.senderName || 'Quý khách',
            totalAmount: Number(payload.totalAmount || 0),
            remainingText: formatDurationLeftVi(expiresAtMs - now),
            expiryLabel: payload.draftExpiryLabel || '24 giờ',
            storeName: meta.name,
            storeHotline: meta.hotline,
            storeAddress: meta.address,
            storeDomain: meta.domain,
            storeLogo: meta.logo
          });
          if (ok) remindersSent++;
        }
      }
      continue;
    }

    if (row.status === 'CANCELLED') {
      const cancelledAtMs =
        Number(payload.cancelledAtMs) || new Date(row.updated_at || row.created_at).getTime() || now;
      const needsRefundAudit =
        payload.refundStatus === 'PENDING_REFUND' ||
        (Boolean(payload.isDepositPaid) && payload.refundStatus !== 'REFUNDED');
      if (!needsRefundAudit && now - cancelledAtMs >= SEVEN_DAYS_MS) {
        await pool.query('DELETE FROM vv_orders WHERE id = $1 AND store_code = $2', [row.id, sc]);
        deletedCancelled++;
      }
      continue;
    }

    if (row.status === 'DRAFT') {
      const draftAtMs =
        Number(payload.draftCreatedAtMs) || Number(payload.createdAtMs) || new Date(row.updated_at || row.created_at).getTime() || now;
      if (now - draftAtMs >= THIRTY_DAYS_MS) {
        await pool.query('DELETE FROM vv_orders WHERE id = $1 AND store_code = $2', [row.id, sc]);
        deletedDrafts++;
      }
    }
  }

  await pool.query("DELETE FROM vv_admin_alerts WHERE created_at < NOW() - INTERVAL '7 days'");

  return {
    checked: result.rows.length,
    expired,
    remindersSent,
    deletedCancelled,
    deletedDrafts
  };
}

async function requireDb(req, res, next) {
  if (!pool) {
    res.status(503).json({ error: 'DATABASE_URL chưa được cấu hình trên Render' });
    return;
  }
  if (!dbReady) {
    try {
      await ensureSchema();
    } catch (err) {
      console.error('[DB] Schema init failed:', err);
      res.status(500).json({ error: 'Không thể khởi tạo cấu trúc bảng Neon DB' });
      return;
    }
  }
  next();
}

app.get('/api/health', async (req, res) => {
  if (!pool) {
    res.status(200).json({
      status: 'degraded',
      database: 'Not configured',
      storeCode: DEFAULT_STORE_CODE || 'all',
      timestamp: new Date().toISOString()
    });
    return;
  }
  try {
    if (!dbReady) await ensureSchema();
    await pool.query('SELECT 1');
    res.json({
      status: 'online',
      database: 'Neon PostgreSQL Connected',
      storeCode: DEFAULT_STORE_CODE || 'all',
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error('[API] Health check DB error:', err);
    res.status(500).json({
      status: 'error',
      database: 'Neon connection failed',
      message: err.message
    });
  }
});

// ---------------- ORDERS ----------------

app.get('/api/orders', requireDb, async (req, res) => {
  try {
    const queryStore = normalizeStoreCode(req.query.storeCode) || DEFAULT_STORE_CODE;
    const throttleKey = queryStore || 'all';
    const lastRun = lastHousekeepingByStore.get(throttleKey) || 0;
    if (Date.now() - lastRun >= HOUSEKEEPING_THROTTLE_MS) {
      lastHousekeepingByStore.set(throttleKey, Date.now());
      await runHousekeeping(queryStore).catch((err) =>
        console.warn('[Cron] Lazy housekeeping warning:', err?.message || err)
      );
    }

    const result = queryStore
      ? await pool.query(
          'SELECT id, store_code, status, payload, created_at FROM vv_orders WHERE store_code = $1 ORDER BY created_at DESC',
          [queryStore]
        )
      : await pool.query(
          'SELECT id, store_code, status, payload, created_at FROM vv_orders ORDER BY created_at DESC'
        );

    const list = result.rows.map((row) => ({
      ...(row.payload && typeof row.payload === 'object' ? row.payload : {}),
      id: row.id,
      storeCode: row.store_code,
      status: row.status
    }));
    res.json(list);
  } catch (err) {
    console.error('[API] GET /api/orders error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/orders', requireDb, async (req, res) => {
  try {
    const body = req.body || {};
    const orderId = String(body.id || '').trim();
    if (!orderId) {
      res.status(400).json({ error: 'Thiếu mã đơn hàng id' });
      return;
    }

    const storeCode = DEFAULT_STORE_CODE || inferStoreCodeFromPayload(body);
    const status = String(body.status || 'PENDING').toUpperCase().trim();
    const payload = {
      ...body,
      id: orderId,
      storeCode,
      storeId: storeCode,
      status
    };

    await pool.query(
      `INSERT INTO vv_orders (id, store_code, status, payload, updated_at)
       VALUES ($1, $2, $3, $4::jsonb, NOW())
       ON CONFLICT (id) DO UPDATE SET
         store_code = EXCLUDED.store_code,
         status = EXCLUDED.status,
         payload = EXCLUDED.payload,
         updated_at = NOW()`,
      [orderId, storeCode, status, JSON.stringify(payload)]
    );

    res.json({ success: true, orderId, storeCode });
  } catch (err) {
    console.error('[API] POST /api/orders error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/orders/:id', requireDb, async (req, res) => {
  try {
    const orderId = String(req.params.id || '').trim();
    if (!orderId) {
      res.status(400).json({ error: 'Thiếu mã đơn hàng cần xóa' });
      return;
    }

    const queryStore = normalizeStoreCode(req.query.storeCode) || DEFAULT_STORE_CODE;
    const result = queryStore
      ? await pool.query('DELETE FROM vv_orders WHERE id = $1 AND store_code = $2 RETURNING id', [orderId, queryStore])
      : await pool.query('DELETE FROM vv_orders WHERE id = $1 RETURNING id', [orderId]);

    res.json({
      success: true,
      deletedId: orderId,
      deletedCount: result.rowCount || 0
    });
  } catch (err) {
    console.error('[API] DELETE /api/orders/:id error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/orders/bulk-delete', requireDb, async (req, res) => {
  try {
    const rawIds = Array.isArray(req.body?.ids) ? req.body.ids : [];
    const ids = [...new Set(rawIds.map((id) => String(id || '').trim()).filter(Boolean))];
    if (ids.length === 0) {
      res.json({ success: true, deletedIds: [], deletedCount: 0 });
      return;
    }

    const queryStore = normalizeStoreCode(req.body?.storeCode) || DEFAULT_STORE_CODE;
    const result = queryStore
      ? await pool.query(
          'DELETE FROM vv_orders WHERE id = ANY($1::text[]) AND store_code = $2 RETURNING id',
          [ids, queryStore]
        )
      : await pool.query('DELETE FROM vv_orders WHERE id = ANY($1::text[]) RETURNING id', [ids]);

    res.json({
      success: true,
      deletedIds: result.rows.map((r) => r.id),
      deletedCount: result.rowCount || 0
    });
  } catch (err) {
    console.error('[API] POST /api/orders/bulk-delete error:', err);
    res.status(500).json({ error: err.message });
  }
});

// ---------------- PRODUCTS ----------------

app.get('/api/products', requireDb, async (req, res) => {
  try {
    const queryStore = normalizeStoreCode(req.query.storeCode) || DEFAULT_STORE_CODE;
    const includeArchived = req.query.includeArchived === 'true';

    let sql = 'SELECT id, store_code, is_archived, payload FROM vv_products WHERE 1=1';
    const params = [];

    if (queryStore) {
      params.push(queryStore);
      sql += ` AND store_code = $${params.length}`;
    }
    if (!includeArchived) {
      sql += ' AND is_archived = FALSE';
    }
    sql += ' ORDER BY updated_at DESC';

    const result = await pool.query(sql, params);
    const list = result.rows.map((row) => ({
      ...(row.payload && typeof row.payload === 'object' ? row.payload : {}),
      id: row.id,
      storeCode: row.store_code,
      isArchived: Boolean(row.is_archived)
    }));
    res.json(list);
  } catch (err) {
    console.error('[API] GET /api/products error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/products', requireDb, async (req, res) => {
  try {
    const body = req.body || {};
    const productId = String(body.id || '').trim();
    if (!productId) {
      res.status(400).json({ error: 'Thiếu mã sản phẩm id' });
      return;
    }

    const storeCode = DEFAULT_STORE_CODE || inferStoreCodeFromPayload(body);
    const isArchived = Boolean(body.isArchived);
    const payload = {
      ...body,
      id: productId,
      storeCode,
      storeId: storeCode,
      isArchived
    };

    await pool.query(
      `INSERT INTO vv_products (id, store_code, is_archived, payload, updated_at)
       VALUES ($1, $2, $3, $4::jsonb, NOW())
       ON CONFLICT (id) DO UPDATE SET
         store_code = EXCLUDED.store_code,
         is_archived = EXCLUDED.is_archived,
         payload = EXCLUDED.payload,
         updated_at = NOW()`,
      [productId, storeCode, isArchived, JSON.stringify(payload)]
    );

    res.json({ success: true, productId, storeCode, isArchived });
  } catch (err) {
    console.error('[API] POST /api/products error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/products/:id', requireDb, async (req, res) => {
  try {
    const productId = String(req.params.id || '').trim();
    if (!productId) {
      res.status(400).json({ error: 'Thiếu mã sản phẩm' });
      return;
    }

    const hardDelete = req.query.hard === 'true';
    const queryStore = normalizeStoreCode(req.query.storeCode) || DEFAULT_STORE_CODE;

    if (hardDelete) {
      const result = queryStore
        ? await pool.query('DELETE FROM vv_products WHERE id = $1 AND store_code = $2 RETURNING id', [productId, queryStore])
        : await pool.query('DELETE FROM vv_products WHERE id = $1 RETURNING id', [productId]);
      res.json({ success: true, productId, deletedCount: result.rowCount || 0 });
      return;
    }

    const result = queryStore
      ? await pool.query(
          'UPDATE vv_products SET is_archived = TRUE, updated_at = NOW() WHERE id = $1 AND store_code = $2 RETURNING id',
          [productId, queryStore]
        )
      : await pool.query(
          'UPDATE vv_products SET is_archived = TRUE, updated_at = NOW() WHERE id = $1 RETURNING id',
          [productId]
        );

    res.json({ success: true, productId, archivedCount: result.rowCount || 0 });
  } catch (err) {
    console.error('[API] DELETE /api/products/:id error:', err);
    res.status(500).json({ error: err.message });
  }
});

// ---------------- ADMIN ALERTS & CRON HOUSEKEEPING ----------------

app.get('/api/admin-alerts', requireDb, async (req, res) => {
  try {
    const queryStore = normalizeStoreCode(req.query.storeCode) || DEFAULT_STORE_CODE;
    const result = queryStore
      ? await pool.query(
          'SELECT id, store_code, order_id, title, message, alert_type, created_at FROM vv_admin_alerts WHERE store_code = $1 ORDER BY created_at DESC LIMIT 50',
          [queryStore]
        )
      : await pool.query(
          'SELECT id, store_code, order_id, title, message, alert_type, created_at FROM vv_admin_alerts ORDER BY created_at DESC LIMIT 50'
        );
    res.json(
      result.rows.map((r) => ({
        id: r.id,
        storeCode: r.store_code,
        orderId: r.order_id,
        title: r.title,
        message: r.message,
        type: r.alert_type,
        createdAt: r.created_at
      }))
    );
  } catch (err) {
    console.error('[API] GET /api/admin-alerts error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/admin-alerts', requireDb, async (req, res) => {
  try {
    const body = req.body || {};
    const storeCode = DEFAULT_STORE_CODE || inferStoreCodeFromPayload(body);
    const id = String(body.id || `alert-${Date.now()}-${Math.floor(Math.random() * 1000)}`).trim();
    const orderId = String(body.orderId || '').trim();
    const title = String(body.title || 'Thông báo đơn hàng').trim();
    const message = String(body.message || '').trim();
    const alertType = String(body.type || 'WARNING').trim().toUpperCase();

    await pool.query(
      `INSERT INTO vv_admin_alerts (id, store_code, order_id, title, message, alert_type)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (id) DO NOTHING`,
      [id, storeCode, orderId, title, message, alertType]
    );
    res.json({ success: true, id, storeCode });
  } catch (err) {
    console.error('[API] POST /api/admin-alerts error:', err);
    res.status(500).json({ error: err.message });
  }
});

const handleCronHousekeeping = async (req, res) => {
  try {
    const targetStore = normalizeStoreCode(req.query?.storeCode || req.body?.storeCode) || DEFAULT_STORE_CODE;
    const summary = await runHousekeeping(targetStore);
    res.json({
      success: true,
      storeCode: targetStore || 'all',
      ...summary,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error('[API] Housekeeping error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// ---------------- FULL STORE CONFIG & CMS SYNC (JSONB Merge) ----------------

app.get('/api/store-config', requireDb, async (req, res) => {
  try {
    const storeCode = normalizeStoreCode(req.query.store || req.query.storeCode) || DEFAULT_STORE_CODE || 'florielle';
    const result = await pool.query(
      'SELECT payload, updated_at FROM vv_store_config WHERE store_code = $1',
      [storeCode]
    );
    if (result.rows.length === 0) {
      return res.json({ success: true, storeCode, config: null });
    }
    return res.json({
      success: true,
      storeCode,
      config: result.rows[0].payload,
      updatedAt: result.rows[0].updated_at
    });
  } catch (err) {
    console.error('[API] GET /api/store-config error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/store-config', requireDb, async (req, res) => {
  try {
    const body = req.body || {};
    const storeCode = normalizeStoreCode(body.storeCode || req.query.store) || DEFAULT_STORE_CODE || 'florielle';
    const config = body.config && typeof body.config === 'object' ? body.config : {};
    await pool.query(
      `INSERT INTO vv_store_config (store_code, payload, updated_at)
       VALUES ($1, $2::jsonb, NOW())
       ON CONFLICT (store_code) DO UPDATE SET
         payload = COALESCE(vv_store_config.payload, '{}'::jsonb) || EXCLUDED.payload,
         updated_at = NOW()`,
      [storeCode, JSON.stringify(config)]
    );
    return res.json({ success: true, storeCode });
  } catch (err) {
    console.error('[API] POST /api/store-config error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/cron/housekeeping', requireDb, handleCronHousekeeping);
app.post('/api/cron/housekeeping', requireDb, handleCronHousekeeping);

ensureSchema().catch((err) => {
  console.warn('[DB] Startup ensureSchema warning:', err.message);
});

app.listen(PORT, () => {
  console.log(`[API] vvflorielle backend listening on port ${PORT} (store: ${DEFAULT_STORE_CODE || 'all'})`);
});
