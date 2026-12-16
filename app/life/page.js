import Image from 'next/image';
import Link from 'next/link';
import { getArticles, getProducts } from '../data';
import { ArticleSection } from '../components';
import { TopicMaterials } from '../interactions';

export const metadata = { title: 'Ключ к пониманию жизни' };

const themes = [
  ['Связь эмоций и здоровья', 'Изучаем, как эмоции влияют на физическое состояние и работу организма. Психосоматика помогает понять истинные причины недомоганий и найти пути к восстановлению через работу с внутренними процессами.'],
  ['Нейробиология и мышление', 'Разбираем, как работают мозг и нейронные связи, формируются убеждения, привычки и поведенческие модели. Учимся менять устоявшиеся паттерны мышления и создавать более здоровые и эффективные нейронные маршруты.'],
  ['Глубинный анализ ситуаций', 'Помогаем увидеть скрытые мотивы, проработать внутренние конфликты и найти опоры. Это позволяет уверенно ориентироваться в личной жизни, принимать осознанные решения и строить гармоничные отношения с собой и окружающими.'],
];

export const dynamic = 'force-dynamic';

export default async function LifePage() {
  const [articles, products] = await Promise.all([getArticles(), getProducts()]);
  const materials = products.filter(product => product.category === 'Психология');
  const materialCategories = [...new Set(['Все', 'Психология', 'Самопознание', 'Личностный рост', 'Мотивация', 'Отношения', ...materials.map(product => product.category)])];
  const featuredArticles = [...articles].sort((a, b) => (a.slug === 'son-i-energiya' ? -1 : 0) - (b.slug === 'son-i-energiya' ? -1 : 0));
  return <main id="top">
    <section className="page-hero topic-hero life-hero"><div className="wrap"><h1>Ключ к пониманию жизни</h1><p className="lead">Я верю, что настоящая свобода начинается с понимания себя. Мы работаем с эмоциями, мышлением, внутренней опорой и нейробиологией, чтобы вы могли лучше понимать свои реакции, управлять состоянием и строить жизнь, которая действительно откликается. Без токсичной позитивности и культа продуктивности — только честный подход, научные знания и практические инструменты.</p><div className="hero-buttons"><Link className="btn" href="/catalog?category=Психология">Перейти к материалам</Link></div></div></section>
    <section className="section life-themes"><div className="wrap"><h2>Смысловые направления работы</h2><div className="cards topic-cards">{themes.map(([title, text], index) => <article className="topic-card" key={title}><Image src={'/images/site/topic-' + (index + 1) + '.png'} alt="" width={340} height={250} /><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
    <TopicMaterials title="Материалы по Психологии и Самопознанию" products={materials} categories={materialCategories} />
    <ArticleSection title="Статьи и разборы ситуаций" articles={featuredArticles} reference />
  </main>;
}
