import { getArticles } from '../data';
import { BlogBrowser } from '../interactions';

export const metadata = { title: 'Статьи и полезные материалы' };
const categories = ['Все','Биохакинг','Психология'];

export const dynamic = 'force-dynamic';

export default async function BlogPage() {
  const articles = await getArticles();
  const categoryOptions = [...new Set([...categories, ...articles.map(article => article.category)])];
  return <main id="top" className="blog-page"><section className="page-hero"><div className="wrap"><h1>Статьи и полезные материалы</h1><BlogBrowser articles={articles} categories={categoryOptions}/></div></section>
  </main>;
}
