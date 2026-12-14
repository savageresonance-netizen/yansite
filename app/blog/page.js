import { articles } from '../data';
import { BlogBrowser } from '../interactions';

export const metadata = { title: 'Статьи и полезные материалы' };
const categories = ['Все','Биохакинг','Психология','Разборы кейсов','Нейробиология'];

export default function BlogPage() {
  return <main id="top" className="blog-page"><section className="page-hero"><div className="wrap"><h1>Статьи и полезные материалы</h1><BlogBrowser articles={articles} categories={categories}/></div></section>
  </main>;
}
