import Image from 'next/image';
import { ContactForm, OpenDocumentFromHash, VkContactButton } from '../forms';

export const metadata = { title: 'Контакты и правовая информация' };

const documents = [
  ['offer-products', 'Договор публичной оферты (Продажа инфопродуктов)', 'Регламентирует порядок покупки и мгновенной доставки электронных гайдов, книг и курсов.', 'Публичная оферта определяет условия приобретения цифровых материалов на сайте. Размещённая информация носит ознакомительный характер. Условия оплаты, доставки и использования конкретного материала указываются при оформлении заказа.'],
  ['offer-services', 'Договор публичной оферты (Оказание консультационных услуг)', 'Регламентирует порядок проведения персональных консультаций, диагностики и разбора анализов.', 'Запись на консультацию подтверждает согласие обсудить выбранный формат, сроки и стоимость услуги. Детали индивидуальной работы согласуются до начала оказания услуги.'],
  ['privacy', 'Политика обработки персональных данных и Пользовательское соглашение', 'Условия сбора, хранения и защиты пользовательских данных согласно законодательству.', 'Контактные данные, указанные в форме, используются для ответа на обращение и организации связи по выбранной услуге. Запрос на уточнение или удаление сведений можно направить по контактному каналу.'],
];

function DocumentIcon() { return <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M15 5h25l12 12v42H15zM40 5v13h12M23 34h21M23 40h21"/></svg>; }

export default function ContactsPage() {
  return <main id="top" className="contacts-page"><OpenDocumentFromHash/><section className="page-hero"><div className="wrap"><h1>Контакты и правовая информация</h1><div className="contact-grid">
    <article className="contact-card contact-primary"><div className="contact-icon"><Image className="vk-icon" src="/images/site/vk.svg" alt="VK" width={60} height={60} /></div><div><h3>Основной канал для связи</h3><p>По вопросам консультаций, приобретения книг и индивидуального сопровождения пишите в личные сообщения во ВКонтакте</p></div><VkContactButton/></article>
    <article className="contact-card contact-email"><div className="contact-icon"><svg viewBox="0 0 64 64" aria-hidden="true"><path fill="currentColor" d="M7 13h50a4 4 0 0 1 4 4v30a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V17a4 4 0 0 1 4-4zm0 5 25 18 25-18v-1L32 33 7 17z"/></svg></div><h3>Запасной канал (Email)</h3><ContactForm variant="email"/></article>
  </div></div></section><section className="section contacts-legal" id="legal"><div className="wrap"><article className="contact-details"><img src="/images/site/contacts-portrait.jpg" alt="Ян Кимаковский"/><div className="contact-details-copy"><h2>Официальные реквизиты</h2><dl><dt>Статус:</dt><dd>Самозанятый плательщик НПД</dd><dt>ФИО:</dt><dd>Кимаковский Ян Викторович</dd><dt>ИНН:</dt><dd>XXXXXXXXXXXX</dd><dt>Электронная почта:</dt><dd>info@kimakovsky.ru</dd></dl></div></article><div className="document-list">{documents.map(([id,title,description,body])=><details className="document-card" id={id} key={id}><summary><span className="document-icon"><DocumentIcon/></span><span className="document-copy"><strong>{title}</strong><span>{description}</span></span><span className="document-button">Открыть документ ↗</span></summary><div className="document-body"><p>{body}</p><p>Полный текст документа пока не загружен.</p></div></details>)}</div></div></section></main>;
}
