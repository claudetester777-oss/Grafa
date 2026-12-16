import React, { useState } from 'react';
import { ArrowRight, Check, Lock, Plus, Search, X } from 'lucide-react';
import { WordFileIcon } from './BrandMarks';
import { LeadRequestType } from '../types/leads';

export type TemplateCategory = 'all' | 'contracts' | 'acts' | 'invoices' | 'hr' | 'reports';

export interface WordTemplateItem {
  id: string;
  title: string;
  category: Exclude<TemplateCategory, 'all'>;
  categoryLabel: string;
  fieldsCount: number;
  speedLabel: string;
  savedHours: string;
  demoKey: 'contract' | 'act' | 'consent';
  docNumberLine: string;
  cityDateLine: string;
  preamble: string;
  clause1Title: string;
  clause1Text: string;
  clause2Title?: string;
  clause2Text?: string;
  tableRows?: { col1: string; col2: string; col3: string }[];
  tableHeaders?: [string, string, string];
  requisitesLeft: string;
  requisitesRight: string;
  tags: string[];
  previewStyle: 'standard' | 'table' | 'invoice';
}

const TEMPLATES: WordTemplateItem[] = [
  {
    id: 'supply-contract',
    title: 'Договор поставки товаров',
    category: 'contracts',
    categoryLabel: 'Договоры',
    fieldsCount: 16,
    speedLabel: '100 шт. / 4 сек',
    savedHours: '−5 ч/мес',
    demoKey: 'contract',
    docNumberLine: 'ДОГОВОР ПОСТАВКИ № {Номер_договора}',
    cityDateLine: 'г. {Город} · «{День}» {Месяц} {Год} г.',
    preamble:
      '{Наименование_Поставщика}, именуемое в дальнейшем «Поставщик», в лице {Должность_Поставщика} {ФИО_Поставщика}, действующего на основании Устава, и {Наименование_Покупателя} (ИНН {ИНН_Покупателя}, КПП {КПП_Покупателя}), именуемое «Покупатель», заключили настоящий договор:',
    clause1Title: '1. ПРЕДМЕТ ДОГОВОРА',
    clause1Text:
      'Поставщик обязуется передать в собственность Покупателю товар согласно Спецификации № {Номер_спецификации}, а Покупатель — принять и оплатить товар в срок до {Срок_поставки}.',
    clause2Title: '2. ЦЕНА И ПОРЯДОК РАСЧЁТОВ',
    clause2Text:
      'Общая стоимость партии составляет {Сумма_цифрами} ({Сумма_прописью}), в т.ч. НДС 22% — {Сумма_НДС}. Оплата производится по безналичному расчёту в течение {Дней_оплаты} банковских дней.',
    requisitesLeft: 'Поставщик: {Наименование_Поставщика} · ИНН {ИНН_Поставщика} · р/с {Р_счёт_Поставщика}',
    requisitesRight: 'Покупатель: {Наименование_Покупателя} · ИНН {ИНН_Покупателя} · ОГРН {ОГРН_Покупателя}',
    tags: [
      '{Номер_договора}',
      '{Наименование_Покупателя}',
      '{ИНН_Покупателя}',
      '{Сумма_цифрами}',
      '{Сумма_НДС}',
      '{Срок_поставки}',
    ],
    previewStyle: 'standard',
  },
  {
    id: 'work-act',
    title: 'Акт сдачи-приёмки работ (бумажный)',
    category: 'acts',
    categoryLabel: 'Акты',
    fieldsCount: 14,
    speedLabel: '100 шт. / 3 сек',
    savedHours: '−4 ч/мес',
    demoKey: 'act',
    docNumberLine: 'АКТ № {Номер_акта} СДАЧИ-ПРИЁМКИ РАБОТ',
    cityDateLine: 'г. {Город} · от {Дата_акта} (для бумажного документооборота)',
    preamble:
      'Мы, нижеподписавшиеся, представитель Исполнителя {Наименование_Исполнителя} (ИНН {ИНН_Исполнителя}) и представитель Заказчика {Наименование_Заказчика} ({ФИО_Заказчика}), составили настоящий Акт к Договору № {Номер_договора}:',
    clause1Title: '1. ПЕРЕЧЕНЬ ВЫПОЛНЕННЫХ РАБОТ',
    clause1Text:
      'Вышеперечисленные работы выполнены полностью и в срок. Заказчик претензий по объёму, качеству и срокам оказания услуг не имеет. Для обмена по ЭДО в базе включён УПД формата ФНС 5.03.',
    tableHeaders: ['Наименование работ (услуг)', 'Кол-во', 'Сумма'],
    tableRows: [
      { col1: '{Наименование_услуги_1}', col2: '{Кол_во_1} ед.', col3: '{Сумма_1}' },
      { col1: 'Итого к оплате (в т.ч. НДС 22% {Сумма_НДС})', col2: '—', col3: '{Итого_сумма}' },
    ],
    requisitesLeft: 'Исполнитель: {ФИО_Исполнителя} / ____________ (М.П.)',
    requisitesRight: 'Заказчик: {ФИО_Заказчика} / ____________ (М.П.)',
    tags: ['{Номер_акта}', '{Наименование_Заказчика}', '{Наименование_услуги_1}', '{Итого_сумма}', '{Сумма_НДС}'],
    previewStyle: 'table',
  },
  {
    id: 'employment-contract',
    title: 'Трудовой договор (ТК РФ, ред. 2026)',
    category: 'hr',
    categoryLabel: 'Кадры',
    fieldsCount: 22,
    speedLabel: '50 шт. / 3 сек',
    savedHours: '−6 ч/мес',
    demoKey: 'consent',
    docNumberLine: 'ТРУДОВОЙ ДОГОВОР № {Номер_ТД}',
    cityDateLine: 'г. {Город} · от {Дата_приёма}',
    preamble:
      '{Наименование_Работодателя} (ИНН {ИНН_Организации}), в лице {Должность_Руководителя} {ФИО_Руководителя}, именуемое «Работодатель», и гражданин РФ {ФИО_Работника} (паспорт {Паспорт_серия_номер}, СНИЛС {СНИЛС}), именуемый «Работник», заключили настоящий договор в соответствии со ст. 57 ТК РФ:',
    clause1Title: '1. ОБЩИЕ ПОЛОЖЕНИЯ И УСЛОВИЯ ТРУДА',
    clause1Text:
      'Работник принимается на основное место работы в {Подразделение} на должность «{Должность}» с {Дата_приёма}. Класс условий труда по СОУТ — {Класс_СОУТ}. Испытательный срок: {Испытательный_срок} (с учётом ограничений ст. 70 ТК РФ в ред. 2026 г., в т.ч. для женщин с детьми до 3 лет).',
    clause2Title: '2. ОПЛАТА ТРУДА И РЕЖИМ РАБОТЫ',
    clause2Text:
      'Устанавливается оклад {Оклад_цифрами} в месяц (ставка {Ставка}), режим 40 ч/нед (5/2). Заработная плата выплачивается не реже двух раз в месяц — 10 и 25 числа.',
    requisitesLeft: 'Работодатель: {Наименование_Работодателя} · ИНН {ИНН_Организации}',
    requisitesRight: 'Работник: {ФИО_Работника} · адрес: {Адрес_регистрации}',
    tags: ['{ФИО_Работника}', '{Должность}', '{Оклад_цифрами}', '{Паспорт_серия_номер}', '{СНИЛС}', '{Класс_СОУТ}'],
    previewStyle: 'standard',
  },
  {
    id: 'service-invoice',
    title: 'Счёт на оплату (НДС 22% / без НДС)',
    category: 'invoices',
    categoryLabel: 'Счета',
    fieldsCount: 16,
    speedLabel: '200 шт. / 5 сек',
    savedHours: '−7 ч/мес',
    demoKey: 'contract',
    docNumberLine: 'СЧЁТ НА ОПЛАТУ № {Номер_счёта} от {Дата_счёта}',
    cityDateLine: 'Банк: {Банк_получателя} · БИК {БИК} · к/с {Корр_счёт}',
    preamble:
      'Поставщик: {Наименование_Поставщика}, ИНН {ИНН_Поставщика}, КПП {КПП_Поставщика}, р/с {Расчётный_счёт}. Покупатель: {Наименование_Покупателя}, ИНН {ИНН_Покупателя}. Основание: Договор № {Номер_договора}.',
    clause1Title: 'ОБРАЗЕЦ ЗАПОЛНЕНИЯ ПЛАТЁЖНОГО ПОРУЧЕНИЯ',
    clause1Text:
      'Всего наименований {Кол_во_строк}, на сумму {Итого_сумма} ({Сумма_прописью}). Счёт действителен в течение {Срок_действия_счёта} банковских дней.',
    tableHeaders: ['Товар / Услуга', 'Кол-во', 'Сумма'],
    tableRows: [
      { col1: '{Наименование_позиции}', col2: '{Кол_во}', col3: '{Сумма_без_НДС}' },
      { col1: 'В том числе НДС 22%', col2: '—', col3: '{Сумма_НДС}' },
    ],
    requisitesLeft: 'Руководитель: {ФИО_Руководителя} / ____________',
    requisitesRight: 'Главный бухгалтер: {ФИО_Бухгалтера} / ____________',
    tags: ['{Номер_счёта}', '{БИК}', '{Корр_счёт}', '{Расчётный_счёт}', '{Итого_сумма}', '{Сумма_прописью}'],
    previewStyle: 'invoice',
  },
  {
    id: 'addendum',
    title: 'Дополнительное соглашение к договору',
    category: 'contracts',
    categoryLabel: 'Договоры',
    fieldsCount: 11,
    speedLabel: '100 шт. / 2 сек',
    savedHours: '−3 ч/мес',
    demoKey: 'contract',
    docNumberLine: 'ДОПОЛНИТЕЛЬНОЕ СОГЛАШЕНИЕ № {Номер_ДС}',
    cityDateLine: 'к Договору № {Номер_договора} от {Дата_договора} · г. {Город}',
    preamble:
      '{Сторона_1} (ИНН {ИНН_1}), в лице {ФИО_1}, и {Сторона_2} (ИНН {ИНН_2}), в лице {ФИО_2}, пришли к соглашению внести следующие изменения в Договор № {Номер_договора}:',
    clause1Title: '1. ИЗМЕНЕНИЕ УСЛОВИЙ ДОГОВОРА',
    clause1Text:
      'Изложить п. {Номер_пункта} Договора в новой редакции: «Общая стоимость услуг устанавливается в размере {Новая_сумма}, срок исполнения обязательств продлевается до {Новый_срок}».',
    clause2Title: '2. ЗАКЛЮЧИТЕЛЬНЫЕ ПОЛОЖЕНИЯ',
    clause2Text:
      'Остальные условия Договора остаются без изменений. Соглашение вступает в силу с {Дата_ДС} и составлено в двух экземплярах равной юридической силы.',
    requisitesLeft: 'От Стороны 1: {ФИО_1} / ____________',
    requisitesRight: 'От Стороны 2: {ФИО_2} / ____________',
    tags: ['{Номер_ДС}', '{Номер_договора}', '{Новая_сумма}', '{Новый_срок}', '{Дата_ДС}'],
    previewStyle: 'standard',
  },
  {
    id: 'transfer-act',
    title: 'Акт приёма-передачи ТМЦ / оборудования',
    category: 'acts',
    categoryLabel: 'Акты',
    fieldsCount: 14,
    speedLabel: '100 шт. / 3 сек',
    savedHours: '−4 ч/мес',
    demoKey: 'act',
    docNumberLine: 'АКТ ПРИЁМА-ПЕРЕДАЧИ ТМЦ № {Номер_акта}',
    cityDateLine: 'г. {Город} · от {Дата_передачи}',
    preamble:
      'Передающая сторона {Организация_передающая} (ИНН {ИНН_передающей}) передала, а Принимающая сторона {Организация_принимающая} в лице {ФИО_получателя} (доверенность № {Номер_доверенности}) приняла следующее имущество:',
    clause1Title: '1. ПЕРЕЧЕНЬ ПЕРЕДАВАЕМЫХ ЦЕННОСТЕЙ',
    clause1Text:
      'Имущество осмотрено в присутствии сторон, комплектность и серийные номера проверены. Дефектов и повреждений при передаче не выявлено.',
    tableHeaders: ['Наименование и серийный №', 'Кол-во', 'Стоимость'],
    tableRows: [
      { col1: '{Наименование_ТМЦ} (S/N {Серийный_номер})', col2: '{Количество} шт.', col3: '{Балансовая_стоимость}' },
      { col1: 'Всего передано материальных ценностей', col2: '{Всего_шт} шт.', col3: '{Итого_стоимость}' },
    ],
    requisitesLeft: 'Сдал: {ФИО_сдавшего} / ____________',
    requisitesRight: 'Принял: {ФИО_получателя} / ____________',
    tags: ['{Наименование_ТМЦ}', '{Серийный_номер}', '{Количество}', '{Итого_стоимость}', '{Номер_доверенности}'],
    previewStyle: 'table',
  },
  {
    id: 'income-certificate',
    title: 'Справка с места работы (в банк / госорганы)',
    category: 'reports',
    categoryLabel: 'Справки',
    fieldsCount: 10,
    speedLabel: '100 шт. / 2 сек',
    savedHours: '−2 ч/мес',
    demoKey: 'consent',
    docNumberLine: 'СПРАВКА ИСХ. № {Исходящий_номер}',
    cityDateLine: 'г. {Город} · выдана {Дата_выдачи}',
    preamble:
      'Настоящая справка дана {ФИО_сотрудника_дат} в том, что он(а) действительно работает в {Наименование_организации} (ИНН {ИНН}, ОГРН {ОГРН}) с {Дата_приёма} по настоящее время по основному месту работы.',
    clause1Title: 'СВЕДЕНИЯ О ДОЛЖНОСТИ И ДОХОДЕ',
    clause1Text:
      'Занимаемая должность: {Должность} ({Подразделение}). Среднемесячный доход за последние 6 месяцев составляет {Средний_доход} ({Сумма_прописью}). Справка выдана для предъявления по месту требования.',
    requisitesLeft: 'Руководитель: {ФИО_Руководителя} / ____________',
    requisitesRight: 'Главный бухгалтер: {ФИО_Бухгалтера} / ____________ (М.П.)',
    tags: ['{Исходящий_номер}', '{ФИО_сотрудника_дат}', '{Должность}', '{Средний_доход}', '{Дата_приёма}'],
    previewStyle: 'standard',
  },
  {
    id: 'pdn-consent',
    title: 'Согласие на обработку ПДн (отдельный бланк 152-ФЗ)',
    category: 'reports',
    categoryLabel: 'Справки',
    fieldsCount: 14,
    speedLabel: '150 шт. / 3 сек',
    savedHours: '−4 ч/мес',
    demoKey: 'consent',
    docNumberLine: 'СОГЛАСИЕ НА ОБРАБОТКУ ПЕРСОНАЛЬНЫХ ДАННЫХ',
    cityDateLine: 'Отдельный документ по ст. 9 ФЗ № 152-ФЗ (ред. 2025–2026) · г. {Город} · {Дата_подписания}',
    preamble:
      'Я, {ФИО_субъекта}, паспорт РФ серия {Паспорт_серия} № {Паспорт_номер}, выдан {Кем_выдан} {Дата_выдачи_паспорта}, адрес регистрации: {Адрес_регистрации}, даю оператору {Наименование_оператора} (ИНН {ИНН_оператора}, адрес: {Адрес_оператора}) отдельное информированное согласие:',
    clause1Title: '1. ЦЕЛЬ, ПЕРЕЧЕНЬ ПДН И СПОСОБЫ ОБРАБОТКИ',
    clause1Text:
      'Перечень ПДн: ФИО, паспортные данные, адрес, телефон, email. Цель: {Цель_обработки}. Действия: сбор, запись, систематизация, хранение, уточнение, использование, удаление и уничтожение (автоматизированно и без средств автоматизации).',
    clause2Title: '2. СРОК ДЕЙСТВИЯ И ПОРЯДОК ОТЗЫВА',
    clause2Text:
      'Согласие действует до {Срок_действия} либо до отзыва путём направления письменного заявления оператору. Обработка прекращается в срок до 10 рабочих дней.',
    requisitesLeft: 'Субъект ПДн: {ФИО_субъекта}',
    requisitesRight: 'Подпись: ____________ · Дата: {Дата_подписания}',
    tags: ['{ФИО_субъекта}', '{Паспорт_серия}', '{Паспорт_номер}', '{Адрес_оператора}', '{Цель_обработки}', '{Срок_действия}'],
    previewStyle: 'standard',
  },
];

const PREMIUM_LOCKED_TEMPLATES = [
  {
    title: 'Договор аренды нежилого помещения + акт',
    category: 'Недвижимость',
    fields: '32 поля',
    lines: 'Кадастровый № {Кадастровый_номер} · Площадь {Площадь} м² · Ставка {Ставка_аренды}/мес · Обеспечительный платёж',
  },
  {
    title: 'Договор строительного подряда (КС-2, КС-3)',
    category: 'Строительство',
    fields: '41 поле',
    lines: 'Смета № {Номер_сметы} · Объём {Сумма_подряда} · Аванс 30% ({Сумма_аванса}) · Гарантийный срок 36 мес.',
  },
  {
    title: 'Пакет приёма сотрудника (Приказ Т-1 + Т-2 + ТД)',
    category: 'Кадры PRO',
    fields: '29 полей',
    lines: 'Таб. № {Табельный_номер} · Оклад {Оклад} · СНИЛС {СНИЛС} · ИНН {ИНН_работника} · ст. 68 ТК РФ',
  },
  {
    title: 'Досудебная претензия и расчёт неустойки',
    category: 'Юристам',
    fields: '26 полей',
    lines: 'Основной долг {Сумма_долга} · Просрочка {Дней_просрочки} дн. · Неустойка 0,1%/день · ст. 395 ГК РФ',
  },
  {
    title: 'УПД (формат ФНС 5.03) + счёт-фактура + бумажная ТОРГ-12',
    category: 'Бухгалтерия',
    fields: '24 поля',
    lines: 'УПД № {Номер_УПД} (вер. 5.03 для ЭДО 2026) · КПП {КПП} · Без НДС {Сумма_без_НДС} · НДС 22% {Сумма_НДС}',
  },
  {
    title: 'Договор купли-продажи недвижимости / авто',
    category: 'Сделки',
    fields: '38 полей',
    lines: 'Объект {Наименование_объекта} · Кадастровый/VIN {Номер_объекта} · Цена {Цена_сделки} · Задаток',
  },
  {
    title: 'Лицензионный договор на ПО + акт передачи прав',
    category: 'IT и услуги',
    fields: '22 поля',
    lines: 'Вознаграждение {Сумма_лицензии} · Без НДС (пп. 26 п. 2 ст. 149 НК РФ) · Срок: бессрочно',
  },
  {
    title: 'Договор оказания медуслуг + ИДС (323-ФЗ / 152-ФЗ)',
    category: 'Медицина',
    fields: '27 полей',
    lines: 'Медкарта № {Номер_карты} · Пациент {ФИО_пациента} · План лечения {Сумма_плана} · 323-ФЗ',
  },
];

const CATEGORIES: { id: TemplateCategory; label: string }[] = [
  { id: 'all', label: `Все базовые (${TEMPLATES.length})` },
  {
    id: 'contracts',
    label: `Договоры (${TEMPLATES.filter((t) => t.category === 'contracts').length})`,
  },
  {
    id: 'acts',
    label: `Акты и накладные (${TEMPLATES.filter((t) => t.category === 'acts').length})`,
  },
  {
    id: 'invoices',
    label: `Счета и спецификации (${TEMPLATES.filter((t) => t.category === 'invoices').length})`,
  },
  {
    id: 'hr',
    label: `Кадровые документы (${TEMPLATES.filter((t) => t.category === 'hr').length})`,
  },
  {
    id: 'reports',
    label: `Справки и согласия (${TEMPLATES.filter((t) => t.category === 'reports').length})`,
  },
];

function renderHighlightedTemplateText(text: string) {
  const parts = text.split(/(\{[^}]+\})/g);
  return parts.map((part, idx) =>
    part.startsWith('{') && part.endsWith('}') ? (
      <span
        key={idx}
        className="font-mono font-medium text-[#047857] bg-[#DCFCE7] px-1 py-[0.5px] rounded-[3px]"
      >
        {part}
      </span>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

interface TemplatesPageProps {
  onUseTemplate: (templateKey: 'contract' | 'act' | 'consent') => void;
  onRequestCustomTemplate: () => void;
  onOrderTemplateOffer?: (type: LeadRequestType, note: string) => void;
}

export function TemplatesPage({
  onUseTemplate,
  onRequestCustomTemplate,
  onOrderTemplateOffer,
}: TemplatesPageProps) {
  const [category, setCategory] = useState<TemplateCategory>('all');
  const [query, setQuery] = useState('');
  const [previewItem, setPreviewItem] = useState<WordTemplateItem | null>(null);

  const filtered = TEMPLATES.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q) ||
      item.preamble.toLowerCase().includes(q) ||
      item.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCategory && matchesQuery;
  });

  const handleOfferClick = (type: LeadRequestType, note: string) => {
    if (onOrderTemplateOffer) {
      onOrderTemplateOffer(type, note);
    } else {
      onRequestCustomTemplate();
    }
  };

  return (
    <div className="min-h-[75vh] bg-white">
      {/* 1. Тёмно-синяя верхняя секция библиотеки шаблонов с цифрами и поиском */}
      <section className="bg-grafa-hero pt-10 pb-12 sm:pt-14 sm:pb-14">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-7">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs font-semibold text-[#34D399] uppercase tracking-[0.06em]">
                Библиотека документов Word (.docx)
              </p>
              <h1 className="text-3xl sm:text-[40px] font-bold text-white tracking-[-0.025em] leading-tight">
                Библиотека шаблонов Word
              </h1>
              <p className="text-sm sm:text-[16px] text-[#C4D2E0] leading-relaxed">
                8 базовых обезличенных примеров открыты для предпросмотра прямо сейчас. При покупке
                в пилотном запуске мы поможем настроить до 5 ваших рабочих шаблонов Word под вашу
                таблицу Excel — а дополнительные сложные договоры разметим под ключ.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
              <div className="relative flex-1 sm:w-[300px]">
                <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Поиск по названию или метке..."
                  aria-label="Поиск шаблона документа"
                  className="input-light w-full pl-10 pr-4 py-3 text-sm rounded-[8px]"
                />
              </div>

              <button
                type="button"
                onClick={onRequestCustomTemplate}
                className="btn-grafa-dark-outline inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[8px] text-sm font-medium whitespace-nowrap shrink-0"
              >
                <span>Загрузить свой DOCX</span>
                <Plus className="w-4 h-4 text-[#34D399]" />
              </button>
            </div>
          </div>

          {/* 4 конкретные метрики в цифрах */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-1">
            {[
              { value: 'до 5 шт.', label: 'ваших шаблонов Word поможем настроить при покупке' },
              { value: '47', label: 'типовых полей Excel (ИНН, КПП, НДС, ФИО, ОГРН)' },
              { value: '200 шт.', label: 'документов формируется локально за 15 секунд' },
              { value: 'до 18 ч', label: 'экономии рабочего времени сотрудника в месяц' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-[10px] bg-white/[0.04] border border-white/10 px-4 py-3.5"
              >
                <p className="text-xl sm:text-2xl font-extrabold text-white tabular-nums">
                  {stat.value}
                </p>
                <p className="text-xs text-[#9FB2C8] mt-0.5 leading-snug">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Основной каталог 8 реалистичных обезличенных шаблонов на белом фоне */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 space-y-8">
        {/* Категории-вкладки */}
        <div className="border-b border-[#E5ECF3] overflow-x-auto">
          <div className="flex items-center gap-7 min-w-max">
            {CATEGORIES.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`relative pb-3.5 text-[14.5px] transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'font-semibold text-[#0F172A]'
                      : 'font-normal text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#0F996A]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Сетка 8 открытых базовых шаблонов */}
        {filtered.length === 0 ? (
          <div className="card-light rounded-[16px] p-10 text-center space-y-2">
            <p className="text-base font-semibold text-[#0F172A]">
              По запросу «{query}» базовых шаблонов не найдено
            </p>
            <p className="text-sm text-[#64748B]">
              Посмотрите примеры отраслевых форм ниже или пришлите свой файл Word (.docx) —
              поможем настроить до 5 ваших шаблонов прямо в рамках пилотного запуска.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="card-light card-light-interactive rounded-[14px] p-4.5 flex flex-col justify-between gap-3.5"
              >
                <div className="space-y-3">
                  <div className="flex items-start gap-2.5">
                    <WordFileIcon size={24} className="shrink-0 mt-0.5" />
                    <h2 className="text-[15px] font-semibold text-[#0F172A] leading-snug">
                      {item.title}
                    </h2>
                  </div>

                  {/* Чистые метаданные без лишних капсул */}
                  <p className="text-[12px] text-[#475569] tabular-nums flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                    <span className="font-semibold text-[#047857]">
                      {item.fieldsCount} полей Excel
                    </span>
                    <span aria-hidden="true" className="text-[#CBD5E1]">
                      ·
                    </span>
                    <span>{item.speedLabel}</span>
                    <span aria-hidden="true" className="text-[#CBD5E1]">
                      ·
                    </span>
                    <span className="font-semibold text-[#0F172A]">{item.savedHours}</span>
                  </p>

                  {/* Реалистичный обезличенный лист Word A4 в мягкой рамке */}
                  <div className="bg-[#F4F7FA] border border-[#E5ECF3] rounded-[10px] pt-3 px-3 pb-0 h-[198px] overflow-hidden flex flex-col">
                    <div className="bg-white border border-b-0 border-[#E2E8F0] rounded-t-[6px] p-3 flex-1 space-y-1.5 shadow-2xs text-[#334155]">
                      <p className="text-[9.5px] font-bold text-[#0F172A] text-center leading-tight tracking-[0.02em]">
                        {renderHighlightedTemplateText(item.docNumberLine)}
                      </p>
                      <p className="text-[8px] text-[#64748B] text-center border-b border-[#EEF2F6] pb-1">
                        {renderHighlightedTemplateText(item.cityDateLine)}
                      </p>
                      <p className="text-[8.5px] leading-[1.4] line-clamp-3">
                        {renderHighlightedTemplateText(item.preamble)}
                      </p>

                      {item.tableHeaders && item.tableRows ? (
                        <div className="border border-[#E2E8F0] rounded-[3px] overflow-hidden text-[7.5px] mt-1">
                          <div className="grid grid-cols-[1.6fr_0.7fr_0.9fr] bg-[#F8FAFC] px-1.5 py-0.5 font-semibold text-[#475569] border-b border-[#E2E8F0]">
                            <span>{item.tableHeaders[0]}</span>
                            <span className="text-right">{item.tableHeaders[1]}</span>
                            <span className="text-right">{item.tableHeaders[2]}</span>
                          </div>
                          {item.tableRows.map((tr, rIdx) => (
                            <div
                              key={rIdx}
                              className={`grid grid-cols-[1.6fr_0.7fr_0.9fr] px-1.5 py-0.5 border-b last:border-b-0 border-[#EEF2F6] ${
                                rIdx === item.tableRows!.length - 1
                                  ? 'bg-[#F8FAFC] font-semibold'
                                  : ''
                              }`}
                            >
                              <span className="truncate">
                                {renderHighlightedTemplateText(tr.col1)}
                              </span>
                              <span className="text-right truncate">
                                {renderHighlightedTemplateText(tr.col2)}
                              </span>
                              <span className="text-right truncate">
                                {renderHighlightedTemplateText(tr.col3)}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="pt-0.5 space-y-0.5">
                          <p className="text-[8px] font-bold text-[#0F172A] tracking-wide">
                            {item.clause1Title}
                          </p>
                          <p className="text-[8.2px] leading-[1.38] text-[#475569] line-clamp-3">
                            {renderHighlightedTemplateText(item.clause1Text)}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-0.5">
                  <button
                    type="button"
                    onClick={() => onUseTemplate(item.demoKey)}
                    className="btn-grafa-green w-full py-2.5 px-3.5 rounded-[8px] text-[13.5px] font-medium whitespace-nowrap"
                  >
                    Использовать с Excel
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    className="btn-grafa-light-outline w-full py-2 px-3.5 rounded-[8px] text-[13px] font-medium whitespace-nowrap"
                  >
                    Открыть бланк полностью
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 3. Блок примеров отраслевых форм и настройки ваших шаблонов */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-4 pb-20 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-t border-[#E5ECF3] pt-10">
          <div className="space-y-1.5">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F996A] uppercase tracking-[0.06em]">
              <Lock className="w-3.5 h-3.5" />
              Настройка ваших рабочих документов Word (.docx)
            </p>
            <h2 className="text-2xl sm:text-[30px] font-bold text-[#0F172A] tracking-tight">
              Поможем настроить до 5 ваших шаблонов — или разметим весь пакет под ключ
            </h2>
          </div>

          <p className="text-xs sm:text-[13px] text-[#475569] tabular-nums">
            Договоры · Бухгалтерия · Кадры · Стройка и аренда · Медицина и IT
          </p>
        </div>

        {/* Контейнер с размытыми примерами на заднем плане и чёткой белой картой офферов поверх */}
        <div className="relative rounded-[18px] overflow-hidden border border-[#DCE6F0] bg-[#F8FAFC] p-5 sm:p-6">
          {/* Заблюренные примеры отраслевых шаблонов */}
          <div
            aria-hidden="true"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 blur-[4.5px] select-none pointer-events-none opacity-80"
          >
            {PREMIUM_LOCKED_TEMPLATES.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-[#DCE6F0] rounded-[14px] p-4 space-y-3"
              >
                <div className="flex items-start gap-2">
                  <WordFileIcon size={22} className="shrink-0 mt-0.5" />
                  <p className="text-[14px] font-semibold text-[#0F172A] leading-snug">
                    {item.title}
                  </p>
                </div>
                <p className="text-[11px] text-[#64748B] tabular-nums">
                  {item.fields} · {item.category}
                </p>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[8px] p-3 h-[126px] text-[10px] text-[#475569] leading-relaxed">
                  <p className="font-bold text-[#0F172A] text-center mb-1.5">{item.title}</p>
                  <p>{item.lines}</p>
                </div>
                <div className="h-9 rounded-[8px] bg-[#0F996A]/85" />
              </div>
            ))}
          </div>

          {/* Чёткий матовый блок конверсии поверх блюра */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-white/75 to-white/95 flex items-center justify-center p-4 sm:p-8">
            <div className="w-full max-w-4xl bg-white border-2 border-[#0F996A] rounded-[18px] shadow-[0_28px_70px_-18px_rgba(7,19,30,0.25)] p-6 sm:p-9 space-y-6">
              <div className="text-center space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0F996A]">
                  Включено в пилотный запуск
                </p>
                <h3 className="text-2xl sm:text-[28px] font-bold text-[#0F172A] tracking-tight">
                  Поможем настроить до 5 ваших шаблонов Word — или сделаем весь пакет под ключ
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Оффер 1: Пилот + помощь с настройкой 5 шаблонов */}
                <div className="rounded-[14px] border border-[#0F996A]/45 bg-[#F8FAFC] p-5 sm:p-6 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold uppercase tracking-wider text-[#0F996A]">
                        Вместе с приложением
                      </span>
                      <span className="font-semibold text-[#047857] tabular-nums">
                        Настройка 5 шаблонов
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-baseline gap-2.5 flex-wrap">
                        <span className="text-[28px] font-extrabold text-[#0F172A] tabular-nums leading-none">
                          9 999 ₽
                        </span>
                        <span className="text-sm text-[#94A3B8] line-through tabular-nums">
                          40 000 ₽
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#0F996A]">
                        Пилотный запуск «Графы» до 31.12.2026 (−75%)
                      </p>
                    </div>

                    <ul className="space-y-2 text-[13.5px] text-[#334155]">
                      {[
                        'Программа «Графа» для Windows + 8 базовых примеров Word',
                        'Помощь и настройка до 5 ваших рабочих шаблонов .docx под Excel',
                        'Неограниченно своих .docx шаблонов и строк Excel без подписок',
                      ].map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#0F996A] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleOfferClick(
                        'invoice',
                        'Хочу поучаствовать в пилотном запуске «Графы» за 9 999 ₽ (до 31.12.2026) вместе с помощью в настройке до 5 наших шаблонов Word.'
                      )
                    }
                    className="btn-grafa-green w-full py-3 px-4 rounded-[8px] text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    Получить «Графу» + 5 шаблонов
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Оффер 2: Персональная настройка — индивидуальная цена */}
                <div className="rounded-[14px] border border-[#DCE6F0] bg-white p-5 sm:p-6 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold uppercase tracking-wider text-[#0F172A]">
                        Сделаем под вас
                      </span>
                      <span className="font-medium text-[#64748B]">
                        Более 5 бланков
                      </span>
                    </div>

                    <div className="space-y-1">
                      <p className="text-[24px] sm:text-[26px] font-extrabold text-[#0F172A] leading-tight">
                        Цена индивидуальна
                      </p>
                      <p className="text-xs text-[#64748B]">
                        Обговаривается после просмотра ваших бланков и таблиц Excel
                      </p>
                    </div>

                    <ul className="space-y-2 text-[13.5px] text-[#334155]">
                      {[
                        'Разметим ваши фирменные договоры, КС-2, спецификации и акты',
                        'Настроим формулы, расчёт НДС, склонения ФИО и суммы прописью',
                        'Проверим генерацию на реальной выгрузке Excel перед сдачей',
                      ].map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#0F996A] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleOfferClick(
                        'consultation',
                        'Хочу обсудить персональную настройку наших фирменных шаблонов Word под базу Excel. Прошу связаться для оценки объёма и стоимости.'
                      )
                    }
                    className="btn-grafa-light-outline w-full py-3 px-4 rounded-[8px] text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    Обсудить настройку под вас
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Модальное окно полного предпросмотра обезличенного бланка */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#07131E]/70"
          role="dialog"
          aria-modal="true"
          aria-label={`Предпросмотр шаблона ${previewItem.title}`}
        >
          <div className="bg-white border border-[#E5ECF3] shadow-2xl rounded-[18px] w-full max-w-2xl max-h-[92vh] overflow-y-auto p-6 sm:p-8 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <WordFileIcon size={30} className="shrink-0" />
                <div>
                  <h2 className="text-lg font-bold text-[#0F172A]">{previewItem.title}</h2>
                  <p className="text-xs text-[#64748B] tabular-nums">
                    {previewItem.categoryLabel} · {previewItem.fieldsCount} полей Excel ·{' '}
                    {previewItem.speedLabel}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Закрыть предпросмотр"
                className="p-2 rounded-[8px] text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Полноценный обезличенный лист A4 */}
            <div className="bg-[#F8FAFC] border border-[#DCE6F0] rounded-[12px] p-5 sm:p-7 space-y-4 text-[13.5px] text-[#1E293B] leading-relaxed">
              <div className="text-center space-y-1 pb-3 border-b border-[#E2E8F0]">
                <p className="text-base font-bold text-[#0F172A]">
                  {renderHighlightedTemplateText(previewItem.docNumberLine)}
                </p>
                <p className="text-xs text-[#64748B]">
                  {renderHighlightedTemplateText(previewItem.cityDateLine)}
                </p>
              </div>

              <p>{renderHighlightedTemplateText(previewItem.preamble)}</p>

              <div className="space-y-1.5">
                <p className="text-xs font-bold text-[#0F172A] tracking-wide">
                  {previewItem.clause1Title}
                </p>
                <p>{renderHighlightedTemplateText(previewItem.clause1Text)}</p>
              </div>

              {previewItem.tableHeaders && previewItem.tableRows && (
                <div className="border border-[#CBD5E1] rounded-[6px] overflow-hidden text-xs bg-white">
                  <div className="grid grid-cols-[2fr_0.8fr_1fr] bg-[#F1F5F9] px-3 py-2 font-semibold text-[#334155] border-b border-[#CBD5E1]">
                    <span>{previewItem.tableHeaders[0]}</span>
                    <span className="text-right">{previewItem.tableHeaders[1]}</span>
                    <span className="text-right">{previewItem.tableHeaders[2]}</span>
                  </div>
                  {previewItem.tableRows.map((tr, rIdx) => (
                    <div
                      key={rIdx}
                      className={`grid grid-cols-[2fr_0.8fr_1fr] px-3 py-2 border-b last:border-b-0 border-[#E2E8F0] ${
                        rIdx === previewItem.tableRows!.length - 1
                          ? 'bg-[#F8FAFC] font-semibold'
                          : ''
                      }`}
                    >
                      <span>{renderHighlightedTemplateText(tr.col1)}</span>
                      <span className="text-right">{renderHighlightedTemplateText(tr.col2)}</span>
                      <span className="text-right">{renderHighlightedTemplateText(tr.col3)}</span>
                    </div>
                  ))}
                </div>
              )}

              {previewItem.clause2Title && previewItem.clause2Text && (
                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-[#0F172A] tracking-wide">
                    {previewItem.clause2Title}
                  </p>
                  <p>{renderHighlightedTemplateText(previewItem.clause2Text)}</p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#E2E8F0] text-xs text-[#475569]">
                <div>{renderHighlightedTemplateText(previewItem.requisitesLeft)}</div>
                <div>{renderHighlightedTemplateText(previewItem.requisitesRight)}</div>
              </div>

              <p className="text-xs text-[#64748B] pt-2 border-t border-[#E2E8F0]">
                Основные подставляемые поля: {previewItem.tags.join(', ')}
              </p>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="btn-grafa-light-outline px-4 py-2.5 rounded-[8px] text-sm font-medium"
              >
                Закрыть
              </button>
              <button
                type="button"
                onClick={() => {
                  const key = previewItem.demoKey;
                  setPreviewItem(null);
                  onUseTemplate(key);
                }}
                className="btn-grafa-green px-5 py-2.5 rounded-[8px] text-sm font-semibold"
              >
                Проверить с Excel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
