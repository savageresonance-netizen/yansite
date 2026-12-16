import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import seededProducts from './imported-products.json';
import seededArticles from './imported-articles.json';

const storeDirectory = process.env.CONTENT_DATA_DIR || path.join(process.cwd(), '.content-data');
const storeFile = path.join(storeDirectory, 'content.json');
let writeQueue = Promise.resolve();

export async function getContent() {
  try {
    return JSON.parse(await readFile(storeFile, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return { products: seededProducts, articles: seededArticles };
  }
}

export async function getProducts() {
  const { products } = await getContent();
  return products.filter(item => item.published !== false);
}

export async function getArticles() {
  const { articles } = await getContent();
  return articles.filter(item => item.published !== false);
}

export async function saveContent(content) {
  const write = writeQueue.then(async () => {
    await mkdir(storeDirectory, { recursive: true });
    const temporaryFile = `${storeFile}.${process.pid}.tmp`;
    await writeFile(temporaryFile, JSON.stringify(content, null, 2), 'utf8');
    await rename(temporaryFile, storeFile);
  });
  writeQueue = write.catch(() => {});
  return write;
}
