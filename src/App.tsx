import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, FileText, Mail, Menu, Phone, X } from 'lucide-react';
import { HomePage, PageRoute } from './components/HomePage';
import { TemplatesPage } from './components/TemplatesPage';
import { PricingPage } from './components/PricingPage';
import { DemoPage } from './components/DemoPage';
import { LeadForm } from './components/LeadFormSection';
import { LegalDocId, LegalPage } from './components/LegalPage';
import { CookieBanner } from './components/CookieBanner';
import { HeaderGrafaLogo } from './components/BrandMarks';
import { LeadRecord, LeadRequestType } from './types/leads';

import { applyPageSeo, getRoutePath } from './utils/seo';

const NAV_TABS: { id: Exclude<PageRoute, 'docs'>; label: string; href: string }[] = [
  { id: 'home', label: 'Возможности', href: '/' },
  { id: 'templates', label: 'Шаблоны', href: '/templates' },
  { id: 'pricing', label: 'Тарифы', href: '/pricing' },
  { id: 'demo', label: 'Обучение', href: '/demo' },
];

function parseInitialRoute(): { page: PageRoute; legalDoc: LegalDocId } {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  const hash = window.location.hash.replace('#', '').toLowerCase();
  const token = path && path !== '' ? path.replace(/^\//, '') : hash;

  if (token === 'templates' || token === 'pricing' || token === 'demo') {
    return { page: token, legalDoc: 'status' };
  }
  if (token === 'docs' || token === 'status') return { page: 'docs', legalDoc: 'status' };
  if (token === 'privacy') return { page: 'docs', legalDoc: 'privacy' };
  if (token === 'consent') return { page: 'docs', legalDoc: 'consent' };
  if (token === 'license') return { page: 'docs', legalDoc: 'license' };
  if (token === 'cookies') return { page: 'docs', legalDoc: 'cookies' };
  return { page: 'home', legalDoc: 'status' };
}


export default function App() {
  const initial = parseInitialRoute();
  const [activePage, setActivePage] = useState<PageRoute>(initial.page);
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocId>(initial.legalDoc);
  const [demoTemplate, setDemoTemplate] = useState<'contract' | 'act' | 'consent'>('contract');

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [modalRequestType, setModalRequestType] = useState<LeadRequestType>('demo');
  const [modalComment, setModalComment] = useState('');
  const [emailNoticeOpen, setEmailNoticeOpen] = useState(false);
  const emailNoticeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onRouteChange = () => {
      const parsed = parseInitialRoute();
      setActivePage(parsed.page);
      setActiveLegalDoc(parsed.legalDoc);
    };
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  useEffect(() => {
    applyPageSeo(activePage, activeLegalDoc);
  }, [activePage, activeLegalDoc]);

  // Пасхалка: перехватываем нажатие на любую ссылку почты info@grafa-doc.ru на сайте
  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const mailLink = target?.closest('a[href^="mailto:info@grafa-doc.ru"]');
      if (!mailLink) return;
      e.preventDefault();
      setEmailNoticeOpen(true);
      if (emailNoticeTimerRef.current !== null) {
        window.clearTimeout(emailNoticeTimerRef.current);
      }
      emailNoticeTimerRef.current = window.setTimeout(() => {
        setEmailNoticeOpen(false);
      }, 9000);
    };

    document.addEventListener('click', onDocumentClick);
    return () => {
      document.removeEventListener('click', onDocumentClick);
      if (emailNoticeTimerRef.current !== null) {
        window.clearTimeout(emailNoticeTimerRef.current);
      }
    };
  }, []);

  const navigateTo = (page: PageRoute, legalDoc?: LegalDocId) => {
    const nextLegalDoc = legalDoc || activeLegalDoc;
    setMobileMenuOpen(false);
    setLeadModalOpen(false);
    setActivePage(page);
    if (legalDoc) {
      setActiveLegalDoc(legalDoc);
    }
    const nextPath = getRoutePath(page, nextLegalDoc);
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState(null, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLegal = (doc: LegalDocId) => {
    navigateTo('docs', doc);
  };

  const openLeadModal = (type: LeadRequestType, note: string) => {
    setModalRequestType(type);
    setModalComment(note);
    setLeadModalOpen(true);
  };

  const handleUseTemplate = (templateKey: 'contract' | 'act' | 'consent') => {
    setDemoTemplate(templateKey);
    navigateTo('demo');
  };

  const handleAddLead = (_record: LeadRecord) => {
    // Демонстрационная версия сайта: данные формы не сохраняются на сервере и в localStorage
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      {/* Строгая матовая шапка без стекла, бликов и градиентов */}
      <header
        className={`sticky top-0 z-30 bg-[#06111B] transition-colors duration-150 ${
          scrolled || activePage !== 'home' ? 'border-b border-[#142638]' : ''
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-[72px] md:h-[82px] flex md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-between gap-6">
          {/* Левая зона: фирменный логотип ГРАФА */}
          <div className="flex items-center justify-start min-w-0">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('home');
              }}
              className="group inline-flex items-center whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
              aria-label="Графа — на главную"
            >
              <HeaderGrafaLogo />
            </a>
          </div>

          {/* Центр: чистая типографическая навигация без рамок и капсул */}
          <nav
            aria-label="Основная навигация"
            className="hidden md:flex items-center justify-center gap-9 h-full text-[15px]"
          >
            {NAV_TABS.map((tab) => {
              const isActive = activePage === tab.id;
              return (
                <a
                  key={tab.id}
                  href={tab.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(tab.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative h-full inline-flex items-center transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-[#9FB2C8] hover:text-white font-normal'
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#0F996A]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Правая зона: телефон на широких экранах + ровная матовая кнопка */}
          <div className="flex items-center justify-end gap-5 shrink-0">
            <a
              href="tel:+79805470406"
              className="hidden xl:inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#9FB2C8] hover:text-white transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#0F996A]" />
              +7 (980) 547-04-06
            </a>

            <button
              type="button"
              onClick={() =>
                openLeadModal(
                  'demo',
                  'Хочу посмотреть демонстрацию «Графы» и узнать условия пилотного запуска за 9 999 ₽ до 31.12.2026.'
                )
              }
              className="btn-grafa-green inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-[8px] text-[13.5px] sm:text-[14.5px] font-medium whitespace-nowrap shrink-0"
            >
              <span className="sm:hidden">Попробовать</span>
              <span className="hidden sm:inline">Попробовать бесплатно</span>
              <ArrowRight className="hidden sm:inline w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
              className="md:hidden p-2 rounded-[8px] text-white/85 hover:bg-[#102234] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Мобильное меню */}
        {mobileMenuOpen && (
          <nav
            aria-label="Мобильная навигация"
            className="md:hidden bg-[#0A1828] border-t border-[#142638] px-4 py-3 space-y-1"
          >
            {NAV_TABS.map((tab) => {
              const isActive = activePage === tab.id;
              return (
                <a
                  key={tab.id}
                  href={tab.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(tab.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full text-left px-3.5 py-2.5 rounded-[8px] text-[15px] transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-[#0F996A]/15 text-[#34D399] font-medium'
                      : 'text-[#CBD5E1] hover:bg-[#102234] font-normal'
                  }`}
                >
                  <span>{tab.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#0F996A]" />}
                </a>
              );
            })}
            <div className="pt-2 mt-1 border-t border-[#142638] flex items-center justify-between gap-2">
              <a
                href="tel:+79805470406"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-[13.5px] text-[#9FB2C8] tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#0F996A]" />
                +7 (980) 547-04-06
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* Контент страниц */}
      <main className="flex-1 bg-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage === 'docs' ? `docs-${activeLegalDoc}` : activePage}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            {activePage === 'home' && (
              <HomePage
                onNavigate={(page) => navigateTo(page)}
                onOpenDemoModal={() =>
                  openLeadModal(
                    'demo',
                    'Хочу посмотреть 15-минутный показ программы «Графа» на наших документах.'
                  )
                }
                onClaimPromo={() =>
                  openLeadModal(
                    'invoice',
                    'Хочу зафиксировать цену пилотного запуска 9 999 ₽ (до 31.12.2026) с настройкой до 5 шаблонов. Прошу направить счёт и договор.'
                  )
                }
                onQuickLead={handleAddLead}
                onOpenLegal={handleOpenLegal}
              />
            )}

            {activePage === 'templates' && (
              <TemplatesPage
                onUseTemplate={handleUseTemplate}
                onRequestCustomTemplate={() =>
                  openLeadModal(
                    'consultation',
                    'Хочу проверить работу «Графы» на собственном шаблоне Word (.docx).'
                  )
                }
                onOrderTemplateOffer={openLeadModal}
              />
            )}

            {activePage === 'pricing' && <PricingPage onSelectPlan={openLeadModal} />}

            {activePage === 'demo' && (
              <DemoPage
                initialTemplate={demoTemplate}
                onRequestDemoWithContext={(note) => openLeadModal('demo', note)}
              />
            )}

            {activePage === 'docs' && (
              <LegalPage
                docId={activeLegalDoc}
                onBack={() => navigateTo('home')}
                onSelectDoc={handleOpenLegal}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Компактный светлый подвал — естественно завершает светлую страницу без резкого скачка */}
      <footer className="bg-[#F8FAFC] border-t border-[#E5ECF3] py-5 text-[#475569]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#64748B]">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="inline-flex items-center shrink-0 hover:opacity-85 transition-opacity"
              aria-label="Графа — на главную"
            >
              <HeaderGrafaLogo compact darkText />
            </button>
            <span>
              © {new Date().getFullYear()} Сальников Д. А. ·{' '}
              <a
                href="tel:+79805470406"
                className="hover:text-[#0F172A] tabular-nums transition-colors"
              >
                +7 (980) 547-04-06
              </a>{' '}
              ·{' '}
              <a href="mailto:info@grafa-doc.ru" className="hover:text-[#0F172A] transition-colors">
                info@grafa-doc.ru
              </a>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <a
              href="/docs"
              onClick={(e) => {
                e.preventDefault();
                handleOpenLegal('status');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-white border border-[#DCE6F0] hover:border-[#0F996A] text-[#0F172A] font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <FileText className="w-3.5 h-3.5 text-[#0F996A]" />
              Документы и статус сайта
            </a>

            <button
              type="button"
              onClick={() => handleOpenLegal('status')}
              className="text-[11.5px] text-[#64748B] hover:text-[#0F996A] underline underline-offset-2 whitespace-nowrap transition-colors"
            >
              Демо-прототип · Не оферта (ст. 437 ГК РФ)
            </button>
          </div>
        </div>
      </footer>

      {/* Модальное окно заявки — просторная белая карточка без прокрутки на ПК */}
      {leadModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#07131E]/70"
          role="dialog"
          aria-modal="true"
          aria-label="Оставить заявку на программу Графа"
        >
          <div className="bg-white border border-[#E5ECF3] shadow-2xl rounded-[18px] w-full max-w-3xl max-h-[94vh] overflow-y-auto p-6 sm:p-9 space-y-6">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5ECF3]">
              <div>
                <p className="text-xs sm:text-[13px] font-semibold text-[#0F996A]">
                  Пилотный запуск до 31.12.2026 · 9 999 ₽ вместо 40 000 ₽ (−75%)
                </p>
                <h2 className="text-2xl font-bold text-[#0F172A] mt-1">
                  Оставить заявку в «Графу»
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setLeadModalOpen(false)}
                aria-label="Закрыть окно заявки"
                className="p-2 rounded-[8px] text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <LeadForm
              initialType={modalRequestType}
              initialComment={modalComment}
              sourceLabel="Модальное окно заявки"
              onSubmitLead={handleAddLead}
              onOpenLegal={handleOpenLegal}
            />

            <p className="text-xs text-[#64748B] pt-3 border-t border-[#E5ECF3]">
              Ответим по телефону{' '}
              <a
                href="tel:+79805470406"
                className="text-[#0F172A] font-medium hover:text-[#0F996A] tabular-nums"
              >
                +7 (980) 547-04-06
              </a>{' '}
              или на почту{' '}
              <a
                href="mailto:info@grafa-doc.ru"
                className="text-[#0F996A] underline hover:text-[#0C835A]"
              >
                info@grafa-doc.ru
              </a>{' '}
              в рабочее время (пн–пт, 09:00–19:00 МСК).
            </p>
          </div>
        </div>
      )}

      {/* Пасхалка при нажатии на почту info@grafa-doc.ru */}
      <AnimatePresence>
        {emailNoticeOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-4 left-4 sm:left-auto sm:right-6 z-50 sm:w-[400px] bg-[#06111B] border border-[#1E3349] rounded-[14px] p-5 shadow-[0_24px_60px_-10px_rgba(0,0,0,0.65)] text-white"
          >
            <div className="flex items-start gap-3.5">
              <span className="w-9 h-9 rounded-[9px] bg-[#0F996A]/20 border border-[#0F996A]/45 text-[#34D399] flex items-center justify-center shrink-0 mt-0.5">
                <Mail className="w-4 h-4" />
              </span>
              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-bold text-white leading-snug">
                    Домен grafa-doc.ru ещё не выкуплен
                  </p>
                  <button
                    type="button"
                    onClick={() => setEmailNoticeOpen(false)}
                    aria-label="Закрыть уведомление"
                    className="p-1 -mr-1 -mt-1 rounded-[6px] text-[#9FB2C8] hover:text-white hover:bg-[#132538] transition-colors shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-[#C4D2E0] leading-relaxed">
                  Владелец ещё не успел приобрести данный домен и подключить почтовый ящик. Для
                  быстрой связи по программе «Графа» обратитесь напрямую по номеру телефона:
                </p>
                <a
                  href="tel:+79805470406"
                  className="btn-grafa-green inline-flex items-center gap-2 px-3.5 py-2 rounded-[8px] text-xs font-semibold tabular-nums whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5" />
                  +7 (980) 547-04-06
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Уведомление о cookie */}
      <CookieBanner onOpenLegal={handleOpenLegal} />
    </div>
  );
}
