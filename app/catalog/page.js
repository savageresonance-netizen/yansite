import { getProducts } from '../data';
import { CatalogBrowser, PricingCarousel } from '../interactions';
import { Eyebrow, SectionHeading } from '../components';

export const metadata = { title: 'Каталог авторских материалов' };
const categories = ['Все','Биохакинг','Психология','Здоровье','Бумажные книги','Электронные PDF','Гайды и методички'];

export const dynamic = 'force-dynamic';

export default async function CatalogPage() {
  const products = await getProducts();
  const categoryOptions = [...new Set([...categories, ...products.map(product => product.category)])];
  return <main id="top" className="catalog-page"><section className="page-hero"><div className="wrap"><h1>Каталог авторских материалов</h1><CatalogBrowser products={products} categories={categoryOptions}/></div></section>
    <section className="section catalog-delivery"><div className="wrap"><h2>Как получить выбранный материал</h2><PricingCarousel>{[['01','Выбор продукта','Выберите электронный гайд или печатное издание в каталоге'],['02','Безопасная оплата','Оплатите заказ онлайн удобным способом (СБП, карта)'],['03','Мгновенная доставка','Ссылка на PDF файл придет на Email и в сообщения ВК сразу после оплаты.']].map(([number,title,text])=><article className="step" key={number}><span className="step-num">{number}</span><h3>{title}</h3><p>{text}</p></article>)}</PricingCarousel></div></section>
  </main>;
}
