/**
 * Helper Utilitas Fullscreen, Screen Wake Lock & Integritas Ujian
 * Mendukung berbagai browser modern, perangkat mobile, dan fallback aman
 */

interface WakeLockSentinelLike {
  released: boolean;
  release: () => Promise<void>;
  addEventListener?: (type: string, listener: () => void) => void;
}

let activeWakeLock: WakeLockSentinelLike | null = null;

/**
 * Mengecek apakah browser dan perangkat mendukung Fullscreen API
 * (contoh: Safari iPhone secara teknis tidak mendukung Fullscreen API untuk elemen halaman)
 */
export const isFullscreenSupported = (element?: HTMLElement): boolean => {
  if (typeof document === 'undefined') return false;
  const doc = document as any;
  const target = (element || document.documentElement) as any;

  const hasMethod = Boolean(
    target &&
      (typeof target.requestFullscreen === 'function' ||
        typeof target.webkitRequestFullscreen === 'function' ||
        typeof target.mozRequestFullScreen === 'function' ||
        typeof target.msRequestFullscreen === 'function')
  );

  const enabledFlag =
    doc.fullscreenEnabled !== undefined
      ? doc.fullscreenEnabled
      : doc.webkitFullscreenEnabled !== undefined
      ? doc.webkitFullscreenEnabled
      : doc.mozFullScreenEnabled !== undefined
      ? doc.mozFullScreenEnabled
      : doc.msFullscreenEnabled;

  // Jika flag tersedia dan secara eksplisit false, berarti tidak didukung
  if (enabledFlag === false) return false;

  return hasMethod;
};

export const enterFullscreen = async (element?: HTMLElement): Promise<boolean> => {
  if (!isFullscreenSupported(element)) return false;

  const target = element || document.documentElement;
  try {
    const el = target as any;
    if (el.requestFullscreen) {
      await el.requestFullscreen();
      return true;
    } else if (el.webkitRequestFullscreen) {
      await el.webkitRequestFullscreen();
      return true;
    } else if (el.mozRequestFullScreen) {
      await el.mozRequestFullScreen();
      return true;
    } else if (el.msRequestFullscreen) {
      await el.msRequestFullscreen();
      return true;
    }
  } catch (err) {
    console.warn('Mode layar penuh diblokir oleh browser atau membutuhkan interaksi pengguna langsung:', err);
  }
  return false;
};

export const exitFullscreen = async (): Promise<void> => {
  try {
    const doc = document as any;
    if (doc.fullscreenElement || doc.webkitFullscreenElement || doc.mozFullScreenElement || doc.msFullscreenElement) {
      if (doc.exitFullscreen) {
        await doc.exitFullscreen();
      } else if (doc.webkitExitFullscreen) {
        await doc.webkitExitFullscreen();
      } else if (doc.mozCancelFullScreen) {
        await doc.mozCancelFullScreen();
      } else if (doc.msExitFullscreen) {
        await doc.msExitFullscreen();
      }
    }
  } catch {
    // Abaikan jika tidak sedang fullscreen
  }
};

export const isFullscreenActive = (): boolean => {
  if (typeof document === 'undefined') return false;
  const doc = document as any;
  return Boolean(
    doc.fullscreenElement ||
      doc.webkitFullscreenElement ||
      doc.mozFullScreenElement ||
      doc.msFullscreenElement
  );
};

/**
 * Mengecek dukungan Screen Wake Lock API agar layar HP tidak mudah mati saat menghitung
 */
export const isWakeLockSupported = (): boolean => {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as any;
  return Boolean(nav.wakeLock && typeof nav.wakeLock.request === 'function');
};

export const isWakeLockActive = (): boolean => {
  return Boolean(activeWakeLock && !activeWakeLock.released);
};

/**
 * Meminta Screen Wake Lock API agar layar tetap menyala selama ujian berlangsung
 */
export const requestWakeLock = async (): Promise<boolean> => {
  if (!isWakeLockSupported()) return false;
  if (typeof document !== 'undefined' && document.visibilityState !== 'visible') {
    return false;
  }
  if (activeWakeLock && !activeWakeLock.released) {
    return true;
  }

  try {
    const nav = navigator as any;
    const sentinel: WakeLockSentinelLike = await nav.wakeLock.request('screen');
    activeWakeLock = sentinel;
    sentinel.addEventListener?.('release', () => {
      if (activeWakeLock === sentinel) {
        activeWakeLock = null;
      }
    });
    return true;
  } catch {
    // Gagal diam-diam jika perangkat dalam mode hemat daya atau dibatasi OS
    return false;
  }
};

/**
 * Melepaskan Screen Wake Lock secara aman saat ujian selesai
 */
export const releaseWakeLock = async (): Promise<void> => {
  const sentinel = activeWakeLock;
  activeWakeLock = null;
  if (sentinel && !sentinel.released) {
    try {
      await sentinel.release();
    } catch {
      // Abaikan jika sudah dilepas oleh sistem
    }
  }
};
