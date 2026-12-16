import Link from 'next/link';
import Image from 'next/image';

export function Eyebrow({ children }) { return <div className="eyebrow">{children}</div>; }
export function PageHero({ eyebrow, title, children }) {
  return <section className="page-hero"><div className="wrap">{eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}<h1>{title}</h1>{children}</div></section>;
}
export function SectionHeading({ eyebrow, title, href, link = 'Все материалы →' }) {
  return <div className="section-head"><div><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2></div>{href && <Link className="text-link" href={href}>{link}</Link>}</div>;
}
export function ProductCard({ product }) {
  const href = '/product/' + product.slug;
  return <article className="product" data-category={product.category}>
    <Link href={href} className="product-art" aria-label={product.title}>{product.coverImage && <Image src={product.coverImage} alt={'Обложка «' + product.title + '»'} fill sizes="(max-width:700px) 50vw, 25vw" />}</Link>
    <div className="product-meta">{product.category} | PDF</div><h3>{product.title}</h3>
    <div className="product-bottom"><span>{product.price}</span></div>
    <div className="product-actions"><Link className="btn" href={href}>Купить</Link><Link className="text-link" href={href}>Подробнее</Link></div>
  </article>;
}
export function ProductGrid({ products, className = 'product-grid' }) {
  return <div className={className}>{products.map(product => <ProductCard key={product.slug} product={product} />)}</div>;
}
export function ArticleCard({ article, reference = false }) {
  const href = '/article/' + article.slug;
  return <article className="article-card" data-category={article.category}>
    <Link href={href} className="article-art" aria-label={article.title}>{article.coverImage && <Image src={article.coverImage} alt="" fill sizes="(max-width:700px) 100vw, 33vw" />}{reference && <span className="article-time">◷ &nbsp;{article.time.replace('минут чтения', 'мин').replace('минуты чтения', 'мин')}</span>}</Link>
    <div className="article-content">{!reference && <div className="article-meta">{article.category} · {article.time}</div>}<h3><Link href={href}>{article.title}</Link></h3><p>{article.text}</p><Link className="text-link" href={href}>Читать статью {reference && '→'}</Link></div>
  </article>;
}
export function ArticleGrid({ articles, className = 'articles' }) {
  return <div className={className}>{articles.map(article => <ArticleCard key={article.slug} article={article} />)}</div>;
}
export function BookCover({ title, category }) {
  return <div className="book-cover-art"><span className="book-cover-title">{title}</span><span className="book-cover-category">{category} · PDF</span></div>;
}
export function ProductSection({ title = 'Фокусные продукты', products, count = 4 }) {
  return <section className="section"><div className="wrap"><SectionHeading eyebrow="Материалы и книги" title={title} href="/catalog" /><ProductGrid products={products.slice(0, count)} /></div></section>;
}
export function ArticleSection({ title = 'Статьи и полезные материалы', articles, count = 3, reference = false }) {
  return <section className={'section' + (reference ? ' topic-articles' : '')}><div className="wrap"><SectionHeading eyebrow="Знания и практика" title={title} href="/blog" link="Все статьи →" />{reference ? <><div className="articles">{articles.slice(0, count).map(article => <ArticleCard key={article.slug} article={article} reference />)}</div><Link className="btn topic-more" href="/blog">Смотреть еще</Link></> : <ArticleGrid articles={articles.slice(0, count)} />}</div></section>;
}
