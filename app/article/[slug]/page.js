import { notFound } from 'next/navigation';
import Link from 'next/link';
import { articles } from '../../data';

export function generateStaticParams() {
  return articles.map(article => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = articles.find(item => item.slug === slug);
  return article ? { title: article.title, description: article.text } : {};
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = articles.find(item => item.slug === slug);
  if (!article) notFound();
  const isStress = slug === 'nadpochechniki-i-stress';
  return <main id="top" className="reading-page"><section className="reading-breadcrumbs"><div className="wrap"><Link href="/">Главная</Link><span>/</span><Link href="/blog">Статьи</Link><span>/</span>{article.category}<span>/</span>{article.title}</div></section><section className="reading-section"><div className="wrap"><article className="reading-card"><div className="reading-top"><span className="reading-category">{isStress ? 'Биохакинг & Эндокринология' : article.category}</span><details className="reading-contents"><summary>Смотреть содержание</summary><nav><a href="#reaction">Как организм реагирует на стресс</a><a href="#recovery">С чего начать восстановление</a><a href="#support">Поддержка в повседневной жизни</a></nav></details></div><h1>{article.title}</h1><div className="reading-meta"><span>Ян Кимаковский</span><span>▣ &nbsp;15 сентября</span><span>◷ &nbsp;{article.time}</span></div><div className="reading-image" aria-hidden="true"/><p>{article.text} В этой статье разберём основные механизмы и практические подходы, которые помогут лучше понять тему.</p><h2 id="reaction">{isStress ? 'Как организм реагирует на хронический стресс' : 'Как организм реагирует на стресс'}</h2><p>Стрессовая реакция помогает организму адаптироваться к нагрузке. Когда напряжение становится постоянным, важно учитывать сон, питание, движение и эмоциональное состояние. Каждый из этих факторов влияет на самочувствие и запас энергии.</p><blockquote>Длительный стресс может влиять на самочувствие, сон и способность восстанавливаться.</blockquote><h2 id="recovery">С чего начать восстановление</h2><p>Полезно выстроить регулярный режим сна, уделять внимание полноценному питанию и выбирать посильную физическую активность. При длительных или выраженных симптомах следует обсудить их со специалистом, который сможет оценить ситуацию.</p><div className="reading-product"><span aria-hidden="true">▤</span><div><p>Подробнее о восстановлении сна — в авторской методичке.</p><Link className="btn" href="/product/vosstanovlenie-sna">Подробнее о материале</Link></div></div><h2 id="support">Поддержка в повседневной жизни</h2><p>Наблюдение за собственным состоянием поможет заметить закономерности и вовремя скорректировать нагрузку. Простые действия, которые удаётся поддерживать регулярно, становятся частью заботы о здоровье.</p><h2>Заключение</h2><p>Материал носит информационный характер и не заменяет консультацию специалиста.</p></article><div className="reading-actions"><Link className="btn btn-outline" href="/">На главную</Link><Link className="btn" href="/blog">Другие статьи</Link></div></div></section></main>;
}
