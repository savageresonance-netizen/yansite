import { createHmac, createHash, timingSafeEqual } from 'node:crypto';

export const adminCookieName = 'yk_admin_session';
export const adminSessionSeconds = 8 * 60 * 60;

function signature(timestamp) {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) return null;
  return createHmac('sha256', secret).update(timestamp).digest('base64url');
}

export function safeStringEqual(left, right) {
  const leftHash = createHash('sha256').update(String(left)).digest();
  const rightHash = createHash('sha256').update(String(right)).digest();
  return timingSafeEqual(leftHash, rightHash);
}

export function createAdminToken() {
  const timestamp = String(Date.now());
  const tokenSignature = signature(timestamp);
  if (!tokenSignature) throw new Error('ADMIN_SESSION_SECRET is not configured');
  return `${timestamp}.${tokenSignature}`;
}

export function isAdminRequest(request) {
  const token = request.cookies.get(adminCookieName)?.value;
  if (!token || !process.env.ADMIN_SESSION_SECRET) return false;
  const [timestamp, receivedSignature, extra] = token.split('.');
  if (extra !== undefined || !/^\d{13}$/.test(timestamp || '')) return false;
  const issuedAt = Number(timestamp);
  const age = Date.now() - issuedAt;
  if (age < 0 || age > adminSessionSeconds * 1000) return false;
  const expected = signature(timestamp);
  if (!expected) return false;
  return safeStringEqual(receivedSignature || '', expected);
}

export function adminCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: adminSessionSeconds,
  };
}

export function sameOriginRequest(request) {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}
