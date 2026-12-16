'use client';

import { useEffect, useMemo, useState } from 'react';

const emptyContent = { products: [], articles: [] };
const emptyProduct = { title: '', slug: '', category: 'Здоровье', type: 'Книга · PDF-превью', price: 'По запросу', description: '', coverImage: '', image: '', preview: '', pages: '', published: true };
const emptyArticle = { title: '', slug: '', category: 'Психология', time: '3 минуты чтения', text: '', bodyText: '', coverImage: '', published: true };
const transliteration = { а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya' };

function slugify(value) {
  return value.toLocaleLowerCase('ru').split('').map(char => transliteration[char] ?? char).join('').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

async function responseJson(response) {
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || 'Не удалось выполнить запрос.');
  return result;
}

export default function AdminPanel() {
  const [content, setContent] = useState(emptyContent);
  const [ready, setReady] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeType, setActiveType] = useState('products');
  const [editingKey, setEditingKey] = useState(null);
  const [draft, setDraft] = useState(null);
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState('');

  const rows = content[activeType] || [];
  const selectedTitle = activeType === 'products' ? 'Книги и материалы' : 'Статьи';

  useEffect(() => {
    fetch('/api/admin/content', { cache: 'no-store' })
      .then(async response => {
        if (response.status === 401) return null;
        return responseJson(response);
      })
      .then(data => {
        if (data) { setContent(data); setLoggedIn(true); }
      })
      .catch(error => setLoginError(error.message))
      .finally(() => setReady(true));
  }, []);

  const publishedCount = useMemo(() => rows.filter(item => item.published !== false).length, [rows]);

  async function login(event) {
    event.preventDefault();
    setLoginError('');
    try {
      await responseJson(await fetch('/api/admin/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) }));
      setContent(await responseJson(await fetch('/api/admin/content', { cache: 'no-store' })));
      setPassword('');
      setLoggedIn(true);
    } catch (error) { setLoginError(error.message); }
  }

  async function logout() {
    await fetch('/api/admin/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'logout' }) });
    setLoggedIn(false);
    setDraft(null);
    setEditingKey(null);
  }

  function startNew() {
    setEditingKey(null);
    setDraft(activeType === 'products' ? { ...emptyProduct } : { ...emptyArticle });
    setMessage('');
  }

  function startEdit(item) {
    setEditingKey(item.slug);
    setDraft(activeType === 'products'
      ? { ...emptyProduct, ...item, pages: item.pages ?? '' }
      : { ...emptyArticle, ...item, bodyText: (item.body || []).join('\n\n') });
    setMessage('');
  }

  function updateDraft(field, value) {
    setDraft(current => ({ ...current, [field]: value }));
  }

  async function uploadFile(field, file) {
    if (!file) return;
    setUploading(field);
    setMessage('');
    try {
      const form = new FormData();
      form.append('file', file);
      const result = await responseJson(await fetch('/api/admin/upload', { method: 'POST', body: form }));
      setDraft(current => ({ ...current, [field]: result.url, ...(field === 'coverImage' && activeType === 'products' ? { image: result.url } : {}) }));
      setMessage('Файл загружен. Сохраните карточку, чтобы применить изменения.');
    } catch (error) { setMessage(error.message); }
    finally { setUploading(''); }
  }

  async function saveItem(event) {
    event.preventDefault();
    if (!draft) return;
    setSaving(true);
    setMessage('');
    const slug = draft.slug.trim() || slugify(draft.title);
    const item = activeType === 'products'
      ? { ...draft, slug, pages: draft.pages === '' ? undefined : Number(draft.pages), image: draft.coverImage }
      : { ...draft, slug, body: draft.bodyText.split(/\n\s*\n/).map(part => part.trim()).filter(Boolean), text: draft.text.trim() || draft.bodyText.split(/\n\s*\n/).map(part => part.trim()).find(Boolean) || '' };
    const nextRows = editingKey
      ? rows.map(row => row.slug === editingKey ? item : row)
      : [item, ...rows];
    try {
      const result = await responseJson(await fetch('/api/admin/content', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: activeType, items: nextRows }) }));
      setContent(result.content);
      setDraft(null);
      setEditingKey(null);
      setMessage('Изменения сохранены и опубликованы на сайте.');
    } catch (error) { setMessage(error.message); }
    finally { setSaving(false); }
  }

  async function deleteItem() {
    if (!editingKey || !window.confirm('Удалить этот материал?')) return;
    setSaving(true);
    try {
      const result = await responseJson(await fetch('/api/admin/content', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: activeType, items: rows.filter(row => row.slug !== editingKey) }) }));
      setContent(result.content);
      setDraft(null);
      setEditingKey(null);
      setMessage('Материал удалён.');
    } catch (error) { setMessage(error.message); }
    finally { setSaving(false); }
  }

  if (!ready) return <main className="admin-page"><div className="admin-loading">Загрузка панели…</div></main>;

  if (!loggedIn) return <main className="admin-page admin-login-page"><form className="admin-login" onSubmit={login}>
    <span className="admin-kicker">ЯН КИМАКОВСКИЙ · САЙТ</span>
    <h1>Панель управления</h1>
    <p>Войдите, чтобы добавлять и редактировать материалы сайта.</p>
    <label>Пароль администратора<input autoComplete="current-password" type="password" value={password} onChange={event => setPassword(event.target.value)} required /></label>
    {loginError && <p className="admin-error" role="alert">{loginError}</p>}
    <button className="admin-primary" type="submit">Войти</button>
  </form></main>;

  return <main className="admin-page">
    <header className="admin-header"><div><span className="admin-kicker">ЯН КИМАКОВСКИЙ · САЙТ</span><h1>Панель управления</h1></div><div className="admin-header-actions"><a href="/" target="_blank" rel="noreferrer">Открыть сайт ↗</a><button type="button" onClick={logout}>Выйти</button></div></header>
    <div className="admin-shell">
      <aside className="admin-sidebar"><p>КОНТЕНТ САЙТА</p>
        <button type="button" className={activeType === 'products' ? 'active' : ''} onClick={() => { setActiveType('products'); setDraft(null); setMessage(''); }}>Книги и материалы <span>{content.products.length}</span></button>
        <button type="button" className={activeType === 'articles' ? 'active' : ''} onClick={() => { setActiveType('articles'); setDraft(null); setMessage(''); }}>Статьи <span>{content.articles.length}</span></button>
        <div className="admin-sidebar-note">Черновики не отображаются посетителям. Опубликованные записи появляются на сайте сразу после сохранения.</div>
      </aside>
      <section className="admin-workspace">
        <div className="admin-list-panel"><div className="admin-panel-heading"><div><h2>{selectedTitle}</h2><span>{publishedCount} опубликовано · {rows.length} всего</span></div><button className="admin-primary" type="button" onClick={startNew}>＋ Добавить</button></div>
          <div className="admin-items">{rows.map(item => <button type="button" key={item.slug} className={'admin-item' + (editingKey === item.slug ? ' selected' : '')} onClick={() => startEdit(item)}>
            <span className="admin-thumb">{(item.coverImage || item.image) ? <img src={item.coverImage || item.image} alt="" /> : <span>{activeType === 'products' ? 'К' : 'С'}</span>}</span>
            <span className="admin-item-copy"><strong>{item.title}</strong><small>{item.category} · {item.slug}</small></span>
            <span className={'admin-status' + (item.published === false ? ' draft' : '')}>{item.published === false ? 'Черновик' : 'Опубликовано'}</span>
          </button>)}
          {!rows.length && <p className="admin-empty">Пока здесь нет материалов.</p>}</div>
        </div>

        <div className="admin-editor-panel">
          {!draft ? <div className="admin-editor-empty"><span>✎</span><h2>Выберите запись</h2><p>Или создайте новую, чтобы добавить её на сайт.</p></div> : <form className="admin-form" onSubmit={saveItem}>
            <div className="admin-panel-heading"><div><h2>{editingKey ? 'Редактирование' : 'Новая запись'}</h2><span>{activeType === 'products' ? 'Материал каталога' : 'Публикация в блоге'}</span></div><button className="admin-secondary" type="button" onClick={() => { setDraft(null); setEditingKey(null); }}>Закрыть</button></div>
            <div className="admin-form-grid">
              <label className="wide">Название<input value={draft.title} onChange={event => { const title = event.target.value; setDraft(current => ({ ...current, title, ...(!editingKey ? { slug: slugify(title) } : {}) })); }} required /></label>
              <label>Адрес страницы<input value={draft.slug} onChange={event => updateDraft('slug', slugify(event.target.value))} placeholder="adres-stranitsy" required /></label>
              <label>Категория<input value={draft.category} onChange={event => updateDraft('category', event.target.value)} required /></label>
              {activeType === 'products' ? <>
                <label>Тип материала<input value={draft.type} onChange={event => updateDraft('type', event.target.value)} placeholder="Книга · PDF-превью" /></label>
                <label>Цена<input value={draft.price} onChange={event => updateDraft('price', event.target.value)} placeholder="По запросу" /></label>
                <label>Количество страниц<input type="number" min="1" value={draft.pages} onChange={event => updateDraft('pages', event.target.value)} /></label>
                <label className="wide">Описание<textarea rows="4" value={draft.description} onChange={event => updateDraft('description', event.target.value)} /></label>
                <AssetField title="Обложка книги или материала" value={draft.coverImage} accept="image/jpeg,image/png,image/webp,image/avif" uploading={uploading === 'coverImage'} onUpload={file => uploadFile('coverImage', file)} onChange={value => { updateDraft('coverImage', value); updateDraft('image', value); }} />
                <AssetField title="PDF-файл или превью" value={draft.preview} accept="application/pdf" uploading={uploading === 'preview'} onUpload={file => uploadFile('preview', file)} onChange={value => updateDraft('preview', value)} />
              </> : <>
                <label>Время чтения<input value={draft.time} onChange={event => updateDraft('time', event.target.value)} placeholder="3 минуты чтения" /></label>
                <label className="wide">Краткое описание для карточки<textarea rows="3" value={draft.text} onChange={event => updateDraft('text', event.target.value)} required /></label>
                <label className="wide">Текст статьи<textarea className="admin-article-body" rows="12" value={draft.bodyText} onChange={event => updateDraft('bodyText', event.target.value)} placeholder="Разделяйте абзацы пустой строкой" required /></label>
                <AssetField title="Обложка статьи" value={draft.coverImage} accept="image/jpeg,image/png,image/webp,image/avif" uploading={uploading === 'coverImage'} onUpload={file => uploadFile('coverImage', file)} onChange={value => updateDraft('coverImage', value)} />
              </>}
              <label className="admin-publish wide"><input type="checkbox" checked={draft.published !== false} onChange={event => updateDraft('published', event.target.checked)} />Опубликовать на сайте</label>
            </div>
            {message && <p className="admin-message" role="status">{message}</p>}
            <div className="admin-form-actions">{editingKey && <button type="button" className="admin-danger" onClick={deleteItem} disabled={saving}>Удалить</button>}<button type="submit" className="admin-primary" disabled={saving || !!uploading}>{saving ? 'Сохраняю…' : 'Сохранить'}</button></div>
          </form>}
        </div>
      </section>
    </div>
    {!draft && message && <p className="admin-toast" role="status">{message}</p>}
  </main>;
}

function AssetField({ title, value, accept, uploading, onUpload, onChange }) {
  return <div className="admin-asset-field"><span className="admin-field-title">{title}</span>
    <div className="admin-asset-controls"><input value={value || ''} onChange={event => onChange(event.target.value)} placeholder="/uploads/…" /><label className="admin-upload">{uploading ? 'Загружаю…' : 'Загрузить файл'}<input type="file" accept={accept} disabled={uploading} onChange={event => { onUpload(event.target.files?.[0]); event.target.value = ''; }} /></label></div>
    {value && (value.toLowerCase().endsWith('.pdf') ? <a className="admin-file-link" href={value} target="_blank" rel="noreferrer">Открыть PDF ↗</a> : <img className="admin-asset-preview" src={value} alt="Предпросмотр файла" />)}
  </div>;
}
