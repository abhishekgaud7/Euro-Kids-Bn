const AUTH_SALT = 'ek-bn-gwl-2026:';
const DEFAULT_PASSCODE_HASH =
  import.meta.env.VITE_ADMIN_PASS_HASH ||
  'eb530f30a67ae1898ef44dc7301a4c6f9c997384459a6a6fa6f949c28aeb18c9';

const PASS_HASH_KEY = 'eurokids_owner_pass_hash';
const SESSION_KEY = 'eurokids_admin_session';
const LOCKOUT_KEY = 'eurokids_auth_lockout';

const MAX_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 5 * 60 * 1000;
const SESSION_DURATION_MS = 2 * 60 * 60 * 1000;

const WEAK_PASSCODES = new Set([
  'eurokids123',
  'admin123',
  'password',
  'password123',
  '12345678',
  'qwerty123'
]);

const isHexSha256 = (value: string): boolean => /^[a-f0-9]{64}$/.test(value);

const timingSafeEqual = (a: string, b: string): boolean => {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
};

export const hashPasscode = async (passcode: string): Promise<string> => {
  const bytes = new TextEncoder().encode(`${AUTH_SALT}${passcode}`);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
};

const getExpectedHash = (): string => {
  try {
    const stored = localStorage.getItem(PASS_HASH_KEY);
    if (stored && isHexSha256(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage read errors and fall back to default hash.
  }
  return DEFAULT_PASSCODE_HASH;
};

export interface LockoutState {
  attempts: number;
  lockedUntil: number;
}

export const getLockoutState = (): LockoutState => {
  try {
    const raw = localStorage.getItem(LOCKOUT_KEY);
    if (!raw) return { attempts: 0, lockedUntil: 0 };
    const parsed = JSON.parse(raw) as Partial<LockoutState>;
    const attempts = typeof parsed.attempts === 'number' && parsed.attempts >= 0 ? parsed.attempts : 0;
    const lockedUntil = typeof parsed.lockedUntil === 'number' ? parsed.lockedUntil : 0;

    if (lockedUntil > 0 && Date.now() >= lockedUntil) {
      localStorage.removeItem(LOCKOUT_KEY);
      return { attempts: 0, lockedUntil: 0 };
    }
    return { attempts, lockedUntil };
  } catch {
    return { attempts: 0, lockedUntil: 0 };
  }
};

export const recordFailedAttempt = (): LockoutState => {
  const current = getLockoutState();
  const attempts = current.attempts + 1;
  const lockedUntil = attempts >= MAX_ATTEMPTS ? Date.now() + LOCKOUT_DURATION_MS : 0;
  const next: LockoutState = { attempts, lockedUntil };
  try {
    localStorage.setItem(LOCKOUT_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage write errors.
  }
  return next;
};

export const clearLockout = (): void => {
  try {
    localStorage.removeItem(LOCKOUT_KEY);
  } catch {
    // Ignore storage write errors.
  }
};

export const verifyOwnerPasscode = async (passcode: string): Promise<boolean> => {
  if (!passcode || passcode.length > 128) return false;
  const candidateHash = await hashPasscode(passcode);
  return timingSafeEqual(candidateHash, getExpectedHash());
};

export const updateOwnerPasscode = async (newPasscode: string): Promise<void> => {
  const nextHash = await hashPasscode(newPasscode);
  localStorage.setItem(PASS_HASH_KEY, nextHash);
  localStorage.removeItem('eurokids_owner_password');
};

export const validateNewPasscode = (passcode: string): string | null => {
  if (passcode.length < 8) {
    return 'New passcode must be at least 8 characters long.';
  }
  if (passcode.length > 128) {
    return 'Passcode is too long.';
  }
  if (WEAK_PASSCODES.has(passcode.toLowerCase())) {
    return 'Please choose a stronger passcode.';
  }
  return null;
};

export const createAdminSession = (): void => {
  const tokenBytes = new Uint8Array(16);
  crypto.getRandomValues(tokenBytes);
  const token = Array.from(tokenBytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');

  sessionStorage.setItem(
    SESSION_KEY,
    JSON.stringify({
      token,
      expiresAt: Date.now() + SESSION_DURATION_MS
    })
  );

  // Purge legacy insecure localStorage keys if present.
  localStorage.removeItem('eurokids_admin_auth');
  localStorage.removeItem('eurokids_owner_password');
};

export const isAdminSessionValid = (): boolean => {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { token?: unknown; expiresAt?: unknown };
    if (
      typeof parsed.token !== 'string' ||
      parsed.token.length !== 32 ||
      typeof parsed.expiresAt !== 'number'
    ) {
      sessionStorage.removeItem(SESSION_KEY);
      return false;
    }
    if (Date.now() >= parsed.expiresAt) {
      sessionStorage.removeItem(SESSION_KEY);
      return false;
    }
    return true;
  } catch {
    sessionStorage.removeItem(SESSION_KEY);
    return false;
  }
};

export const clearAdminSession = (): void => {
  sessionStorage.removeItem(SESSION_KEY);
  localStorage.removeItem('eurokids_admin_auth');
};
