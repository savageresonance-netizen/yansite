'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';

const navItems = [
  ['Вселенная биохакинга', '/biohacking'], ['Ключ к пониманию жизни', '/life'],
  ['Услуги', '/services'], ['Каталог', '/catalog'], ['Статьи', '/blog'], ['Контакты', '/contacts'],
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);
  useEffect(() => {
    if (!menuOpen) return undefined;
    const root = document.documentElement;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    const previousOverscroll = document.body.style.overscrollBehavior;
    root.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.body.style.overscrollBehavior = 'none';
    return () => {
      root.style.overflow = previousRootOverflow;
      document.body.style.overflow = previousBodyOverflow;
      document.body.style.overscrollBehavior = previousOverscroll;
    };
  }, [menuOpen]);
  return <header className={'topbar' + (scrolled ? ' scrolled' : '') + (menuOpen ? ' menu-open' : '')}><div className="wrap head">
    <Link className="brand" href="/"><Image src="/images/site/logo.svg" alt="Ян Кимаковский" width={270} height={65} priority /></Link>
    <nav className="nav" aria-label="Главная навигация">{navItems.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
    <Link className="nav-cta" href="/contacts#request">Записаться</Link>
    <button className={'burger'+(menuOpen ? ' active' : '')} type="button" aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Image src={menuOpen ? "/images/site/menu-close.svg" : "/images/site/menu-open.svg"} alt="" width={42} height={28} /></button>
    <nav className={'mobile-nav' + (menuOpen ? ' open' : '')} aria-label="Мобильная навигация">
      <div className="menu-links">{[...navItems.slice(2), ['Партнёры', '/contacts'], ['Скидки', '/catalog']].map(([label, href]) => <Link key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</Link>)}<div className="menu-socials"><Link href="/contacts" aria-label="ВКонтакте" onClick={() => setMenuOpen(false)}><Image src="/images/site/vk.svg" alt="VK" width={50} height={50} /></Link><Link href="/contacts" aria-label="Telegram" onClick={() => setMenuOpen(false)}><Image src="/images/site/telegram.svg" alt="Telegram" width={50} height={50} /></Link></div></div>
      <div className="menu-right"><div className="menu-hubs">{navItems.slice(0, 2).map(([label, href]) => <Link key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</Link>)}</div><div className="menu-legal"><p>Самозанятый: <strong>Кимаковский Я.В.</strong><br />ИНН: <strong>123456789012</strong></p><Link href="/contacts#offer-products" onClick={() => setMenuOpen(false)}>Договор оферты (Инфопродукты)</Link><Link href="/contacts#offer-services" onClick={() => setMenuOpen(false)}>Договор оферты (Услуги)</Link><Link href="/contacts#privacy" onClick={() => setMenuOpen(false)}>Политика конфиденциальности</Link></div></div>
    </nav>
  </div></header>;
}

export function SiteFooter() {
  return <footer className="footer"><div className="wrap"><div className="footer-top">
    <div><Link className="footer-brand" href="/"><Image src="/images/site/logo-white.svg" alt="Ян Кимаковский" width={480} height={125} /></Link><p>Здоровье. Эмоции. Развитие.<br />Гармония с собой и миром.</p></div>
    <div><h3>Разделы</h3><div className="footer-links">{navItems.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}<Link href="/contacts">Партнёры</Link><Link href="/catalog">Скидки</Link></div></div>
    <div className="footer-legal"><p>Самозанятый: <strong>Кимаковский Я.В.</strong><br />ИНН: <strong>123456789012</strong></p><div className="socials"><Link href="/contacts" aria-label="ВКонтакте"><Image src="/images/site/vk.svg" alt="VK" width={50} height={50} /></Link><Link href="/contacts" aria-label="Telegram"><Image src="/images/site/telegram.svg" alt="Telegram" width={50} height={50} /></Link></div></div>
  </div><div className="footer-bottom"><span>© 2026. Все права защищены.</span><div><Link href="/contacts#offer-products">Договор оферты (Инфопродукты)</Link><Link href="/contacts#offer-services">Договор оферты (Услуги)</Link><Link href="/contacts#privacy">Политика конфиденциальности</Link></div></div></div></footer>;
}
