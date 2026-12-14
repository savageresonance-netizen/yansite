import Link from 'next/link';

export default function NotFound() {
  return <main id="top" className="wrap not-found"><strong>404</strong><h1>Ой! Похоже, эта страница<br /> не найдена</h1><div className="not-found-actions"><Link className="btn" href="/">Вернуться на главную</Link><Link className="btn btn-outline" href="/catalog">Перейти в Каталог товаров</Link></div><p>Возможно вы искали:</p><nav className="not-found-links"><Link href="/biohacking">Вселенная биохакинга</Link><Link href="/life">Ключ к пониманию жизни</Link><Link href="/services">Консультации и услуги</Link><Link href="/blog">Блог и статьи</Link></nav></main>;
}
