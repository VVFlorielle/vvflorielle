const GUEST_COLLECTION_COOKIE = 'vvf_guest_collection';
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 180; // 180 days until browser/app cookies cleared

export function readGuestCollectionCookie(): string[] {
  if (typeof document === 'undefined') return [];
  try {
    const pairs = document.cookie ? document.cookie.split('; ') : [];
    const target = pairs.find((row) => row.startsWith(`${GUEST_COLLECTION_COOKIE}=`));
    if (!target) return [];
    const raw = decodeURIComponent(target.slice(GUEST_COLLECTION_COOKIE.length + 1));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return Array.from(new Set(parsed.filter((id): id is string => typeof id === 'string' && id.trim().length > 0)));
  } catch {
    return [];
  }
}

export function writeGuestCollectionCookie(productIds: string[]): void {
  if (typeof document === 'undefined') return;
  try {
    const unique = Array.from(new Set(productIds.filter((id) => typeof id === 'string' && id.trim().length > 0)));
    if (unique.length === 0) {
      clearGuestCollectionCookie();
      return;
    }
    const encoded = encodeURIComponent(JSON.stringify(unique));
    document.cookie = `${GUEST_COLLECTION_COOKIE}=${encoded}; path=/; max-age=${COOKIE_MAX_AGE_SECONDS}; SameSite=Lax`;
  } catch {}
}

export function clearGuestCollectionCookie(): void {
  if (typeof document === 'undefined') return;
  try {
    document.cookie = `${GUEST_COLLECTION_COOKIE}=; path=/; max-age=0; SameSite=Lax`;
  } catch {}
}
