import React, { useState } from 'react';
import {
  AlignLeft,
  ArrowRight,
  Braces,
  ChevronDown,
  ClipboardCopy,
  FileCheck2,
  FileSpreadsheet,
  Mail,
  Phone,
  Play,
  Save,
  Search,
  Table2,
  Type,
} from 'lucide-react';
import { GrafaMascot } from './BrandMarks';
import { LeadForm } from './LeadFormSection';
import { GrafaVideoDemoModal } from './GrafaVideoDemoModal';
import { LeadRecord } from '../types/leads';
import { LegalDocId } from './LegalPage';

export type PageRoute = 'home' | 'templates' | 'pricing' | 'demo' | 'docs';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenDemoModal: () => void;
  onClaimPromo: () => void;
  onQuickLead: (lead: LeadRecord) => void;
  onOpenLegal: (doc: LegalDocId) => void;
}

const PREVIEW_CLIENTS = [
  {
    id: 1,
    short: 'Иванов А. А.',
    full: 'Иванов Алексей Андреевич',
    company: 'ООО «Северная Логистика»',
    sum: '15 000,00',
    sumRub: '15 000 ₽',
    date: '14.12.2026',
    number: '142/26',
  },
  {
    id: 2,
    short: 'Петрова Е. В.',
    full: 'Петрова Елена Викторовна',
    company: 'ИП Петрова Е. В.',
    sum: '8 000,00',
    sumRub: '8 000 ₽',
    date: '15.12.2026',
    number: '143/26',
  },
  {
    id: 3,
    short: 'Смирнов Д. С.',
    full: 'Смирнов Дмитрий Сергеевич',
    company: 'ООО «СтройПроект»',
    sum: '5 000,00',
    sumRub: '5 000 ₽',
    date: '16.12.2026',
    number: '144/26',
  },
  {
    id: 4,
    short: 'Орлова М. П.',
    full: 'Орлова Мария Павловна',
    company: 'АО «ТехноПром»',
    sum: '2 500,00',
    sumRub: '2 500 ₽',
    date: '17.12.2026',
    number: '145/26',
  },
  {
    id: 5,
    short: 'Волков С. Н.',
    full: 'Волков Сергей Николаевич',
    company: 'ООО «Вектор»',
    sum: '3 500,00',
    sumRub: '3 500 ₽',
    date: '18.12.2026',
    number: '146/26',
  },
  {
    id: 6,
    short: 'Козлова Т. И.',
    full: 'Козлова Татьяна Игоревна',
    company: 'ООО «Альфа-Сервис»',
    sum: '1 500,00',
    sumRub: '1 500 ₽',
    date: '19.12.2026',
    number: '147/26',
  },
  {
    id: 7,
    short: 'Морозов К. В.',
    full: 'Морозов Кирилл Викторович',
    company: 'ИП Морозов К. В.',
    sum: '2 500,00',
    sumRub: '2 500 ₽',
    date: '20.12.2026',
    number: '148/26',
  },
  {
    id: 8,
    short: 'Новикова О. А.',
    full: 'Новикова Ольга Андреевна',
    company: 'ООО «Дельта»',
    sum: '1 500,00',
    sumRub: '1 500 ₽',
    date: '21.12.2026',
    number: '149/26',
  },
];

/**
 * Реалистичное окно программы «ГРАФА» 1 в 1 с макетом Варианта 2:
 * тёмная рамка десктоп-окна, лента инструментов в стиле Office, строка формул,
 * слева — настоящая белая сетка Excel с кликабельными строками,
 * справа — высокий белый лист договора Word с зелёной подстановкой,
 * и поверх правого верхнего края — белая плашка «Экспорт в DOCX / PDF».
 */
function DesktopAppShowcase({ onOpenVideo }: { onOpenVideo: () => void }) {
  const [activeId, setActiveId] = useState<number>(1);
  const current = PREVIEW_CLIENTS.find((c) => c.id === activeId) || PREVIEW_CLIENTS[0];

  return (
    <div className="relative group/video">
      {/* Белая плашка «Экспорт в DOCX / PDF» поверх правого края листа Word */}
      <div className="hidden sm:flex items-center gap-2.5 absolute top-[70px] -right-3 lg:-right-4 z-20 bg-white text-[#0F172A] px-4 py-2.5 rounded-[10px] shadow-[0_14px_34px_-6px_rgba(0,0,0,0.48)] border border-[#E5ECF3]">
        <span className="w-6 h-6 rounded-[5px] bg-[#0F996A] text-white flex items-center justify-center shrink-0">
          <FileCheck2 className="w-3.5 h-3.5" />
        </span>
        <span className="text-[13.5px] font-semibold tracking-[-0.01em] whitespace-nowrap">
          Экспорт в DOCX / PDF
        </span>
      </div>

      {/* Ненавязчивая полупрозрачная кнопка Play в центре превью — не перекрывает интерфейс */}
      <button
        type="button"
        onClick={onOpenVideo}
        aria-label="Смотреть видео-демонстрацию работы программы Графа (26 секунд)"
        className="absolute inset-0 z-10 flex items-center justify-center rounded-[15px] bg-transparent hover:bg-[#06111B]/18 transition-colors cursor-pointer"
      >
        <span className="w-16 h-16 rounded-full bg-[#06111B]/55 group-hover/video:bg-[#0F996A] border border-white/45 group-hover/video:border-white/80 text-white flex items-center justify-center shadow-[0_12px_32px_rgba(0,0,0,0.45)] group-hover/video:scale-105 transition-all">
          <Play className="w-6 h-6 fill-white ml-0.5" />
        </span>
      </button>

      {/* Внешний тёмно-металлический корпус окна десктоп-программы */}
      <div className="rounded-[15px] bg-[#1A242F] p-[6px] border border-white/15 shadow-[0_34px_80px_-14px_rgba(0,0,0,0.85)]">
        <div className="rounded-[10px] overflow-hidden bg-[#131C26] border border-white/10">
          {/* 1. Заголовок окна с поиском и кнопками Windows */}
          <div className="px-3.5 py-2 bg-[#111923] border-b border-white/[0.07] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 shrink-0">
              <span className="w-4 h-4 rounded-[3px] bg-[#0F996A] text-white flex items-center justify-center">
                <FileSpreadsheet className="w-2.5 h-2.5" />
              </span>
              <span className="text-[11px] font-semibold tracking-[0.04em] text-white/90">
                ГРАФА
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-1.5 bg-white/[0.06] border border-white/10 rounded-[5px] px-2.5 py-0.5 text-[10px] text-white/45 w-40">
              <Search className="w-2.5 h-2.5 shrink-0" />
              <span>Поиск</span>
            </div>

            <div className="flex items-center gap-2.5 text-white/45 text-[11px] select-none shrink-0">
              <span>—</span>
              <span>□</span>
              <span>×</span>
            </div>
          </div>

          {/* 2. Верхнее меню в стиле Office */}
          <div className="px-3.5 py-1 bg-[#16202C] border-b border-white/[0.06] flex items-center gap-3.5 text-[9.5px] text-white/55 overflow-hidden">
            <span>Файл</span>
            <span className="text-white font-medium border-b border-[#0F996A] pb-0.5">Главная</span>
            <span>Вставка</span>
            <span>Макет</span>
            <span>Шаблоны</span>
            <span className="hidden sm:inline">Данные</span>
            <span className="hidden sm:inline">Вид</span>
            <span className="hidden sm:inline">Справка</span>
          </div>

          {/* 3. Рабочая область: слева панель инструментов + белая сетка Excel, справа высокий белый лист Word */}
          <div className="grid grid-cols-1 sm:grid-cols-12">
            {/* Левая половина (Excel + компактная лента инструментов) */}
            <div className="sm:col-span-6 border-b sm:border-b-0 sm:border-r border-white/10 flex flex-col bg-[#151E29]">
              {/* Лента инструментов (Ribbon) */}
              <div className="px-2.5 py-2 bg-[#1A2431] border-b border-white/[0.08] flex items-center justify-between gap-1 text-[8.5px] text-white/60">
                {[
                  { icon: ClipboardCopy, label: 'Буфер' },
                  { icon: Type, label: 'Шрифт' },
                  { icon: AlignLeft, label: 'Текст' },
                  { icon: Braces, label: 'Метки' },
                  { icon: Table2, label: 'Сетка' },
                  { icon: Save, label: 'Стили' },
                ].map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <div
                      key={tool.label}
                      className="flex flex-col items-center gap-0.5 px-1.5 py-1 rounded hover:bg-white/[0.06] transition-colors select-none"
                    >
                      <Icon className="w-3.5 h-3.5 text-white/75" strokeWidth={1.7} />
                      <span>{tool.label}</span>
                    </div>
                  );
                })}
              </div>

              {/* Строка формул (A1 | fx) */}
              <div className="px-2.5 py-1 bg-[#131C26] border-b border-white/[0.08] flex items-center gap-2 text-[9.5px] font-mono text-white/60">
                <span className="px-1.5 py-0.5 bg-[#1B2635] border border-white/10 rounded-[3px] text-white/80">
                  A{current.id + 1}
                </span>
                <span className="italic text-white/40 font-serif">fx</span>
                <span className="truncate text-white/75">{current.full}</span>
              </div>

              {/* Заголовки столбцов Excel (A | B) */}
              <div className="grid grid-cols-[26px_1fr_88px] bg-[#222D3B] text-[10px] font-medium text-white/65 border-b border-[#CBD5E1]/30 select-none">
                <div className="border-r border-white/10 py-0.5 text-center" />
                <div className="border-r border-white/10 py-0.5 text-center">A</div>
                <div className="py-0.5 text-center">B</div>
              </div>

              {/* Белая таблица Excel с кликабельными строками */}
              <div className="bg-white text-[#111827] flex-1 text-[11.5px] sm:text-[12px] tabular-nums">
                {/* Строка 1 — Шапка столбцов */}
                <div className="grid grid-cols-[26px_1fr_88px] border-b border-[#D5DDE6] bg-[#F1F5F9] font-semibold text-[#334155]">
                  <div className="bg-[#1D2734] text-white/55 text-[10px] py-1.5 text-center border-r border-white/10">
                    1
                  </div>
                  <div className="px-2.5 py-1.5 border-r border-[#D5DDE6]">Клиент</div>
                  <div className="px-2.5 py-1.5 text-right">Сумма</div>
                </div>

                {/* Строки 2..9 — Клиенты (кликабельные!) */}
                {PREVIEW_CLIENTS.map((row, idx) => {
                  const isSelected = row.id === current.id;
                  return (
                    <button
                      key={row.id}
                      type="button"
                      onClick={() => setActiveId(row.id)}
                      className={`w-full grid grid-cols-[26px_1fr_88px] text-left border-b border-[#E2E8F0] transition-colors ${
                        isSelected
                          ? 'bg-[#ECFDF5] font-semibold text-[#065F46]'
                          : 'bg-white hover:bg-[#F8FAFC] text-[#1E293B]'
                      }`}
                    >
                      <div
                        className={`text-[10px] py-1.5 text-center border-r border-white/10 ${
                          isSelected
                            ? 'bg-[#0F996A] text-white font-semibold'
                            : 'bg-[#1D2734] text-white/55'
                        }`}
                      >
                        {idx + 2}
                      </div>
                      <div
                        className={`px-2.5 py-1.5 border-r border-[#E2E8F0] truncate ${
                          isSelected ? 'ring-1 ring-inset ring-[#0F996A]' : ''
                        }`}
                      >
                        {row.short}
                      </div>
                      <div className="px-2.5 py-1.5 text-right font-mono text-[11px]">
                        {row.sum}
                      </div>
                    </button>
                  );
                })}

                {/* Строка 10 — Итого */}
                <div className="grid grid-cols-[26px_1fr_88px] border-b border-[#CBD5E1] bg-[#F8FAFC] font-bold text-[#0F172A]">
                  <div className="bg-[#1D2734] text-white/55 text-[10px] py-1.5 text-center border-r border-white/10">
                    10
                  </div>
                  <div className="px-2.5 py-1.5 border-r border-[#D5DDE6]">Итого</div>
                  <div className="px-2.5 py-1.5 text-right font-mono text-[11px]">39 500,00</div>
                </div>

                {/* Пустые строки сетки 11..12 для аутентичности Excel */}
                {[11, 12].map((num) => (
                  <div
                    key={num}
                    className="grid grid-cols-[26px_1fr_88px] border-b border-[#EEF2F6] bg-white"
                  >
                    <div className="bg-[#1D2734] text-white/45 text-[10px] py-1.5 text-center border-r border-white/10">
                      {num}
                    </div>
                    <div className="border-r border-[#EEF2F6]" />
                    <div />
                  </div>
                ))}
              </div>

              {/* Нижняя вкладка листа Excel */}
              <div className="px-2 py-1 bg-[#16202C] border-t border-white/10 flex items-center justify-between text-[9px] text-white/55">
                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-t-[3px] bg-white text-[#0F996A] font-semibold">
                    Лист1
                  </span>
                  <span className="px-1.5 text-white/40">+</span>
                </div>
                <div className="w-16 h-1.5 rounded-full bg-white/15 overflow-hidden">
                  <div className="w-10 h-full bg-white/35 rounded-full" />
                </div>
              </div>
            </div>

            {/* Правая половина: Высокий чистый белый лист A4 договора Word */}
            <div className="sm:col-span-6 bg-[#1C2633] p-3 sm:p-4 flex flex-col">
              <div className="bg-white rounded-[3px] shadow-[0_6px_20px_rgba(0,0,0,0.35)] p-4 sm:p-5 text-[#111827] flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2.5">
                  {/* Шапка договора */}
                  <div className="text-center pt-1 pb-1.5">
                    <p className="text-[12.5px] font-extrabold tracking-[0.06em] uppercase text-[#0F172A]">
                      ДОГОВОР № {current.number}
                    </p>
                    <p className="text-[10.5px] font-semibold text-[#334155] mt-0.5">
                      на оказание профессиональных услуг
                    </p>
                  </div>

                  {/* Дата и город */}
                  <div className="flex items-center justify-between text-[10px] text-[#475569] pb-1.5 border-b border-[#E5E7EB]">
                    <span>
                      г.{' '}
                      <span className="px-1.5 py-[0.5px] rounded-[2px] bg-[#D1FAE5] text-[#065F46] font-medium">
                        Москва
                      </span>
                    </span>
                    <span className="tabular-nums">
                      от{' '}
                      <span className="px-1.5 py-[0.5px] rounded-[2px] bg-[#D1FAE5] text-[#065F46] font-medium">
                        {current.date}
                      </span>
                    </span>
                  </div>

                  {/* Преамбула */}
                  <p className="text-[10.5px] leading-[1.5] text-[#334155]">
                    <span className="px-1.5 py-[0.5px] rounded-[2px] bg-[#D1FAE5] text-[#065F46] font-semibold">
                      {current.company}
                    </span>
                    , в лице представителя{' '}
                    <span className="px-1.5 py-[0.5px] rounded-[2px] bg-[#D1FAE5] text-[#065F46] font-semibold">
                      {current.full}
                    </span>
                    , именуемое в дальнейшем «Заказчик», и ООО «Вектор» («Исполнитель») заключили
                    настоящий договор о нижеследующем:
                  </p>

                  {/* Пункт 1 */}
                  <div className="space-y-1">
                    <p className="text-[10.5px] font-bold text-[#0F172A]">1. Предмет и стоимость</p>
                    <p className="text-[10px] leading-[1.5] text-[#475569]">
                      1.1. Исполнитель обязуется выполнить работы согласно приложению, а Заказчик
                      принять и оплатить услуги на сумму{' '}
                      <span className="px-1.5 py-[0.5px] rounded-[2px] bg-[#D1FAE5] text-[#065F46] font-semibold tabular-nums">
                        {current.sumRub}
                      </span>
                      .
                    </p>
                    <p className="text-[10px] leading-[1.5] text-[#475569]">
                      1.2. Оплата производится по счёту в течение 5 банковских дней с даты подписания
                      акта выполненных работ.
                    </p>
                  </div>

                  {/* Пункт 2 */}
                  <div className="space-y-1">
                    <p className="text-[10.5px] font-bold text-[#0F172A]">2. Конфиденциальность</p>
                    <p className="text-[10px] leading-[1.5] text-[#475569]">
                      2.1. Стороны обеспечивают сохранность персональных данных в строгом
                      соответствии с ФЗ № 152-ФЗ «О персональных данных».
                    </p>
                  </div>
                </div>

                {/* Подписи внизу листа */}
                <div className="pt-2.5 border-t border-[#E5E7EB] flex items-center justify-between text-[10px] text-[#64748B]">
                  <span>Заказчик: ___________</span>
                  <span>Исполнитель: ___________</span>
                </div>
              </div>
            </div>
          </div>

          {/* 4. Нижняя статусная строка окна (Видео-демо 0:24 + масштаб 100%) */}
          <div className="px-3.5 py-1.5 bg-[#101821] border-t border-white/[0.08] flex items-center justify-between text-[10px] text-white/60 select-none">
            <span className="inline-flex items-center gap-1.5 text-[#34D399] font-medium">
              <Play className="w-2.5 h-2.5 fill-current" />
              Нажмите для просмотра демо · 0:26
            </span>
            <div className="flex items-center gap-2 tabular-nums text-white/45">
              <span>−</span>
              <span className="w-12 h-[3px] rounded-full bg-white/20 inline-block relative">
                <span className="w-2 h-2 rounded-full bg-white/75 absolute left-1/2 -top-[2.5px] -translate-x-1/2" />
              </span>
              <span>+</span>
              <span>100%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const HOME_FAQ_ITEMS = [
  {
    q: 'Нужна ли лицензия Microsoft Word или «Графа» работает с МойОфис и Р7-Офис?',
    a: '«Графа» формирует стандартные файлы .docx и .pdf самостоятельно — готовые документы одинаково корректно открываются в Microsoft Word, МойОфис, Р7-Офис и LibreOffice с сохранением всех шрифтов, таблиц и подписей.',
  },
  {
    q: 'Можно ли перенести программу на другой ПК или поставить на несколько рабочих мест?',
    a: 'Да. При замене рабочего компьютера лицензию можно перенести. Если программа нужна сразу на несколько компьютеров в отделе, согласуем удобные условия поставки в рамках одного счёта.',
  },
  {
    q: 'Как проходит оплата от ООО/ИП и передача документов по ЭДО?',
    a: 'Оформляем лицензионный договор, выставляем счёт на безналичную оплату и отправляем закрывающие документы (УПД в формате ФНС 5.03) через ЭДО (Диадок, СБИС) либо в бумажном виде.',
  },
  {
    q: 'Почему пилотная цена 9 999 ₽ вместо 40 000 ₽ и когда можно начать работу?',
    a: 'Мы выводим «Графу» на рынок и открыли пилотный запуск для первых клиентов до 31.12.2026 со скидкой 75% в обмен на честную обратную связь. Электронный установщик и бессрочный ключ выдаём сразу в день оплаты, а также помогаем настроить до 5 ваших шаблонов Word — работать можно в тот же день.',
  },
  {
    q: 'Точно ли данные клиентов никуда не уходят? Как с 152-ФЗ?',
    a: 'Да, «Графа» на 100% автономна: она работает на вашем Windows-компьютере даже при полностью отключённом интернете. Базы Excel, паспортные данные и договоры не покидают ваш ПК.',
  },
  {
    q: 'Что если у нас свои сложные договоры с таблицами, приложениями и реквизитами?',
    a: 'В пилотную лицензию уже входит помощь в настройке до 5 ваших шаблонов .docx под вашу таблицу Excel. Дальше вы сможете добавлять сколько угодно своих бланков самостоятельно — либо поручить нам разметку дополнительных сложных форм.',
  },
];

export function HomePage({
  onNavigate,
  onOpenDemoModal,
  onClaimPromo,
  onQuickLead,
  onOpenLegal,
}: HomePageProps) {
  const [videoOpen, setVideoOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div>
      {/* 1. Тёмно-синий первый экран 1 в 1 с макетом Варианта 2 на полную ширину ПК */}
      <section className="bg-grafa-hero pt-10 pb-28 sm:pt-14 sm:pb-32 md:pt-16 md:pb-36">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Левая колонка: 3-строчный заголовок, 2-строчный подзаголовок, 2 кнопки */}
            <div className="lg:col-span-5 space-y-7">
              <h1 className="text-[38px] sm:text-[50px] lg:text-[56px] xl:text-[62px] font-bold tracking-[-0.025em] text-white leading-[1.07]">
                Сотни договоров Word из Excel за секунды
              </h1>

              <p className="text-[18px] sm:text-[20px] text-[#C4D2E0] leading-[1.5]">
                100% локально на ПК без интернета.
                <br />
                Строго по 152-ФЗ.
              </p>

              <div className="flex flex-col items-stretch sm:items-start gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('demo')}
                  className="btn-grafa-green inline-flex items-center justify-center sm:w-[300px] px-6 py-4 rounded-[8px] font-semibold text-[16px] text-center whitespace-nowrap"
                >
                  Попробовать бесплатно
                </button>

                <button
                  type="button"
                  onClick={onClaimPromo}
                  className="btn-grafa-dark-outline inline-flex items-center justify-center sm:w-[300px] px-5 py-3.5 rounded-[8px] font-normal text-[15px] text-center whitespace-nowrap tabular-nums"
                >
                  Пилот 9 999 ₽ до 31.12.2026
                </button>
              </div>
            </div>

            {/* Правая колонка: Реалистичное превью программы с запуском видео-демо */}
            <div className="lg:col-span-7">
              <DesktopAppShowcase onOpenVideo={() => setVideoOpen(true)} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Парящая белая 3-колоночная карточка на стыке тёмного и белого */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 -mt-20 relative z-20 pb-16">
        <div className="bg-white rounded-[18px] border border-[#E6EDF4] shadow-[0_24px_60px_-16px_rgba(7,19,30,0.14)] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E8EEF4]">
          <button
            type="button"
            onClick={() => onNavigate('demo')}
            className="text-left p-7 sm:p-8 hover:bg-[#FAFBFD] transition-colors first:rounded-t-[18px] md:first:rounded-l-[18px] md:first:rounded-tr-none group"
          >
            <h2 className="text-[18px] font-bold text-[#0F172A] group-hover:text-[#0F996A] transition-colors mb-2.5">
              Скорость за секунды
            </h2>
            <p className="text-[14px] text-[#475569] leading-[1.55]">
              Заполняет сотни договоров, актов и счетов Word из одной таблицы Excel в готовые файлы
              DOCX и PDF.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('templates')}
            className="text-left p-7 sm:p-8 hover:bg-[#FAFBFD] transition-colors group"
          >
            <h2 className="text-[18px] font-bold text-[#0F172A] group-hover:text-[#0F996A] transition-colors mb-2.5">
              Безопасность офлайн 152-ФЗ
            </h2>
            <p className="text-[14px] text-[#475569] leading-[1.55]">
              Программа работает 100% локально на Windows без интернета и облачных серверов — базы
              остаются у вас.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('pricing')}
            className="text-left p-7 sm:p-8 hover:bg-[#FAFBFD] transition-colors last:rounded-b-[18px] md:last:rounded-r-[18px] md:last:rounded-bl-none group"
          >
            <h2 className="text-[18px] font-bold text-[#0F172A] group-hover:text-[#0F996A] transition-colors mb-2.5 tabular-nums">
              Пилотная лицензия за 9 999 ₽
            </h2>
            <p className="text-[14px] text-[#475569] leading-[1.55] tabular-nums">
              Спеццена на старте выхода на рынок до 31.12.2026 вместо 40 000 ₽ (−75%) + помощь с
              настройкой 5 шаблонов.
            </p>
          </button>
        </div>
      </section>

      {/* 3. Чистая светлая секция «Как работает» (никаких тёмных полос в середине страницы) */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-xs font-semibold text-[#0F996A] uppercase tracking-[0.06em]">
              Как работает «Графа»
            </p>
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#0F172A] mt-1">
              От таблицы Excel до готовых файлов за 3 шага
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('templates')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F996A] hover:text-[#0C835A] transition-colors whitespace-nowrap shrink-0"
          >
            Смотреть шаблоны Word
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              step: '01',
              title: 'Загрузите таблицу Excel',
              text: 'Используйте ваши текущие файлы .xlsx со столбцами ФИО, Сумма, Дата и реквизитами без переделки.',
              cta: 'Открыть живой тест',
              onClick: () => onNavigate('demo'),
            },
            {
              step: '02',
              title: 'Подключите шаблон Word',
              text: 'Возьмите бланк из каталога или расставьте метки {ФИО} в собственном фирменном договоре .docx.',
              cta: 'Перейти в шаблоны',
              onClick: () => onNavigate('templates'),
            },
            {
              step: '03',
              title: 'Сохраните DOCX или PDF',
              text: 'Отдельные файлы с автоматическим названием по клиенту, общий документ или сразу пакет PDF.',
              cta: 'Тарифы и поставка',
              onClick: () => onNavigate('pricing'),
            },
          ].map((item) => (
            <button
              key={item.step}
              type="button"
              onClick={item.onClick}
              className="card-light card-light-interactive text-left rounded-[14px] p-6 flex flex-col justify-between gap-5 group"
            >
              <div className="space-y-2.5">
                <span className="inline-block font-mono text-xs font-semibold text-[#0F996A]">
                  ШАГ {item.step}
                </span>
                <h3 className="text-[17px] font-semibold text-[#0F172A]">{item.title}</h3>
                <p className="text-[13.5px] text-[#475569] leading-relaxed">{item.text}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0F172A] group-hover:text-[#0F996A] transition-colors">
                {item.cta}
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 3.5. Тематические сценарии и сравнение с облаком / ручным заполнением */}
      <section
        aria-labelledby="seo-usecases-heading"
        className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 space-y-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#0F996A] uppercase tracking-[0.06em]">
              Где применяется программа
            </p>
            <h2
              id="seo-usecases-heading"
              className="text-2xl sm:text-[28px] font-bold text-[#0F172A] mt-1"
            >
              Автозаполнение документов Word и PDF из Excel для бизнеса РФ
            </h2>
          </div>
          <a
            href="/demo"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('demo');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F996A] hover:text-[#0C835A] transition-colors whitespace-nowrap shrink-0"
          >
            Проверить на интерактивном тренажёре
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              role: 'Юристы и договорной отдел',
              text: 'Массовое формирование договоров поставки, оказания услуг, аренды, допсоглашений и претензий без ручного копирования реквизитов из Excel.',
            },
            {
              role: 'Бухгалтерия: акты, счета, УПД',
              text: 'Генерация счетов на оплату с НДС 22% или без НДС, актов сдачи-приёмки и накладных с точными суммами, ИНН, КПП и датами по реестру.',
            },
            {
              role: 'Отдел кадров (HR) и 152-ФЗ',
              text: 'Оформление трудовых договоров по ТК РФ, справок с места работы и согласий на обработку ПДн без загрузки паспортных данных в облако.',
            },
            {
              role: 'Продажи, клиники, недвижимость',
              text: 'Быстрая подготовка коммерческих предложений, договоров с пациентами (323-ФЗ), сделок купли-продажи и пакетных PDF-версий клиентам.',
            },
          ].map((card) => (
            <div
              key={card.role}
              className="rounded-[14px] border border-[#DCE6F0] bg-[#F8FAFC] p-5 space-y-2"
            >
              <h3 className="text-[15.5px] font-bold text-[#0F172A]">{card.role}</h3>
              <p className="text-[13px] text-[#475569] leading-relaxed">{card.text}</p>
            </div>
          ))}
        </div>

        {/* Структурированная таблица сравнения для людей, Яндекса, Google и ИИ-ответов */}
        <div className="rounded-[16px] border border-[#DCE6F0] bg-white overflow-hidden">
          <div className="px-5 sm:px-6 py-4 bg-[#F8FAFC] border-b border-[#DCE6F0] flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <h3 className="text-[15.5px] sm:text-[16.5px] font-bold text-[#0F172A]">
              Чем «Графа» отличается от ручного слияния Word и облачных конструкторов
            </h3>
            <span className="text-xs text-[#64748B]">Windows 10 / 11 · .xlsx → .docx / .pdf</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[13.5px]">
              <thead>
                <tr className="border-b border-[#E5ECF3] bg-white text-[#64748B] text-xs uppercase tracking-wider">
                  <th className="py-3 px-5 sm:px-6 font-semibold">Параметр</th>
                  <th className="py-3 px-4 font-semibold">Вручную / Word Mail Merge</th>
                  <th className="py-3 px-4 font-semibold">Облачные сервисы</th>
                  <th className="py-3 px-5 sm:px-6 font-bold text-[#0F996A] bg-[#F4FBF8]">
                    Программа «Графа»
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2F6] text-[#334155]">
                {[
                  {
                    label: 'Безопасность и 152-ФЗ',
                    manual: 'Локально, но высокий риск опечаток',
                    cloud: 'Загрузка баз клиентов на чужие серверы',
                    grafa: '100% локально на ПК без интернета',
                  },
                  {
                    label: '100 договоров из Excel',
                    manual: '3–6 часов копирования или один общий файл',
                    cloud: 'Зависит от интернета и лимитов тарифа',
                    grafa: '3–10 секунд, отдельные файлы DOCX и PDF',
                  },
                  {
                    label: 'Стили меток {ФИО}, {Сумма}',
                    manual: 'Часто слетает шрифт, нужен сложный код',
                    cloud: 'Перевёрстка в веб-редакторе',
                    grafa: 'Наследует жирный, курсив, цвет и контур из Word',
                  },
                  {
                    label: 'Совместимость и оплата',
                    manual: 'Требует подписку офисного пакета',
                    cloud: 'Ежемесячная плата за каждого сотрудника',
                    grafa: 'Пилотная лицензия 9 999 ₽ · MS Word, МойОфис, Р7',
                  },
                ].map((row) => (
                  <tr key={row.label}>
                    <td className="py-3 px-5 sm:px-6 font-semibold text-[#0F172A]">{row.label}</td>
                    <td className="py-3 px-4 text-[#64748B]">{row.manual}</td>
                    <td className="py-3 px-4 text-[#64748B]">{row.cloud}</td>
                    <td className="py-3 px-5 sm:px-6 font-semibold text-[#065F46] bg-[#F4FBF8]">
                      {row.grafa}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Частые вопросы перед заявкой */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-xs font-semibold text-[#0F996A] uppercase tracking-[0.06em]">
              Ответы перед покупкой
            </p>
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#0F172A] mt-1">
              Частые вопросы о «Графе»
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('pricing')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F996A] hover:text-[#0C835A] transition-colors whitespace-nowrap shrink-0"
          >
            Системные требования и поставка
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {HOME_FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`rounded-[14px] border bg-white transition-colors ${
                  isOpen ? 'border-[#0F996A]/55' : 'border-[#DCE6F0]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4.5 text-left flex items-start justify-between gap-4 hover:text-[#0F996A] transition-colors"
                >
                  <span className="text-[14.5px] sm:text-[15px] font-semibold text-[#0F172A] leading-snug">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#64748B] shrink-0 mt-1 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0F996A]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 text-[13.5px] text-[#475569] leading-relaxed border-t border-[#EFF4F8] pt-3.5">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Полноценная единая форма заявки на главной странице (как в модальном окне) */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-20">
        <div className="bg-white border border-[#DCE6F0] rounded-[18px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_14px_40px_-18px_rgba(7,19,30,0.08)]">
          {/* Левая колонка: пилотный запуск 9 999 ₽ и прямой контакт разработчика */}
          <div className="lg:col-span-5 bg-[#F7FAFC] border-b lg:border-b-0 lg:border-r border-[#DCE6F0] p-7 sm:p-9 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-[74px] h-[74px] rounded-[14px] bg-white border border-[#E2EAF2] shadow-xs shrink-0">
                  <GrafaMascot size={58} mood="ready" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#0F996A]">Напрямую без посредников</p>
                  <p className="text-base font-bold text-[#0F172A]">
                    Связь лично с разработчиком
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#0F996A] uppercase tracking-[0.06em]">
                  Пилотный запуск до 31.12.2026
                </p>
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="text-[36px] font-extrabold text-[#0F172A] tracking-tight tabular-nums leading-none">
                    9 999 ₽
                  </span>
                  <span className="text-lg text-[#94A3B8] line-through tabular-nums">40 000 ₽</span>
                  <span className="text-xs font-semibold text-[#047857] bg-[#DCFCE7] px-2 py-0.5 rounded-[5px] tabular-nums">
                    −75%
                  </span>
                </div>
                <p className="text-sm text-[#475569] leading-relaxed pt-1">
                  Специальная цена для первых клиентов на старте выхода на рынок. Бессрочная
                  электронная лицензия и помощь в настройке до 5 ваших шаблонов Word без подписок.
                </p>
              </div>

              <ol className="space-y-2.5 text-sm text-[#334155] pt-2 border-t border-[#E2EAF2]">
                <li className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#0F996A]">01.</span>
                  <span>Оставляете заявку с целью обращения и контактами</span>
                </li>
                <li className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#0F996A]">02.</span>
                  <span>Показываем работу «Графы» на ваших файлах за 15 минут</span>
                </li>
                <li className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#0F996A]">03.</span>
                  <span>Готовим договор, счёт для ООО/ИП, ЭДО и передаём программу</span>
                </li>
              </ol>
            </div>

            <div className="space-y-2.5 pt-5 border-t border-[#E2EAF2] text-sm">
              <a
                href="tel:+79805470406"
                className="flex items-center gap-2.5 text-[#0F172A] hover:text-[#0F996A] transition-colors font-semibold tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#0F996A]" />
                +7 (980) 547-04-06
              </a>
              <a
                href="mailto:info@grafa-doc.ru"
                className="flex items-center gap-2.5 text-[#0F172A] hover:text-[#0F996A] transition-colors font-semibold"
              >
                <Mail className="w-4 h-4 text-[#0F996A]" />
                info@grafa-doc.ru
              </a>
              <p className="text-xs text-[#64748B] pt-1">
                Отвечаем в рабочее время: пн–пт, 09:00–19:00 МСК.
              </p>
            </div>
          </div>

          {/* Правая колонка: полноценная форма заявки */}
          <div className="lg:col-span-7 p-7 sm:p-9 bg-white">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-[#0F172A]">Оставить заявку в «Графу»</h2>
              <p className="text-sm text-[#64748B] mt-1">
                Выберите цель обращения — текст заявки подставится автоматически.
              </p>
            </div>

            <LeadForm
              initialType="demo"
              initialComment=""
              sourceLabel="Главная страница"
              onSubmitLead={onQuickLead}
              onOpenLegal={onOpenLegal}
            />
          </div>
        </div>
      </section>

      <GrafaVideoDemoModal
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        onTryInteractive={() => onNavigate('demo')}
        onRequestDemo={onOpenDemoModal}
      />
    </div>
  );
}
