import React, { useState } from 'react';
import {
  Check,
  ChevronDown,
  FileCheck2,
  HardDrive,
  Monitor,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { LeadRequestType } from '../types/leads';

const PACKAGE_FEATURES = [
  'Бессрочная электронная лицензия без подписок',
  'Настройка и помощь в разметке до 5 ваших шаблонов Word',
  'Неограниченно своих шаблонов .docx и строк в Excel',
  'Выгрузка в DOCX (общий / отдельно) и сразу в PDF',
  '100% локально на Windows без интернета (152-ФЗ)',
  'Полный комплект для ООО / ИП: договор, счёт, акт, ЭДО',
  'Личный 15-минутный показ на ваших файлах перед оплатой',
  'Прямая помощь разработчика с первым запуском программы',
];

const PILOT_CONDITIONS = [
  { label: 'Электронный дистрибутив', note: 'автономный установщик Windows' },
  { label: 'Бессрочный ключ лицензии', note: 'выдача сразу в день оплаты' },
  { label: 'Настройка до 5 шаблонов', note: 'разметка ваших .docx под Excel' },
  { label: 'Сопровождение первого запуска', note: 'лично от разработчика', highlight: true },
];

const FAQ_ITEMS = [
  {
    q: 'Почему пилотный запуск стоит 9 999 ₽ вместо 40 000 ₽?',
    a: 'Мы выводим «Графу» на рынок и запускаем первую волну пилотных внедрений до 31 декабря 2026 года. Первые компании получают полную бессрочную лицензию со скидкой 75% в обмен на честную обратную связь по работе программы. Все функции остаются без доплат и подписок.',
  },
  {
    q: 'Как передаётся программа и когда можно начать работу?',
    a: 'Поставка полностью электронная — без ожидания доставки коробок и флешек. Сразу в день оплаты вы получаете автономный установщик «Графы» для Windows, бессрочный лицензионный ключ, руководство в PDF и нашу помощь в настройке первых 5 шаблонов Word.',
  },
  {
    q: 'Что входит в настройку 5 шаблонов при покупке?',
    a: 'Мы поможем разметить до 5 ваших рабочих документов Word (.docx) под вашу таблицу Excel — расставим нужные {метки}, проверим стили и тестовую выгрузку в DOCX и PDF. Дальше вы сможете добавлять сколько угодно своих бланков самостоятельно или заказать у нас настройку дополнительных сложных форм.',
  },
  {
    q: 'Как работает соблюдение 152-ФЗ?',
    a: 'Программа работает 100% локально на вашем компьютере без интернета. Данные клиентов, оклады и договоры никуда не отправляются, трансграничная передача полностью отсутствует.',
  },
  {
    q: 'Как оформить покупку от организации (ООО или ИП)?',
    a: 'Нажмите «Зафиксировать 9 999 ₽» — подготовим лицензионный договор, выставим счёт на безналичную оплату и передадим закрывающие документы (УПД формата ФНС 5.03) по ЭДО.',
  },
];

interface PricingPageProps {
  onSelectPlan: (type: LeadRequestType, note: string) => void;
}

export function PricingPage({ onSelectPlan }: PricingPageProps) {
  const [promoEnabled, setPromoEnabled] = useState<boolean>(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="bg-white">
      {/* 1. Тёмно-синяя верхняя секция */}
      <section className="bg-grafa-hero pt-10 pb-36 sm:pt-14 sm:pb-44">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 text-center space-y-5">
          <h1 className="text-3xl sm:text-[44px] lg:text-[48px] font-bold text-white tracking-[-0.025em] leading-tight">
            Единый тариф Графа
          </h1>

          {/* Переключатель пилотного запуска до 31.12.2026 */}
          <div className="inline-flex items-center gap-3">
            <button
              type="button"
              role="switch"
              aria-checked={promoEnabled}
              aria-label="Показать цену пилотного запуска до 31.12.2026"
              onClick={() => setPromoEnabled((v) => !v)}
              className={`relative w-11 h-6 rounded-full transition-colors ${
                promoEnabled ? 'bg-[#0F996A]' : 'bg-white/25'
              }`}
            >
              <span
                className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                  promoEnabled ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
            <span className="text-sm sm:text-[15px] text-white/90 font-medium">
              Пилотный запуск до 31.12.2026
            </span>
            <span className="px-2.5 py-0.5 rounded-[6px] bg-[#0F996A] text-white text-xs font-semibold tabular-nums">
              −75%
            </span>
          </div>
        </div>
      </section>

      {/* 2. Единая белая карточка пилотной лицензии за 9 999 ₽ */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 -mt-30 relative z-20 pb-16">
        <div className="relative bg-white rounded-[18px] border-2 border-[#0F996A] shadow-[0_24px_60px_-16px_rgba(7,19,30,0.16)] p-6 sm:p-10 lg:p-11">
          {/* Верхний маркер пилота */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-[8px] bg-[#0F996A] text-white text-xs font-semibold tracking-wide whitespace-nowrap">
            {promoEnabled
              ? 'Пилотный запуск до 31.12.2026 · Первые внедрения'
              : 'Базовая стоимость (2027)'}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pt-2">
            {/* Левая колонка: тариф, состав, кнопки */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-7">
              <div className="space-y-7">
                {/* Заголовок и цена */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E5ECF3]">
                  <div>
                    <h2 className="text-2xl sm:text-[26px] font-bold text-[#0F172A]">
                      Лицензия «Графа»
                    </h2>
                    <p className="text-sm text-[#64748B] mt-1">
                      Единый пакет «всё включено» · бессрочно, без подписок
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <div className="flex items-baseline sm:justify-end gap-3 flex-wrap">
                      <span className="text-[38px] sm:text-[44px] font-extrabold text-[#0F172A] tracking-tight tabular-nums leading-none">
                        {promoEnabled ? '9 999 ₽' : '40 000 ₽'}
                      </span>
                      {promoEnabled && (
                        <span className="text-xl text-[#94A3B8] line-through tabular-nums">
                          40 000 ₽
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#0F996A] font-semibold mt-1.5 tabular-nums">
                      {promoEnabled
                        ? 'Пилотная цена · экономия 30 001 ₽ до 31.12.2026'
                        : 'Разовая оплата без ежемесячных списаний'}
                    </p>
                  </div>
                </div>

                {/* Состав единого пакета в 2 колонки */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-7 gap-y-3.5 text-[14.5px] text-[#1E293B]">
                  {PACKAGE_FEATURES.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[#0F996A] shrink-0 mt-1"
                        strokeWidth={2.4}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Кнопки действий */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onSelectPlan(
                      'invoice',
                      'Хочу принять участие в пилотном запуске «Графы» за 9 999 ₽ (до 31.12.2026) — бессрочная электронная лицензия и помощь в настройке до 5 шаблонов Word. Прошу направить счёт и договор.'
                    )
                  }
                  className="btn-grafa-green flex-1 py-3.5 px-6 rounded-[8px] text-[15px] font-semibold whitespace-nowrap text-center"
                >
                  {promoEnabled ? 'Зафиксировать 9 999 ₽' : 'Приобрести лицензию'}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onSelectPlan(
                      'demo',
                      'Хочу записаться на бесплатный 15-минутный показ «Графы» на наших файлах перед пилотным внедрением.'
                    )
                  }
                  className="btn-grafa-light-outline sm:w-auto py-3.5 px-6 rounded-[8px] text-[14.5px] font-medium whitespace-nowrap text-center"
                >
                  Попробовать бесплатно
                </button>
              </div>
            </div>

            {/* Правая колонка: честные условия пилотного запуска и электронная поставка */}
            <div className="lg:col-span-5 flex flex-col rounded-[14px] overflow-hidden border border-[#DCE6F0] bg-[#F8FAFC]">
              <div className="bg-[#06111B] text-white p-5 sm:p-6 space-y-3 border-b border-[#16293D]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#34D399]">
                    <Sparkles className="w-3.5 h-3.5" />
                    Первые внедрения
                  </span>
                  <span className="px-2 py-0.5 rounded-[5px] bg-[#0F996A] text-white text-[11px] font-bold tabular-nums">
                    −75% до 31.12
                  </span>
                </div>
                <h3 className="text-lg font-bold leading-snug">
                  Почему пилотный запуск стоит 9 999 ₽?
                </h3>
                <p className="text-[13px] text-[#C4D2E0] leading-relaxed">
                  Мы выводим «Графу» на рынок и формируем первые реальные кейсы внедрения. Первые
                  клиенты получают бессрочную версию почти по себестоимости — в обмен на честную
                  обратную связь по работе программы.
                </p>
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0F996A]">
                    Электронная поставка в день оплаты
                  </p>
                  <p className="text-xs text-[#64748B] mt-1">
                    Без ожидания доставки — сразу приступаете к работе на вашем ПК
                  </p>
                </div>

                <ul className="space-y-2.5 text-[13px]">
                  {PILOT_CONDITIONS.map((item) => (
                    <li
                      key={item.label}
                      className={`flex items-baseline justify-between gap-2 pb-2.5 border-b border-[#E5ECF3] last:border-b-0 last:pb-0 ${
                        item.highlight ? 'text-[#047857] font-semibold' : 'text-[#1E293B]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`text-xs text-right ${
                          item.highlight ? 'text-[#0F996A] font-semibold' : 'text-[#64748B]'
                        }`}
                      >
                        {item.note}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2.5. Короткий блок «Для кого и системные требования» (для руководителей и ИТ-отдела) */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 pb-14">
        <div className="rounded-[16px] border border-[#DCE6F0] bg-[#F8FAFC] p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#0F996A] uppercase tracking-[0.06em]">
                Для кого и системные требования
              </p>
              <h2 className="text-lg sm:text-[21px] font-bold text-[#0F172A] mt-0.5">
                Запускается на любом офисном ПК за 1 минуту — без помощи сисадмина
              </h2>
            </div>
            <span className="text-xs text-[#64748B] whitespace-nowrap">
              Бухгалтерия · Юристы · Кадры · Отдел продаж
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {[
              {
                icon: Monitor,
                title: 'Windows 10 / 11 (64-bit)',
                text: 'Работает на обычных офисных ноутбуках и ПК от 4 ГБ ОЗУ и 150 МБ на диске.',
              },
              {
                icon: HardDrive,
                title: 'Без прав администратора',
                text: 'Автономная установка из электронного файла — без сложных настроек и серверов.',
              },
              {
                icon: ShieldCheck,
                title: '100% без интернета',
                text: 'Полностью локальная работа в закрытом контуре организации в соответствии со 152-ФЗ.',
              },
              {
                icon: FileCheck2,
                title: 'Любой офисный пакет',
                text: 'Читает .xlsx / .xls и .docx, сохраняет DOCX и PDF — для MS Word, МойОфис и Р7-Офис.',
              },
            ].map((req) => {
              const Icon = req.icon;
              return (
                <div
                  key={req.title}
                  className="bg-white border border-[#E2EAF2] rounded-[12px] p-4 space-y-1.5"
                >
                  <div className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#0F172A]">
                    <Icon className="w-4 h-4 text-[#0F996A] shrink-0" />
                    <span>{req.title}</span>
                  </div>
                  <p className="text-[12.5px] text-[#475569] leading-relaxed">{req.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Строка доверия для российских компаний */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 text-center space-y-5">
        <p className="text-sm sm:text-base font-medium text-[#64748B]">
          Официальная поставка и закрывающие документы для российских компаний и ИП
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-[#E5ECF3]">
          {['Договор', 'Счёт', 'ЭДО', '152-ФЗ'].map((label) => (
            <span
              key={label}
              className="text-2xl sm:text-[26px] font-bold text-[#0F172A] tracking-tight"
            >
              {label}
            </span>
          ))}
        </div>
      </section>

      {/* 4. Компактный FAQ на белом фоне */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 pb-20 space-y-4">
        <h2 className="text-xl sm:text-[22px] font-bold text-[#0F172A]">
          Часто задаваемые вопросы (FAQ)
        </h2>

        <div className="card-light rounded-[14px] divide-y divide-[#E5ECF3] px-5 sm:px-6">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-4 text-left flex items-center justify-between gap-4 hover:text-[#0F996A] transition-colors"
                >
                  <span className="text-sm sm:text-[15px] font-semibold text-[#0F172A]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pb-4 text-sm text-[#475569] leading-relaxed">{item.a}</div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
