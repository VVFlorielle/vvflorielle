// Security Utilities for V&V Florielle - Bảo Mật Cấp 2 Toàn Diện

/**
 * Standard SHA-256 implementation in pure TypeScript (Zero external dependency, fast & sync)
 */
export function sha256(ascii: string): string {
  function rightRotate(value: number, amount: number) {
    return (value >>> amount) | (value << (32 - amount));
  }

  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  let i: number, j: number;
  let result = '';

  const words: number[] = [];
  const asciiBitLength = ascii.length * 8;

  let hash: number[] = [];
  const k: number[] = [];
  let primeCounter = 0;

  const isComposite: Record<number, boolean> = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (i = 0; i < 300; i += candidate) {
        isComposite[i] = true;
      }
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }

  ascii += '\x80';
  while ((ascii.length % 64) - 56) ascii += '\x00';
  for (i = 0; i < ascii.length; i++) {
    j = ascii.charCodeAt(i);
    if (j >> 8) return ''; // Only ASCII
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;

  for (j = 0; j < words.length; ) {
    const w = words.slice(j, (j += 16));
    const oldHash = hash;
    hash = hash.slice(0, 8);

    for (i = 0; i < 64; i++) {
      const w15 = w[i - 15],
        w2 = w[i - 2];
      const s0 = rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3);
      const s1 = rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10);
      w[i] =
        i < 16
          ? w[i]
          : (w[i - 16] + s0 + w[i - 7] + s1) | 0;

      const s1h = rightRotate(hash[4], 6) ^ rightRotate(hash[4], 11) ^ rightRotate(hash[4], 25);
      const ch = (hash[4] & hash[5]) ^ (~hash[4] & hash[6]);
      const temp1 = (hash[7] + s1h + ch + k[i] + w[i]) | 0;
      const s0h = rightRotate(hash[0], 2) ^ rightRotate(hash[0], 13) ^ rightRotate(hash[0], 22);
      const maj = (hash[0] & hash[1]) ^ (hash[0] & hash[2]) ^ (hash[1] & hash[2]);
      const temp2 = (s0h + maj) | 0;

      hash = [(temp1 + temp2) | 0].concat(hash);
      hash[4] = (hash[4] + temp1) | 0;
    }

    for (i = 0; i < 8; i++) {
      hash[i] = (hash[i] + oldHash[i]) | 0;
    }
  }

  for (i = 0; i < 8; i++) {
    for (j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? '0' : '') + b.toString(16);
    }
  }
  return result;
}

// -------------------------------------------------------------
// 1. DEVICE FINGERPRINT & TRUSTED DEVICES (2FA)
// -------------------------------------------------------------

export const DEFAULT_TRUSTED_DAYS = 90;
export type TrustedDeviceDuration = 90 | 180 | 'permanent';

const SHARED_TRUST_KEY = 'vv_shared_trusted_admin_devices';
const STORE_TRUST_KEY = 'vvf_trusted_admin_devices';
const PEER_STORE_TRUST_KEY = 'vv_anvat_trusted_admin_devices';
const ALL_TRUST_KEYS = [SHARED_TRUST_KEY, STORE_TRUST_KEY, PEER_STORE_TRUST_KEY];
const LEGACY_TRUST_KEYS = ['vvf_trusted_device', 'vv_anvat_trusted_device'];
const SHARED_2FA_ENABLED_KEY = 'vv_shared_device_2fa_enabled';
const STORE_2FA_ENABLED_KEY = 'vvf_device_2fa_enabled';
const PEER_2FA_ENABLED_KEY = 'vv_anvat_device_2fa_enabled';
const ALL_2FA_ENABLED_KEYS = [SHARED_2FA_ENABLED_KEY, STORE_2FA_ENABLED_KEY, PEER_2FA_ENABLED_KEY];
const PERMANENT_EXPIRES_AT = 4102444800000; // 2100-01-01T00:00:00.000Z

export interface TrustedAdminDevice {
  fingerprint: string;
  trustedAt: number;
  expiresAt: number;
  deviceName?: string;
  isPermanent?: boolean;
  durationDays?: number;
  trustedFromStore?: string;
}

export interface TrustedDeviceView extends TrustedAdminDevice {
  isCurrent: boolean;
}

export function getDeviceFingerprint(): string {
  if (typeof window === 'undefined') return 'server-env';
  const nav = window.navigator;
  const screen = window.screen;
  const raw = [
    nav.userAgent || '',
    nav.language || '',
    screen.width || 0,
    screen.height || 0,
    screen.colorDepth || 0,
    new Date().getTimezoneOffset()
  ].join('###');
  return sha256(raw).slice(0, 32);
}

export function getDeviceDefaultLabel(prefix = 'Thiết bị Quản Trị'): string {
  if (typeof window === 'undefined') return prefix;
  const ua = window.navigator.userAgent || '';
  const browser = ua.includes('Edg')
    ? 'Edge'
    : ua.includes('Chrome')
    ? 'Chrome'
    : ua.includes('Firefox')
    ? 'Firefox'
    : ua.includes('Safari')
    ? 'Safari'
    : 'Trình duyệt';
  const os = /iPhone|iPad|iPod/i.test(ua)
    ? 'iOS'
    : /Android/i.test(ua)
    ? 'Android'
    : /Windows/i.test(ua)
    ? 'Windows'
    : /Mac/i.test(ua)
    ? 'macOS'
    : 'Web';
  return `${prefix} (${browser} • ${os})`;
}

function readMergedTrustedDevices(): TrustedAdminDevice[] {
  if (typeof window === 'undefined') return [];
  const now = Date.now();
  const byFp = new Map<string, TrustedAdminDevice>();

  for (const key of ALL_TRUST_KEYS) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const parsed: TrustedAdminDevice[] = JSON.parse(raw);
      if (!Array.isArray(parsed)) continue;
      for (const item of parsed) {
        if (!item?.fingerprint) continue;
        const active = Boolean(item.isPermanent) || (typeof item.expiresAt === 'number' && item.expiresAt > now);
        if (!active) continue;
        const existing = byFp.get(item.fingerprint);
        if (!existing) {
          byFp.set(item.fingerprint, item);
        } else if (
          (!existing.isPermanent && item.isPermanent) ||
          (!existing.isPermanent && !item.isPermanent && item.expiresAt > existing.expiresAt)
        ) {
          byFp.set(item.fingerprint, { ...existing, ...item });
        }
      }
    } catch {
      // Ignore malformed storage entry
    }
  }

  return Array.from(byFp.values());
}

function writeSyncedTrustedDevices(devices: TrustedAdminDevice[]): void {
  if (typeof window === 'undefined') return;
  const payload = JSON.stringify(devices);
  for (const key of ALL_TRUST_KEYS) {
    try {
      localStorage.setItem(key, payload);
    } catch {
      // Ignore storage quota errors
    }
  }
}

export function isDeviceTrusted(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const currentFp = getDeviceFingerprint();
    const devices = readMergedTrustedDevices();
    return devices.some((d) => d.fingerprint === currentFp);
  } catch (e) {
    return false;
  }
}

export function trustCurrentDevice(
  duration: number | 'permanent' = DEFAULT_TRUSTED_DAYS,
  deviceName?: string
): void {
  if (typeof window === 'undefined') return;
  try {
    const currentFp = getDeviceFingerprint();
    const now = Date.now();
    const isPermanent = duration === 'permanent' || duration === 0;
    const durationDays = isPermanent ? 0 : Math.max(1, Number(duration) || DEFAULT_TRUSTED_DAYS);
    const expiresAt = isPermanent
      ? PERMANENT_EXPIRES_AT
      : now + durationDays * 24 * 60 * 60 * 1000;

    const existing = readMergedTrustedDevices();
    const prev = existing.find((d) => d.fingerprint === currentFp);
    const filtered = existing.filter((d) => d.fingerprint !== currentFp);

    filtered.push({
      fingerprint: currentFp,
      trustedAt: now,
      expiresAt,
      deviceName: deviceName || prev?.deviceName || getDeviceDefaultLabel('Thiết bị Quản Trị'),
      isPermanent,
      durationDays: isPermanent ? undefined : durationDays,
      trustedFromStore: 'V&V Florielle'
    });

    writeSyncedTrustedDevices(filtered);
  } catch (e) {}
}

export function listTrustedDevices(): TrustedDeviceView[] {
  if (typeof window === 'undefined') return [];
  const currentFp = getDeviceFingerprint();
  return readMergedTrustedDevices()
    .map((d) => ({ ...d, isCurrent: d.fingerprint === currentFp }))
    .sort((a, b) => {
      if (a.isCurrent !== b.isCurrent) return a.isCurrent ? -1 : 1;
      return (b.trustedAt || 0) - (a.trustedAt || 0);
    });
}

export function updateTrustedDeviceDuration(
  fingerprint: string,
  duration: TrustedDeviceDuration,
  deviceName?: string
): void {
  if (typeof window === 'undefined') return;
  const now = Date.now();
  const isPermanent = duration === 'permanent';
  const expiresAt = isPermanent
    ? PERMANENT_EXPIRES_AT
    : now + duration * 24 * 60 * 60 * 1000;

  const existing = readMergedTrustedDevices();
  const prev = existing.find((d) => d.fingerprint === fingerprint);
  const filtered = existing.filter((d) => d.fingerprint !== fingerprint);

  filtered.push({
    fingerprint,
    trustedAt: prev?.trustedAt || now,
    expiresAt,
    deviceName: deviceName || prev?.deviceName || getDeviceDefaultLabel('Thiết bị Quản Trị'),
    isPermanent,
    durationDays: isPermanent ? undefined : duration,
    trustedFromStore: prev?.trustedFromStore || 'V&V Florielle'
  });

  writeSyncedTrustedDevices(filtered);
}

export function removeTrustedDevice(fingerprint: string): void {
  if (typeof window === 'undefined') return;
  const filtered = readMergedTrustedDevices().filter((d) => d.fingerprint !== fingerprint);
  writeSyncedTrustedDevices(filtered);
}

export function clearAllTrustedDevices(): void {
  if (typeof window === 'undefined') return;
  for (const key of [...ALL_TRUST_KEYS, ...LEGACY_TRUST_KEYS]) {
    try {
      localStorage.removeItem(key);
    } catch {
      // Ignore storage errors
    }
  }
}

/**
 * Default OFF (false) so fresh domains / admins are never locked out before verifying OTP email.
 */
export function isDevice2FaEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  for (const key of ALL_2FA_ENABLED_KEYS) {
    try {
      const val = localStorage.getItem(key);
      if (val === 'true') return true;
      if (val === 'false') return false;
    } catch {
      // Ignore storage errors
    }
  }
  return false;
}

export function ensureCurrentDeviceTrusted(deviceName?: string): boolean {
  if (typeof window === 'undefined') return false;
  if (isDeviceTrusted()) return false;
  trustCurrentDevice(DEFAULT_TRUSTED_DAYS, deviceName || getDeviceDefaultLabel('Máy Quản Trị'));
  return true;
}

export function setDevice2FaEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  for (const key of ALL_2FA_ENABLED_KEYS) {
    try {
      localStorage.setItem(key, enabled ? 'true' : 'false');
    } catch {
      // Ignore storage errors
    }
  }
  if (enabled) {
    ensureCurrentDeviceTrusted(getDeviceDefaultLabel('Máy Quản Trị'));
  }
}

// -------------------------------------------------------------
// 2. BRUTE-FORCE GUARD (Khóa 15 phút khi gõ sai quá 5 lần)
// -------------------------------------------------------------

export interface BruteForceState {
  attempts: number;
  lockoutUntil: number | null;
  isLocked: boolean;
  remainingSeconds: number;
}

const BRUTE_FORCE_KEY_ATTEMPTS = 'vvf_admin_failed_attempts';
const BRUTE_FORCE_KEY_LOCKOUT = 'vvf_admin_lockout_until';
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 phút

export function getBruteForceState(): BruteForceState {
  if (typeof window === 'undefined') {
    return { attempts: 0, lockoutUntil: null, isLocked: false, remainingSeconds: 0 };
  }
  const attempts = Number(localStorage.getItem(BRUTE_FORCE_KEY_ATTEMPTS) || 0);
  const lockoutRaw = localStorage.getItem(BRUTE_FORCE_KEY_LOCKOUT);
  const lockoutUntil = lockoutRaw ? Number(lockoutRaw) : null;
  const now = Date.now();

  if (lockoutUntil && lockoutUntil > now) {
    const remainingSeconds = Math.ceil((lockoutUntil - now) / 1000);
    return { attempts, lockoutUntil, isLocked: true, remainingSeconds };
  }

  // If lockout expired, clear lockout
  if (lockoutUntil && lockoutUntil <= now) {
    localStorage.removeItem(BRUTE_FORCE_KEY_LOCKOUT);
    localStorage.removeItem(BRUTE_FORCE_KEY_ATTEMPTS);
    return { attempts: 0, lockoutUntil: null, isLocked: false, remainingSeconds: 0 };
  }

  return { attempts, lockoutUntil: null, isLocked: false, remainingSeconds: 0 };
}

export function recordFailedLoginAttempt(): { isNowLocked: boolean; attempts: number; remainingAttempts: number } {
  if (typeof window === 'undefined') return { isNowLocked: false, attempts: 1, remainingAttempts: 4 };
  const current = Number(localStorage.getItem(BRUTE_FORCE_KEY_ATTEMPTS) || 0);
  const next = current + 1;
  localStorage.setItem(BRUTE_FORCE_KEY_ATTEMPTS, next.toString());

  if (next >= MAX_FAILED_ATTEMPTS) {
    const lockoutUntil = Date.now() + LOCKOUT_DURATION_MS;
    localStorage.setItem(BRUTE_FORCE_KEY_LOCKOUT, lockoutUntil.toString());
    return { isNowLocked: true, attempts: next, remainingAttempts: 0 };
  }

  return { isNowLocked: false, attempts: next, remainingAttempts: MAX_FAILED_ATTEMPTS - next };
}

export function resetBruteForceAttempts(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(BRUTE_FORCE_KEY_ATTEMPTS);
  localStorage.removeItem(BRUTE_FORCE_KEY_LOCKOUT);
}

// -------------------------------------------------------------
// 3. HMAC DATA INTEGRITY CHECKSUM (Chống sửa điểm & voucher F12)
// -------------------------------------------------------------

const SECRET_INTEGRITY_SALT = 'VVF_SECURE_HMAC_SALT_2026_KEY_FLORIELLE';

export function generateDataSignature(data: {
  accountCode?: string;
  phone: string;
  points: number;
  totalSpent: number;
}): string {
  const payload = [
    data.accountCode || 'NO_CODE',
    data.phone || '',
    Math.round(data.points || 0),
    Math.round(data.totalSpent || 0),
    SECRET_INTEGRITY_SALT
  ].join(':::');
  return sha256(payload);
}

export function verifyDataSignature(
  data: { accountCode?: string; phone: string; points: number; totalSpent: number },
  existingHash?: string
): boolean {
  if (!existingHash) return true; // Legacy data backwards compatible
  const expected = generateDataSignature(data);
  return expected === existingHash;
}

export interface OtpWebhookDispatchResult {
  ok: boolean;
  unverifiedCors?: boolean;
  message: string;
}

/**
 * Dispatch an admin 2FA OTP email through Google Apps Script Webhook and inspect delivery status.
 */
export async function sendAdmin2FaOtpWebhook(params: {
  webhookUrl?: string;
  recipient: string;
  otpCode: string;
  storeName: string;
  storeHotline: string;
  storeAddress: string;
  defaultDomain: string;
  logoVerticalUrl?: string;
  customDomain?: string;
  subjectPrefix?: string;
}): Promise<OtpWebhookDispatchResult> {
  const cleanUrl = params.webhookUrl?.trim();
  if (!cleanUrl || !cleanUrl.startsWith('http')) {
    return {
      ok: false,
      message: 'Chưa cấu hình URL Webhook Google Apps Script (hãy kiểm tra mục Bảo mật & Kho Bill).'
    };
  }

  const domainBase =
    params.customDomain && params.customDomain.startsWith('http')
      ? params.customDomain
      : params.defaultDomain;
  const storeLogoUrl =
    params.logoVerticalUrl && params.logoVerticalUrl.startsWith('http')
      ? params.logoVerticalUrl
      : `${domainBase}${params.logoVerticalUrl || '/logo.png'}`;

  const body = JSON.stringify({
    action: 'SEND_EMAIL_OTP',
    recipient: params.recipient,
    subject: `${params.subjectPrefix || '✿'} [${params.storeName}] Mã OTP 2FA Đăng Nhập Thiết Bị Mới`,
    otpCode: params.otpCode,
    purpose: 'Xác thực 2FA đăng nhập quản trị từ thiết bị mới',
    storeName: params.storeName,
    storeHotline: params.storeHotline,
    storeAddress: params.storeAddress,
    storeDomain: domainBase,
    storeLogo: storeLogoUrl,
    timestamp: new Date().toISOString()
  });

  try {
    const res = await fetch(cleanUrl, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body
    });
    const rawText = await res.text().catch(() => '');
    let data: any = null;
    try {
      data = rawText ? JSON.parse(rawText) : null;
    } catch {
      data = null;
    }
    if (!res.ok) {
      return { ok: false, message: `Webhook trả về mã HTTP ${res.status}.` };
    }
    if (!data || typeof data !== 'object') {
      return {
        ok: false,
        message: 'Apps Script không trả về JSON hợp lệ (khả năng link Deploy chưa cấp quyền "Bất kỳ ai" hoặc chưa cho phép GmailApp). Hãy mở link Apps Script hoặc dán lại mã Script mới.'
      };
    }
    if (data.success === false) {
      return {
        ok: false,
        message: `Apps Script báo lỗi: ${data.error || 'Chưa hỗ trợ SEND_EMAIL_OTP'}. Hãy kiểm tra lại bản Deploy trên Google Apps Script.`
      };
    }
    if (data.success !== true) {
      return {
        ok: false,
        message: `Apps Script phản hồi bất thường (${rawText.slice(0, 80)}). Chưa xác nhận gửi được mail OTP.`
      };
    }
    return {
      ok: true,
      message: 'Google Apps Script đã xác nhận gửi email OTP thành công.'
    };
  } catch {
    // Fallback mode no-cors: trình duyệt local có thể chặn đọc phản hồi CORS sau chuyển hướng 302 của Apps Script nhưng vẫn chạy doPost(e)
    try {
      await fetch(cleanUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body
      });
      return {
        ok: true,
        unverifiedCors: true,
        message: 'Đã gửi yêu cầu qua Webhook (trình duyệt local ẩn phản hồi CORS). Kiểm tra Hộp thư đến / Spam trong 10-30 giây hoặc bấm Gửi lại.'
      };
    } catch (err2: any) {
      return {
        ok: false,
        message: err2?.message || 'Không thể kết nối tới Google Apps Script Webhook.'
      };
    }
  }
}

// -------------------------------------------------------------
// 5. PER-STORE CREDENTIALS & OPTIONAL CROSS-STORE LOGIN SYNC
// -------------------------------------------------------------

export type StorePrefix = 'vvf_' | 'vv_anvat_';
export type AdminAccountRole = 'admin' | 'vvflorielle' | 'chuquan';

export interface SharedAdminSsoSession {
  active: boolean;
  accountType: AdminAccountRole;
  keepSession: boolean;
  loginTime: number;
  originStore: 'florielle' | 'anvat';
}

export const SHARED_ADMIN_SSO_KEY = 'vv_shared_admin_sso_session';
const THREE_HOURS_MS = 3 * 60 * 60 * 1000;

export function isStoreAdminAccount(username: string): boolean {
  const u = username.trim();
  return u === 'admin' || u === 'vvflorielle' || u === 'chuquan';
}

export function isStoreAdminPinValid(
  storePrefix: StorePrefix,
  pinInput: string,
  statePin?: string
): boolean {
  if (typeof window === 'undefined') return false;
  const clean = pinInput.trim();
  if (!clean) return false;
  const savedPin = localStorage.getItem(`${storePrefix}admin_pin`) || statePin || '1909203';
  const isCustomized = localStorage.getItem(`${storePrefix}admin_pin_customized`) === 'true';
  if (isCustomized) {
    return clean === savedPin;
  }
  return (
    clean === savedPin ||
    clean === '1909203' ||
    clean === '26122025' ||
    clean === '190903' ||
    clean === '17092000' ||
    clean === '19092003'
  );
}

export function getStorePasswordMap(storePrefix: StorePrefix): { admin?: string; owner?: string } {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(`${storePrefix}admin_password_map`);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function isStoreAdminPasswordValid(
  storePrefix: StorePrefix,
  username: string,
  passwordInput: string
): boolean {
  const u = username.trim();
  const p = passwordInput.trim();
  if (!p) return false;
  const map = getStorePasswordMap(storePrefix);
  if (u === 'admin') {
    if (map.admin) return p === map.admin;
    return p === '17092000' || p === '19092003';
  }
  if (u === 'vvflorielle' || u === 'chuquan') {
    if (map.owner) return p === map.owner;
    return p === '19092003' || p === '17092000';
  }
  return false;
}

export function saveStoreAdminPassword(
  storePrefix: StorePrefix,
  activeUser: string | null,
  newPassword: string
): void {
  if (typeof window === 'undefined') return;
  const map = getStorePasswordMap(storePrefix);
  const roleKey = activeUser === 'vvflorielle' || activeUser === 'chuquan' ? 'owner' : 'admin';
  map[roleKey] = newPassword.trim();
  try {
    localStorage.setItem(`${storePrefix}admin_password_map`, JSON.stringify(map));
  } catch {
    // Safe fallback
  }
}

export function readSharedAdminSsoSession(): SharedAdminSsoSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(SHARED_ADMIN_SSO_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SharedAdminSsoSession;
    if (!parsed || !parsed.active || !parsed.accountType) return null;
    if (!parsed.keepSession && parsed.loginTime && Date.now() - parsed.loginTime > THREE_HOURS_MS) {
      localStorage.removeItem(SHARED_ADMIN_SSO_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function writeSharedAdminSsoSession(session: SharedAdminSsoSession): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SHARED_ADMIN_SSO_KEY, JSON.stringify(session));
    const peerPrefix: StorePrefix = session.originStore === 'florielle' ? 'vv_anvat_' : 'vvf_';
    const viewMode = session.accountType === 'admin' ? 'STUDIO_CMS' : 'BOUTIQUE_OPS';
    localStorage.setItem(`${peerPrefix}session_role`, 'ADMIN');
    localStorage.setItem(`${peerPrefix}active_admin_user`, session.accountType);
    localStorage.setItem(`${peerPrefix}admin_login_time`, session.loginTime.toString());
    localStorage.setItem(`${peerPrefix}admin_last_activity`, session.loginTime.toString());
    localStorage.removeItem(`${peerPrefix}admin_session_locked`);
    localStorage.setItem(`${peerPrefix}admin_keep_session`, session.keepSession ? 'true' : 'false');
    localStorage.setItem(`${peerPrefix}admin_view_mode`, viewMode);
  } catch {
    // Ignore storage quota errors
  }
}

export function clearSharedAdminSsoSessionIfActive(currentOriginStore: 'florielle' | 'anvat'): void {
  if (typeof window === 'undefined') return;
  try {
    const existing = readSharedAdminSsoSession();
    if (!existing) return;
    localStorage.removeItem(SHARED_ADMIN_SSO_KEY);
    const peerPrefix: StorePrefix = currentOriginStore === 'florielle' ? 'vv_anvat_' : 'vvf_';
    localStorage.removeItem(`${peerPrefix}session_role`);
    localStorage.removeItem(`${peerPrefix}active_admin_user`);
    localStorage.removeItem(`${peerPrefix}admin_login_time`);
    localStorage.removeItem(`${peerPrefix}admin_session_locked`);
  } catch {
    // Safe fallback
  }
}
