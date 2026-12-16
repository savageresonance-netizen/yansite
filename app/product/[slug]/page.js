import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getProducts } from '../../data';
import { Eyebrow } from '../../components';
import { ProductTabs } from '../../interactions';
import { PreviewButton, PurchaseButton } from '../../product-actions';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = (await getProducts()).find(item => item.slug === slug);
  return product ? { title: product.title, description: product.description } : {};
}

function pageCountText(count) {
  if (!count) return 'Количество страниц уточняется';
  const lastTwo = count % 100;
  const lastOne = count % 10;
  const unit = lastTwo >= 11 && lastTwo <= 14 ? 'страниц' : lastOne === 1 ? 'страница' : lastOne >= 2 && lastOne <= 4 ? 'страницы' : 'страниц';
  return `${count} ${unit}`;
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = (await getProducts()).find(item => item.slug === slug);
  if (!product) notFound();

  return <main id="top" className="product-page"><section className="page-hero product-breadcrumbs"><div className="wrap"><div><Link href="/">Главная</Link> <span>/</span> <Link href={product.category === 'Психология' ? '/life' : '/biohacking'}>{product.category}</Link> <span>/</span> <Link href="/catalog">Каталог</Link> <span>/</span> {product.title}</div></div></section>
    <section className="section product-main"><div className="wrap product-detail"><div className="product-art product-detail-art"><Image src={product.coverImage || product.image} alt={'Обложка материала «'+product.title+'»'} fill priority sizes="(max-width: 700px) 90vw, 46vw"/></div><div className="copy"><Eyebrow>{product.category} | PDF Гайд</Eyebrow><h1 className="product-title">{product.title}</h1><div><span className="price-large">{product.price}</span>{product.oldPrice && <span className="old-price">{product.oldPrice}</span>}</div><div className="specs"><div><span><Image src="/images/site/detail-format.svg" alt="" width={20} height={16}/>Формат:</span><strong>Электронный PDF</strong></div><div><span><Image src="/images/site/detail-volume.svg" alt="" width={20} height={16}/>Объём:</span><strong>{pageCountText(product.pages)}</strong></div><div><span><Image src="/images/site/detail-delivery.svg" alt="" width={20} height={19}/>Доставка:</span><strong>Мгновенная на Email/VK</strong></div></div><div className="hero-buttons"><PurchaseButton label="Купить и получить материал"/><PreviewButton href={product.preview}/></div></div></div></section>
    <section className="section product-info"><div className="wrap"><ProductTabs description={product.description}/><aside className="product-notice"><span>ⓘ</span><div><strong>Важная информация</strong><p>Данный материал носит исключительно информационный характер и не является медицинской рекомендацией, диагностикой или лечением. Перед применением любых добавок и изменением образа жизни рекомендуется проконсультироваться с врачом или специалистом в области здравоохранения.</p></div></aside></div></section>
  </main>;
}
