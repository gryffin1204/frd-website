export interface DeviceCapability {
  allowMotion: boolean;
  allow3D: boolean;
  reason: string;
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { powerPreference: 'low-power' }) ||
      canvas.getContext('webgl', { powerPreference: 'low-power' });
    if (!gl) return false;
    const loseExt = gl.getExtension('WEBGL_lose_context');
    loseExt?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function checkDeviceCapability(): DeviceCapability {
  if (typeof window === 'undefined') {
    return { allowMotion: false, allow3D: false, reason: 'ssr' };
  }

  if (prefersReducedMotion()) {
    return { allowMotion: false, allow3D: false, reason: 'reduced-motion' };
  }

  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
    deviceMemory?: number;
  };

  if (nav.connection?.saveData) {
    return { allowMotion: true, allow3D: false, reason: 'save-data' };
  }

  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) {
    return { allowMotion: true, allow3D: false, reason: 'low-memory' };
  }

  if (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2) {
    return { allowMotion: true, allow3D: false, reason: 'low-cpu' };
  }

  if (!hasWebGL()) {
    return { allowMotion: true, allow3D: false, reason: 'no-webgl' };
  }

  return { allowMotion: true, allow3D: true, reason: 'ok' };
}

/**
 * Defer non-critical 3D initialization until after page load + idle window
 * so Call, WhatsApp, and Directions are immediately responsive.
 */
export function scheduleAfterUsable(callback: () => void, delayMs = 350): void {
  const start = () => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };
    if (typeof win.requestIdleCallback === 'function') {
      win.requestIdleCallback(() => callback(), { timeout: 1400 });
    } else {
      window.setTimeout(callback, delayMs);
    }
  };

  if (document.readyState === 'complete') {
    window.setTimeout(start, delayMs);
  } else {
    window.addEventListener('load', () => window.setTimeout(start, delayMs), { once: true });
  }
}
