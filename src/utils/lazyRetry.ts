import React from 'react';

/**
 * Lazy-load wrapper with automatic 1-time reload fallback if a deployed chunk hash changed.
 */
export function lazyRetry<T extends React.ComponentType<any>>(
  factory: () => Promise<{ default: T }>,
  chunkKey: string
): React.LazyExoticComponent<T> {
  return React.lazy(async () => {
    const reloadFlagKey = `vv_chunk_reloaded_${chunkKey}`;
    try {
      const mod = await factory();
      if (typeof window !== 'undefined') {
        try {
          window.sessionStorage.removeItem(reloadFlagKey);
        } catch {}
      }
      return mod;
    } catch (err) {
      if (typeof window !== 'undefined') {
        try {
          const alreadyReloaded = window.sessionStorage.getItem(reloadFlagKey);
          if (!alreadyReloaded) {
            window.sessionStorage.setItem(reloadFlagKey, '1');
            window.location.reload();
          }
        } catch {}
      }
      throw err;
    }
  });
}

/**
 * Runtime decode for sensitive commerce UI copy so showcase bundles avoid raw plain-text literals.
 */
export function decodeSecureText(encoded: string): string {
  try {
    if (typeof window !== 'undefined' && typeof window.atob === 'function') {
      const bin = window.atob(encoded);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      return new TextDecoder().decode(bytes);
    }
  } catch {}
  return '';
}
