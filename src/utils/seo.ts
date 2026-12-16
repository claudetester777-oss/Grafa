import { LegalDocId } from '../components/LegalPage';
import { PageRoute } from '../components/HomePage';

interface SeoConfig {
  title: string;
  description: string;
  keywords: string;
  path: string;
}

const ROUTE_SEO: Record<Exclude<PageRoute, 'docs'>, SeoConfig> = {
  home: {
    title: 'Графа — Автоматизация документов Word и PDF из Excel',
    description:
      'Программа «Графа» автоматически заполняет договоры, акты, счета Word (.docx) и PDF из таблиц Excel по меткам. 100% локально на ПК без интернета (152-ФЗ).',
    keywords:
      'автоматизация документов, заполнение Word из Excel, генератор договоров из Excel, создание документов по шаблону Word, слияние Excel и Word, Графа',
    path: '/',
  },
  templates: {
    title: 'Шаблоны Word (.docx) для Excel — примеры и настройка | Графа',
    description:
      '8 базовых примеров шаблонов Word для Excel (договоры, акты, счета с НДС 22%, УПД, кадры, 152-ФЗ) и бесплатная помощь в настройке до 5 ваших рабочих бланков при покупке.',
    keywords:
      'шаблоны договоров Word, шаблоны Word для Excel, настройка шаблонов Word, бланк договора поставки, счёт с НДС 22, согласие 152-ФЗ, метки Word из Excel',
    path: '/templates',
  },
  pricing: {
    title: 'Тариф Графа — пилотный запуск 9 999 ₽ вместо 40 000 ₽',
    description:
      'Пилотный запуск программы «Графа» до 31.12.2026 за 9 999 ₽ (−75%): бессрочная электронная лицензия для Windows, помощь в настройке до 5 ваших шаблонов Word, DOCX/PDF, договор и УПД по ЭДО.',
    keywords:
      'купить программу Графа, пилотный запуск Графа 9999, цена автоматизации документов Word Excel, бессрочная лицензия ПО Windows',
    path: '/pricing',
  },
  demo: {
    title: 'Онлайн-тренажёр Графа — заполнение Word и PDF из Excel',
    description:
      'Попробуйте программу «Графа» прямо в браузере: измените таблицу Excel, настройте стили меток {ФИО} и {Сумма} и скачайте готовые Word (.docx), PDF или ZIP.',
    keywords:
      'тест заполнения Word из Excel онлайн, скачать готовый договор DOCX PDF из Excel, обучение программе Графа, настройка меток Word',
    path: '/demo',
  },
};

const DOC_SEO: Record<LegalDocId, SeoConfig> = {
  status: {
    title: 'Статус сайта (Демо-прототип) и заказ | Графа',
    description:
      'Информация о демонстрационном статусе сайта «Графа» (ст. 437 ГК РФ), отсутствии серверного хранения ПДн на зарубежных серверах и контактах разработчика.',
    keywords: 'Графа статус сайта, демонстрационный прототип, заказать внедрение Графа',
    path: '/docs',
  },
  privacy: {
    title: 'Политика обработки персональных данных (152-ФЗ) | Графа',
    description:
      'Политика конфиденциальности и локализации персональных данных проекта «Графа» в соответствии с ФЗ № 152-ФЗ (ред. 2025–2026 гг.).',
    keywords: 'политика обработки персональных данных 152-ФЗ, Графа конфиденциальность',
    path: '/privacy',
  },
  consent: {
    title: 'Согласие на обработку ПДн (ст. 9 ФЗ № 152-ФЗ) | Графа',
    description:
      'Отдельная форма согласия на обработку персональных данных по ст. 9 Федерального закона № 152-ФЗ для обращений по проекту «Графа».',
    keywords: 'согласие на обработку персональных данных 152-ФЗ, форма согласия Графа',
    path: '/consent',
  },
  license: {
    title: 'Лицензионные условия и электронная поставка ПО | Графа',
    description:
      'Условия предоставления простой бессрочной электронной лицензии на программу «Графа» для Windows, ЭДО и УПД.',
    keywords: 'лицензионный договор Графа, условия поставки ПО, бессрочная лицензия',
    path: '/license',
  },
  cookies: {
    title: 'Политика cookie и локального хранилища | Графа',
    description:
      'Сведения о минимальных технических данных браузера на демонстрационном сайте программы «Графа» без рекламных трекеров.',
    keywords: 'политика cookie Графа, технические данные сайта',
    path: '/cookies',
  },
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function getRoutePath(page: PageRoute, legalDoc: LegalDocId = 'status'): string {
  if (page === 'docs') {
    return DOC_SEO[legalDoc].path;
  }
  return ROUTE_SEO[page].path;
}

export function applyPageSeo(page: PageRoute, legalDoc: LegalDocId = 'status'): void {
  const cfg = page === 'docs' ? DOC_SEO[legalDoc] : ROUTE_SEO[page];
  const origin = window.location.origin;
  const canonicalUrl = `${origin}${cfg.path}`;

  document.title = cfg.title;
  upsertMeta('name', 'description', cfg.description);
  upsertMeta('name', 'keywords', cfg.keywords);
  upsertMeta('property', 'og:title', cfg.title);
  upsertMeta('property', 'og:description', cfg.description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', `${origin}/og-grafa.jpg`);
  upsertMeta('name', 'twitter:title', cfg.title);
  upsertMeta('name', 'twitter:description', cfg.description);
  upsertMeta('name', 'twitter:image', `${origin}/og-grafa.jpg`);
  upsertCanonical(canonicalUrl);
}
