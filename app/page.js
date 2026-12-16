import Link from 'next/link';
import Image from 'next/image';
import { getProducts } from './data';
import { ProductSection } from './components';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const products = await getProducts();
  return <main id="top">
    <section className="ref-hero"><div className="ref-hero-inner"><h1>Врач-натуропат, специалист холистической<br className="desktop" /> медицины, нутрициолог с международной<br className="desktop" /> сертификацией, семейный психолог</h1><p>Рад приветствовать Вас на своём официальном сайте!<br />Меня зовут Ян Викторович Кимаковский</p><div className="hero-buttons"><Link className="btn" href="/biohacking">Погрузиться во Вселенную биохакинга</Link><Link className="btn btn-outline" href="/life">Взять в руки ключ к пониманию жизни</Link></div></div></section>
    <section className="ref-section mission"><h2>О миссии и исследовательской работе</h2><div className="mission-grid"><article><div className="ref-placeholder" /><div><h3>Физическое здоровье</h3><p>Исследую, как питание, образ жизни, микроэлементы и современные научные подходы помогают поддерживать энергию, иммунитет и долголетие. Моя цель - создать условия для естественного восстановления и укрепления организма на всех уровнях.</p></div></article><article><div className="ref-placeholder" /><div><h3>Эмоции и подсознание</h3><p>Изучаю влияние эмоций, мышления и подсознательных установок на качество жизни. Помогаю раскрыть внутренний потенциал, избавиться от ограничивающих убеждений и выстроить гармоничные отношения с собой и окружающим миром.</p></div></article></div></section>
    <ProductSection title="Фокусные продукты" products={products} count={4} />
    <section className="ref-services"><div className="service-photo"><Image src="/images/site/portrait-home.jpg" alt="Ян Кимаковский" fill sizes="(max-width:700px) 100vw, 42vw" /></div><div className="service-copy"><h2>Услуги и индивидуальная работа</h2><p>Провожу личные консультации, помогаю разобраться в причинах состояния здоровья, подобрать индивидуальные программы и сопровождение для достижения ваших целей.</p><Link href="/services" className="btn">Перейти в раздел услуг</Link></div></section>
  </main>;
}
