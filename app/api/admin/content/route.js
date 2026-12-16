import { NextResponse } from 'next/server';
import { getContent, saveContent } from '../../../../app/data';
import { isAdminRequest, sameOriginRequest } from '../../../../lib/admin-auth';

export const runtime = 'nodejs';
const maxPayloadBytes = 8 * 1024 * 1024;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function text(value, field, limit = 30000, required = false) {
  if (value == null && !required) return '';
  if (typeof value !== 'string' || value.length > limit || (required && !value.trim())) {
    throw new Error(`Проверьте поле «${field}».`);
  }
  return value.trim();
}

function localAsset(value, field) {
  const asset = text(value, field, 500);
  if (!asset) return '';
  if (!asset.startsWith('/') || asset.startsWith('//') || asset.includes('..') || /[\r\n]/.test(asset)) {
    throw new Error(`В поле «${field}» можно указать только путь к файлу на сайте.`);
  }
  return asset;
}

function uniqueSlugs(items, label) {
  const slugs = new Set();
  for (const item of items) {
    if (!slugPattern.test(item.slug)) throw new Error(`У ${label} должен быть адрес из латинских букв, цифр и дефисов.`);
    if (slugs.has(item.slug)) throw new Error(`Адрес «${item.slug}» уже используется.`);
    slugs.add(item.slug);
  }
}

function normalizeProducts(items) {
  if (!Array.isArray(items) || items.length > 1000) throw new Error('Некорректный список материалов.');
  const normalized = items.map(item => {
    if (!item || typeof item !== 'object') throw new Error('Некорректная карточка материала.');
    const pages = item.pages === '' || item.pages == null ? undefined : Number(item.pages);
    if (pages !== undefined && (!Number.isInteger(pages) || pages < 1 || pages > 100000)) throw new Error('Укажите корректное число страниц.');
    const coverImage = localAsset(item.coverImage || item.image, 'обложка');
    return {
      ...item,
      slug: text(item.slug, 'адрес', 100, true),
      title: text(item.title, 'название', 240, true),
      category: text(item.category, 'категория', 100, true),
      type: text(item.type, 'тип материала', 100),
      price: text(item.price, 'цена', 100),
      description: text(item.description, 'описание', 12000),
      coverImage,
      image: coverImage,
      preview: localAsset(item.preview, 'PDF-файл'),
      ...(pages === undefined ? { pages: undefined } : { pages }),
      published: item.published !== false,
    };
  });
  uniqueSlugs(normalized, 'материала');
  return normalized;
}

function normalizeArticles(items) {
  if (!Array.isArray(items) || items.length > 5000) throw new Error('Некорректный список статей.');
  const normalized = items.map(item => {
    if (!item || typeof item !== 'object') throw new Error('Некорректная статья.');
    const body = Array.isArray(item.body) ? item.body : String(item.body || '').split(/\n\s*\n/);
    const paragraphs = body.map(paragraph => text(paragraph, 'текст статьи', 50000)).filter(Boolean);
    if (!paragraphs.length) throw new Error('Добавьте текст статьи.');
    const articleText = text(item.text || paragraphs[0], 'краткое описание', 3000, true);
    return {
      ...item,
      slug: text(item.slug, 'адрес', 100, true),
      title: text(item.title, 'название', 240, true),
      category: text(item.category, 'категория', 100, true),
      time: text(item.time, 'время чтения', 100),
      text: articleText,
      body: paragraphs,
      coverImage: localAsset(item.coverImage, 'обложка статьи'),
      published: item.published !== false,
    };
  });
  uniqueSlugs(normalized, 'статьи');
  return normalized;
}

export async function GET(request) {
  if (!isAdminRequest(request)) return NextResponse.json({ error: 'Требуется вход в панель.' }, { status: 401 });
  try {
    return NextResponse.json(await getContent(), { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return NextResponse.json({ error: 'Не удалось прочитать материалы сайта.' }, { status: 500 });
  }
}

export async function PUT(request) {
  if (!isAdminRequest(request)) return NextResponse.json({ error: 'Требуется вход в панель.' }, { status: 401 });
  if (!sameOriginRequest(request)) return NextResponse.json({ error: 'Недопустимый источник запроса.' }, { status: 403 });
  const raw = await request.text();
  if (Buffer.byteLength(raw, 'utf8') > maxPayloadBytes) return NextResponse.json({ error: 'Размер данных превышает лимит.' }, { status: 413 });
  try {
    const payload = JSON.parse(raw);
    const content = await getContent();
    if (payload.type === 'products') content.products = normalizeProducts(payload.items);
    else if (payload.type === 'articles') content.articles = normalizeArticles(payload.items);
    else return NextResponse.json({ error: 'Неизвестный тип материалов.' }, { status: 400 });
    await saveContent(content);
    return NextResponse.json({ ok: true, content });
  } catch (error) {
    return NextResponse.json({ error: error instanceof SyntaxError ? 'Некорректный формат данных.' : error.message || 'Не удалось сохранить изменения.' }, { status: 400 });
  }
}
