'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

const navItems = [
  ['Вселенная биохакинга', '/biohacking'], ['Ключ к пониманию жизни', '/life'],
  ['Услуги', '/services'], ['Каталог', '/catalog'], ['Статьи', '/blog'], ['Контакты', '/contacts'],
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="topbar"><div className="wrap head">
    <Link className="brand" href="/"><Image src="/images/site/logo.png" alt="Ян Кимаковский" width={270} height={65} priority /></Link>
    <nav className="nav" aria-label="Главная навигация">{navItems.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
    <Link className="nav-cta" href="/contacts#request">Записаться</Link>
    <button className={'burger'+(menuOpen ? ' active' : '')} type="button" aria-label="Открыть меню" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /><span /></button>
    <nav className={'mobile-nav' + (menuOpen ? ' open' : '')} aria-label="Мобильная навигация">
      <button className="menu-close" type="button" aria-label="Закрыть меню" onClick={() => setMenuOpen(false)}>×</button>
      <div className="menu-links">{[...navItems.slice(2), ['Партнёры', '/contacts'], ['Скидки', '/catalog']].map(([label, href]) => <Link key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</Link>)}</div>
      <div className="menu-right"><div className="menu-hubs">{navItems.slice(0, 2).map(([label, href]) => <Link key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</Link>)}</div><div className="menu-legal"><p>Самозанятый: <strong>Кимаковский Я.В.</strong><br />ИНН: <strong>123456789012</strong></p><Link href="/contacts#offer-products" onClick={() => setMenuOpen(false)}>Договор оферты (Инфопродукты)</Link><Link href="/contacts#offer-services" onClick={() => setMenuOpen(false)}>Договор оферты (Услуги)</Link><Link href="/contacts#privacy" onClick={() => setMenuOpen(false)}>Политика конфиденциальности</Link></div></div>
    </nav>
  </div></header>;
}

export function SiteFooter() {
  return <footer className="footer"><div className="wrap"><div className="footer-top">
    <div><Link className="footer-brand" href="/"><Image src="/images/site/logo-white.png" alt="Ян Кимаковский" width={480} height={125} /></Link><p>Здоровье. Эмоции. Развитие.<br />Гармония с собой и миром.</p></div>
    <div><h3>Разделы</h3><div className="footer-links">{navItems.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}<Link href="/contacts">Партнёры</Link><Link href="/catalog">Скидки</Link></div></div>
    <div className="footer-legal"><p>Самозанятый: <strong>Кимаковский Я.В.</strong><br />ИНН: <strong>123456789012</strong></p><div className="socials"><Link href="/contacts" aria-label="ВКонтакте"><Image src="/images/site/vk-icon.png" alt="VK" width={50} height={50} /></Link><Link href="/contacts" aria-label="Telegram"><Image src="/images/site/telegram-icon.png" alt="Telegram" width={50} height={50} /></Link></div></div>
  </div><div className="footer-bottom"><span>© 2026. Все права защищены.</span><div><Link href="/contacts#offer-products">Договор оферты (Инфопродукты)</Link><Link href="/contacts#offer-services">Договор оферты (Услуги)</Link><Link href="/contacts#privacy">Политика конфиденциальности</Link></div></div></div></footer>;
}
