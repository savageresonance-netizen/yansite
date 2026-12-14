'use client';

import { useState } from 'react';

export function PurchaseButton({ label }) {
  const [message, setMessage] = useState('');
  return <><button className="btn" type="button" onClick={() => setMessage('Оформление заказа станет доступно после подключения платёжной системы.')}>{label}</button>{message && <div className="toast" role="status" onClick={() => setMessage('')}>{message}</div>}</>;
}

export function PreviewButton() {
  const [message, setMessage] = useState('');
  return <><button className="btn btn-outline" type="button" onClick={() => setMessage('Предпросмотр появится после загрузки PDF-файла материала.')}>Читать первые 5 страниц</button>{message && <div className="toast" role="status" onClick={() => setMessage('')}>{message}</div>}</>;
}


export function ProductCoverTitle({ title }) {
  return <span className="product-cover-title">{title}</span>;
}
