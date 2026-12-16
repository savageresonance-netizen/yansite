'use client';

import { useState } from 'react';

export function PurchaseButton({ label }) {
  const [message, setMessage] = useState('');
  return <><button className="btn" type="button" onClick={() => setMessage('Оформление заказа станет доступно после подключения платёжной системы.')}>{label}</button>{message && <div className="toast" role="status" onClick={() => setMessage('')}>{message}</div>}</>;
}

export function PreviewButton({ href }) {
  if (!href) return null;
  return <a className="btn btn-outline" href={href} target="_blank" rel="noreferrer">Читать первые 5 страниц</a>;
}


export function ProductCoverTitle({ title }) {
  return <span className="product-cover-title">{title}</span>;
}
