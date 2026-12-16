import Link from 'next/link';
import { getArticles, getProducts } from '../data';
import { ArticleSection } from '../components';
import { TopicMaterials } from '../interactions';

export const metadata = { title: 'Вселенная биохакинга' };

const subjects = ['Эндокринология', 'Аллергиология', 'Психология', 'Кардиология', 'Нейробиология', 'Нутрициология', 'История эволюции человека'];

export const dynamic = 'force-dynamic';

export default async function BiohackingPage() {
  const [articles, products] = await Promise.all([getArticles(), getProducts()]);
  const materials = products.filter(product => ['Биохакинг', 'Здоровье', 'Психология', 'Нутрициология'].includes(product.category));
  const materialCategories = [...new Set(['Все', 'Биохакинг', 'Здоровье', 'Психология', 'Эволюция', 'Нутрициология', ...materials.map(product => product.category)])];
  const featuredArticles = [...articles].sort((a, b) => (a.slug === 'son-i-energiya' ? -1 : 0) - (b.slug === 'son-i-energiya' ? -1 : 0));
  return <main id="top">
    <section className="page-hero topic-hero bio-hero"><div className="wrap"><h1>Добро пожаловать во<br /> Вселенную биохакинга!</h1><p className="lead">В своей работе я объединяю лучшее из советской медицины, натуропатии и современных исследований, в том числе из Гарвардской медицинской школы. Моя цель — помочь вам сохранить здоровье, энергию и качество жизни на долгие годы.</p><div className="hero-buttons"><Link className="btn" href="/catalog?category=Биохакинг">Перейти к материалам</Link><Link className="btn btn-outline" href="/contacts#request">Моя история</Link></div></div></section>
    <section className="scientific-interests" aria-labelledby="scientific-interests-title"><h2 id="scientific-interests-title" className="visually-hidden">Сферы научных интересов</h2><ul className="visually-hidden">{subjects.map(subject => <li key={subject}>{subject}</li>)}</ul><picture aria-hidden="true"><source media="(max-width: 700px)" srcSet="/images/site/scientific-interests-mobile.webp" /><img src="/images/site/scientific-interests.webp" alt="" width="1440" height="810" /></picture></section>
    <TopicMaterials title="Материалы и книги по Биохакингу" products={materials} categories={materialCategories} />
    <ArticleSection title="Полезные статьи о биохакинге и здоровье" articles={featuredArticles} reference />
  </main>;
}
