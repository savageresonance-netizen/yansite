import { NextResponse } from 'next/server';
import { adminCookieName, adminCookieOptions, createAdminToken, safeStringEqual } from '../../../../lib/admin-auth';

export const runtime = 'nodejs';
const windowMs = 15 * 60 * 1000;
const maxAttempts = 8;
const attempts = globalThis.__adminLoginAttempts || (globalThis.__adminLoginAttempts = new Map());

function clientKey(request) {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
}

export async function POST(request) {
  if (!process.env.ADMIN_PASSWORD || !process.env.ADMIN_SESSION_SECRET) {
    return NextResponse.json({ error: 'Настройте ADMIN_PASSWORD и ADMIN_SESSION_SECRET на сервере.' }, { status: 503 });
  }
  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: 'Некорректный запрос.' }, { status: 400 });
  }

  if (payload?.action === 'logout') {
    const response = NextResponse.json({ ok: true });
    response.cookies.set(adminCookieName, '', { ...adminCookieOptions(), maxAge: 0 });
    return response;
  }

  const key = clientKey(request);
  const now = Date.now();
  const recentAttempts = (attempts.get(key) || []).filter(time => now - time < windowMs);
  if (recentAttempts.length >= maxAttempts) {
    return NextResponse.json({ error: 'Слишком много попыток. Попробуйте позже.' }, { status: 429 });
  }

  if (typeof payload?.password !== 'string' || payload.password.length > 256 || !safeStringEqual(payload.password, process.env.ADMIN_PASSWORD)) {
    recentAttempts.push(now);
    attempts.set(key, recentAttempts);
    return NextResponse.json({ error: 'Неверный пароль.' }, { status: 401 });
  }

  attempts.delete(key);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(adminCookieName, createAdminToken(), adminCookieOptions());
  return response;
}
