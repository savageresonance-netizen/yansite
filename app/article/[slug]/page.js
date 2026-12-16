import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getArticles } from '../../data';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = (await getArticles()).find(item => item.slug === slug);
  return article ? { title: article.title, description: article.text } : {};
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = (await getArticles()).find(item => item.slug === slug);
  if (!article) notFound();

  return <main id="top" className="reading-page">
    <section className="reading-breadcrumbs"><div className="wrap"><Link href="/">Главная</Link><span>/</span><Link href="/blog">Статьи</Link><span>/</span>{article.category}<span>/</span>{article.title}</div></section>
    <section className="reading-section"><div className="wrap"><article className="reading-card">
      <div className="reading-top"><span className="reading-category">{article.category}</span></div>
      <h1>{article.title}</h1>
      <div className="reading-meta"><span>Ян Кимаковский</span><span>◷ &nbsp;{article.time}</span></div>
      {article.coverImage && <div className="reading-image"><Image src={article.coverImage} alt={article.title} fill sizes="(max-width:700px) 100vw, 70vw" /></div>}
      <div className="reading-body">{article.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
    </article><div className="reading-actions"><Link className="btn btn-outline" href="/">На главную</Link><Link className="btn" href="/blog">Другие статьи</Link></div></div></section>
  </main>;
}
