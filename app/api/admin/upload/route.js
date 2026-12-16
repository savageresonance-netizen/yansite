import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { isAdminRequest, sameOriginRequest } from '../../../../lib/admin-auth';

export const runtime = 'nodejs';
const maxFileBytes = 25 * 1024 * 1024;
const extensions = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/avif': 'avif', 'application/pdf': 'pdf' };

function matchesFileType(type, bytes) {
  if (type === 'image/jpeg') return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (type === 'image/png') return bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  if (type === 'image/webp') return bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP';
  if (type === 'image/avif') return bytes.toString('ascii', 4, 12).includes('ftypavif') || bytes.toString('ascii', 4, 12).includes('ftypavis');
  if (type === 'application/pdf') return bytes.toString('ascii', 0, 5) === '%PDF-';
  return false;
}

export async function POST(request) {
  if (!isAdminRequest(request)) return NextResponse.json({ error: 'Требуется вход в панель.' }, { status: 401 });
  if (!sameOriginRequest(request)) return NextResponse.json({ error: 'Недопустимый источник запроса.' }, { status: 403 });
  let form;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: 'Не удалось прочитать файл.' }, { status: 400 });
  }
  const file = form.get('file');
  if (!file || typeof file.arrayBuffer !== 'function') return NextResponse.json({ error: 'Выберите файл.' }, { status: 400 });
  if (file.size > maxFileBytes) return NextResponse.json({ error: 'Файл должен быть не больше 25 МБ.' }, { status: 413 });
  const extension = extensions[file.type];
  if (!extension) return NextResponse.json({ error: 'Поддерживаются JPG, PNG, WebP, AVIF и PDF.' }, { status: 415 });

  const bytes = Buffer.from(await file.arrayBuffer());
  if (!matchesFileType(file.type, bytes)) return NextResponse.json({ error: 'Содержимое файла не соответствует его формату.' }, { status: 415 });

  const uploadDirectory = path.join(process.cwd(), 'public', 'uploads');
  const fileName = `${randomUUID()}.${extension}`;
  await mkdir(uploadDirectory, { recursive: true });
  await writeFile(path.join(uploadDirectory, fileName), bytes, { flag: 'wx' });
  return NextResponse.json({ url: `/api/uploads/${fileName}`, type: file.type });
}
