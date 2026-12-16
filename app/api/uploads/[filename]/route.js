import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const contentTypes = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', avif: 'image/avif', pdf: 'application/pdf' };
const allowedName = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.(jpg|png|webp|avif|pdf)$/i;

export async function GET(_request, { params }) {
  const { filename } = await params;
  if (!allowedName.test(filename)) return new Response('Not found', { status: 404 });
  const extension = filename.split('.').pop().toLowerCase();
  try {
    const file = await readFile(path.join(process.cwd(), 'public', 'uploads', filename));
    return new Response(file, { headers: {
      'Content-Type': contentTypes[extension],
      'Content-Length': String(file.byteLength),
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    } });
  } catch (error) {
    if (error.code === 'ENOENT') return new Response('Not found', { status: 404 });
    throw error;
  }
}
