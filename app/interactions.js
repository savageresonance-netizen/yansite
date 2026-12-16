'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { ArticleCard, ProductGrid } from './components';

function BrowserControls({ query, setQuery, categories, category, setCategory }) {
  const [open, setOpen] = useState(false);
  const searchRef = useRef(null);
  return <><div className="browser-search-row"><label className="search"><span aria-hidden="true">⌕</span><input ref={searchRef} value={query} onChange={event => setQuery(event.target.value)} placeholder="Поиск" aria-label="Поиск" /></label><button className="btn browser-search-button" type="button" onClick={() => searchRef.current?.focus()}>Поиск</button><button className="browser-filter-button" type="button" aria-label="Параметры" aria-expanded={open} onClick={() => setOpen(true)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="white"/><circle cx="16" cy="12" r="2" fill="white"/><circle cx="9" cy="18" r="2" fill="white"/></svg></button></div><div className={'browser-filter-panel' + (open ? ' open' : '')}><div className="browser-filter-heading"><strong>Параметры</strong><button type="button" aria-label="Закрыть параметры" onClick={() => setOpen(false)}>×</button></div><FilterBar categories={categories} selected={category} onSelect={value => { setCategory(value); setOpen(false); }} /></div></>;
}

function useInitialCount() {
  const [count, setCount] = useState(6);
  useEffect(() => { if (window.matchMedia('(max-width: 700px)').matches) setCount(4); }, []);
  return [count, setCount];
}

function FilterBar({ categories, selected, onSelect }) {
  return <div className="filters">{categories.map(category => <button type="button" className={'filter' + (category === selected ? ' active' : '')} key={category} onClick={() => onSelect(category)}>{category}</button>)}</div>;
}

export function TopicMaterials({ title, products, categories }) {
  const [category, setCategory] = useState('Все');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const terms = {
    'Самопознание': ['самопозн', 'себя', 'самоподдерж'],
    'Личностный рост': ['развит', 'привыч', 'мышлен'],
    'Мотивация': ['мотивац'],
    'Отношения': ['отношени', 'семь', 'границ'],
    'Эволюция': ['эволюц'],
  };
  const filtered = category === 'Все' ? products : products.filter(product => {
    if (product.category === category) return true;
    const searchText = (product.title + ' ' + product.description).toLocaleLowerCase('ru');
    return (terms[category] || []).some(term => searchText.includes(term));
  });

  return <section className="section topic-materials"><div className="wrap"><div className="topic-materials-heading"><h2>{title}</h2><button className="topic-filter-toggle" type="button" aria-label="Параметры" aria-expanded={filtersOpen} onClick={() => setFiltersOpen(true)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="white"/><circle cx="16" cy="12" r="2" fill="white"/><circle cx="9" cy="18" r="2" fill="white"/></svg></button></div><div className={'topic-filter-panel' + (filtersOpen ? ' open' : '')}><div className="topic-filter-panel-heading"><strong>Параметры</strong><button type="button" aria-label="Закрыть параметры" onClick={() => setFiltersOpen(false)}>×</button></div><FilterBar categories={categories} selected={category} onSelect={value => { setCategory(value); setFiltersOpen(false); }} /></div><ProductGrid products={filtered.slice(0, 6)} />{!filtered.length && <p className="empty-state">В этой категории пока нет материалов.</p>}</div></section>;
}

export function PricingCarousel({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(max-width: 700px)').matches && ref.current?.children[1]) {
      const container = ref.current;
      const card = container.children[1];
      container.scrollLeft = card.offsetLeft - container.offsetLeft - (container.clientWidth - card.offsetWidth) / 2;
    }
  }, []);
  return <div className="pricing" ref={ref}>{children}</div>;
}

export function CatalogBrowser({ products, categories }) {
  const [category, setCategory] = useState('Все');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useInitialCount();
  const filtered = useMemo(() => products.filter(product => {
    const matchesCategory = category === 'Все' || (category === 'Электронные PDF' && product.type.includes('PDF')) || (category === 'Гайды и методички' && /Гайд|Методичка/.test(product.type)) || (category === 'Бумажные книги' && /книг/i.test(product.type)) || product.category === category;
    const matchesQuery = (product.title + ' ' + product.category + ' ' + product.type).toLocaleLowerCase('ru').includes(query.trim().toLocaleLowerCase('ru'));
    return matchesCategory && matchesQuery;
  }), [category, products, query]);

  return <>
    <BrowserControls query={query} setQuery={setQuery} categories={categories} category={category} setCategory={value => { setCategory(value); setVisibleCount(window.matchMedia('(max-width: 700px)').matches ? 4 : 6); }} />
    <div className="catalog-layout"><aside className="sidebar"><h3>Категории</h3>{categories.map(item => <button type="button" key={item} className={item === category ? 'active' : ''} onClick={() => { setCategory(item); setVisibleCount(12); }}>{item === 'Все' ? 'Все материалы' : item}</button>)}</aside><div>
      <ProductGrid products={filtered.slice(0, visibleCount)} className="catalog-grid" />
      {!filtered.length && <p className="empty-state">По вашему запросу ничего не найдено.</p>}
      {visibleCount < filtered.length && <div className="catalog-more"><button type="button" className="btn" onClick={() => setVisibleCount(count => count + 6)}>Показать еще</button></div>}
      <p className="catalog-count">Показано {Math.min(visibleCount, filtered.length)} из {filtered.length} материалов</p>
    </div></div>
  </>;
}

export function BlogBrowser({ articles, categories }) {
  const [category, setCategory] = useState('Все');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useInitialCount();
  const [allShown, setAllShown] = useState(false);
  const filtered = useMemo(() => articles.filter(article => {
    const matchesCategory = category === 'Все' || article.category === category;
    const matchesQuery = (article.title + ' ' + article.text).toLocaleLowerCase('ru').includes(query.trim().toLocaleLowerCase('ru'));
    return matchesCategory && matchesQuery;
  }), [articles, category, query]);

  const featured = articles[0];
  return <>
    <BrowserControls query={query} setQuery={value => { setQuery(value); setAllShown(false); }} categories={categories} category={category} setCategory={value => { setCategory(value); setAllShown(false); }} />
    {featured && category === 'Все' && !query && <article className="article-card feature-article"><a href={'/article/'+featured.slug} className="article-art" aria-label={featured.title}>{featured.coverImage && <Image src={featured.coverImage} alt="" fill sizes="(max-width:700px) 100vw, 40vw" />}</a><div className="article-content"><div className="feature-meta"><span>Из статьи | {featured.category}</span><span>◷ &nbsp;{featured.time}</span></div><h2>{featured.title}</h2><p>{featured.text}</p><a className="text-link" href={'/article/'+featured.slug}>Читать статью →</a></div></article>}
    <h2 className="all-articles-heading">Все статьи</h2>
    <div className="articles">{filtered.slice(0, visibleCount).map(article => <ArticleCard key={article.slug} article={article} reference />)}</div>
    {!filtered.length && <p className="empty-state">По вашему запросу ничего не найдено.</p>}
    {filtered.length > 0 && <div className="catalog-more"><button type="button" className="btn" onClick={() => { if (visibleCount < filtered.length) setVisibleCount(count => count + 6); else setAllShown(true); }}>Показать еще</button>{allShown && <p role="status">Все статьи уже показаны.</p>}</div>}
  </>;
}

export function PurchaseButton({ label = 'Купить и получить материал' }) {
  const [message, setMessage] = useState('');
  return <><button className="btn" type="button" onClick={() => setMessage('Оформление заказа подключается к платёжной системе.')}>{label}</button>{message && <div className="toast" role="status" onClick={() => setMessage('')}>{message}</div>}</>;
}

export function ProductTabs({ description }) {
  const [active, setActive] = useState(0);
  const tabs = ['Оглавление и структура', 'Для кого этот материал', 'Практическая ценность'];
  const contents = [<><strong>Что вы получите после изучения материала</strong><p>{description} Вы сможете применить знания на практике в повседневной жизни.</p></>, <p>Для тех, кто хочет лучше разобраться в теме и получить структурированный материал для изучения в собственном темпе.</p>, <p>Материал предлагает практические ориентиры для самостоятельной работы и применения знаний в повседневной жизни.</p>];
  return <div className="product-tabs">{tabs.map((tab, index) => <div className={'product-tab' + (index === active ? ' active' : '')} key={tab}><button type="button" aria-expanded={index === active} onClick={() => setActive(index)}>{tab}<span>⌄</span></button><div className="product-tab-content">{contents[index]}</div></div>)}</div>;
}

