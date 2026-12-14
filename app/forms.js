'use client';

import { useEffect, useState } from 'react';

export function OpenDocumentFromHash() {
  useEffect(() => {
    const open = () => {
      const id = window.location.hash.slice(1);
      if (!['offer-products', 'offer-services', 'privacy'].includes(id)) return;
      const documentCard = document.getElementById(id);
      if (documentCard) documentCard.open = true;
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, []);
  return null;
}

export function ContactForm({ variant }) {
  const [submitted, setSubmitted] = useState(false);
  if (variant === 'email') return <form className="contact-form email-form" id="request" onSubmit={event => { event.preventDefault(); setSubmitted(true); }}>
    <input name="name" required autoComplete="name" placeholder="Ваше имя" aria-label="Ваше имя" />
    <input name="email" type="email" required autoComplete="email" placeholder="Ваш email" aria-label="Ваш email" />
    <textarea name="message" required placeholder="Сообщение" aria-label="Сообщение" />
    <button className="btn btn-outline" type="submit">Оставить заявку</button>
    {submitted && <p className="form-feedback" role="status">Отправка пока не подключена. Ваше сообщение сохранено в форме.</p>}
  </form>;
  if (variant === 'services') return <form className="contact-form services-form" id="request" onSubmit={event => { event.preventDefault(); setSubmitted(true); event.currentTarget.reset(); }}>
    <input name="name" required autoComplete="name" placeholder="Ваше имя*" aria-label="Ваше имя" />
    <input name="phone" type="tel" required autoComplete="tel" placeholder="Телефон*" aria-label="Телефон" />
    <input name="social" placeholder="Ваш Telegram или VK" aria-label="Ваш Telegram или VK" />
    <textarea name="message" placeholder="Кратко опишите Вашу ситуацию" aria-label="Кратко опишите вашу ситуацию" />
    <button className="btn" type="submit">Оставить заявку</button>
    <small>* - Поля, обязательные для заполнения</small>
    <p className="services-privacy">Нажимая на кнопку Вы принимаете условия <a href="/contacts#privacy">политики конфиденциальности</a></p>
    {submitted && <p className="form-feedback" role="status">Спасибо! Форма готова к подключению канала отправки.</p>}
  </form>;
  return <form className="contact-form" id="request" onSubmit={event => { event.preventDefault(); setSubmitted(true); event.currentTarget.reset(); }}>
    <label>Ваше имя*<input name="name" required autoComplete="name" placeholder="Как к вам обращаться" /></label>
    <label>Телефон*<input name="phone" type="tel" required autoComplete="tel" placeholder="+7 ___ ___-__-__" /></label>
    <label>Ваш Telegram или VK<input name="social" placeholder="Ссылка или имя пользователя" /></label>
    <label>Кратко опишите вашу ситуацию<textarea name="message" placeholder="Чем я могу вам помочь?" /></label>
    <button className="btn" type="submit">Оставить заявку</button>
    <small>* — обязательные для заполнения поля. Нажимая на кнопку, вы принимаете условия политики конфиденциальности.</small>
    {submitted && <p className="form-feedback" role="status">Спасибо! Форма готова к подключению канала отправки.</p>}
  </form>;
}

export function VkContactButton() {
  const [message, setMessage] = useState(false);
  return <><button className="btn" type="button" onClick={() => setMessage(true)}>Написать в ВК</button>{message && <p role="status">Ссылка на страницу ВКонтакте пока не добавлена.</p>}</>;
}
