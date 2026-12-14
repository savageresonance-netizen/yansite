import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { products } from '../../data';
import { Eyebrow } from '../../components';
import { ProductTabs } from '../../interactions';
import { PreviewButton, PurchaseButton } from '../../product-actions';

export function generateStaticParams() {
  return products.map(product => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = products.find(item => item.slug === slug);
  return product ? { title: product.title, description: product.description } : {};
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = products.find(item => item.slug === slug);
  if (!product) notFound();

  return <main id="top" className="product-page"><section className="page-hero product-breadcrumbs"><div className="wrap"><div><Link href="/">Главная</Link> <span>/</span> <Link href={product.category === 'Психология' ? '/life' : '/biohacking'}>{product.category}</Link> <span>/</span> <Link href="/catalog">Каталог</Link> <span>/</span> {product.title}</div></div></section>
    <section className="section product-main"><div className="wrap product-detail"><div className="product-art product-detail-art"><Image src={product.image} alt={'Обложка материала «'+product.title+'»'} fill priority sizes="(max-width: 700px) 90vw, 46vw"/></div><div className="copy"><Eyebrow>{product.category} | PDF Гайд</Eyebrow><h1 className="product-title">{product.title}</h1><div><span className="price-large">{product.price}</span>{product.oldPrice && <span className="old-price">{product.oldPrice}</span>}</div><div className="specs"><div><span>▱ &nbsp;Формат:</span><strong>Электронный PDF</strong></div><div><span>✉ &nbsp;Объём:</span><strong>{product.pages} страницы</strong></div><div><span>☆ &nbsp;Доставка:</span><strong>На Email/VK</strong></div></div><div className="hero-buttons"><PurchaseButton label="Купить и получить материал"/><PreviewButton/></div></div></div></section>
    <section className="section product-info"><div className="wrap"><ProductTabs description={product.description}/><aside className="product-notice"><span>ⓘ</span><div><strong>Важная информация</strong><p>Данный материал носит исключительно информационный характер и не является медицинской рекомендацией, диагностикой или лечением. Перед применением любых добавок и изменением образа жизни рекомендуется проконсультироваться с врачом или специалистом в области здравоохранения.</p></div></aside></div></section>
  </main>;
}
