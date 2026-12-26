const KEYS = {
  AUTH: 'hostel_call_auth_v1',
  LOGS: 'hostel_call_logs_v2',
  RING_BANNER: 'hostel_call_ring_banner_v1',
};

export function loadAuthSession() {
  try {
    const raw = localStorage.getItem(KEYS.AUTH);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveAuthSession(session) {
  try {
    if (!session) {
      localStorage.removeItem(KEYS.AUTH);
    } else {
      localStorage.setItem(KEYS.AUTH, JSON.stringify(session));
    }
  } catch {
    // ignore storage quota errors
  }
}

export function loadCallLogs(fallback) {
  try {
    const raw = localStorage.getItem(KEYS.LOGS);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function saveCallLogs(logs) {
  try {
    localStorage.setItem(KEYS.LOGS, JSON.stringify(logs));
  } catch {
    // ignore
  }
}

export function loadRingBannerDismissed() {
  try {
    return localStorage.getItem(KEYS.RING_BANNER) === 'true';
  } catch {
    return false;
  }
}

export function saveRingBannerDismissed(dismissed) {
  try {
    localStorage.setItem(KEYS.RING_BANNER, String(dismissed));
  } catch {
    // ignore
  }
}
