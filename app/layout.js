import './globals.css';
import { SiteHeader, SiteFooter } from './site-chrome';

export const metadata = {
  title: { default: 'Ян Кимаковский — здоровье, эмоции, развитие', template: '%s — Ян Кимаковский' },
  description: 'Материалы о биохакинге, здоровье и психологии, консультации и авторские продукты Яна Кимаковского.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://example.ru'),
};

export default function RootLayout({ children }) {
  return <html lang="ru"><body><SiteHeader />{children}<SiteFooter /></body></html>;
}
