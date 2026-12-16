import React from 'react';
import { InteractivePreview } from './InteractivePreview';

interface DemoPageProps {
  initialTemplate?: 'contract' | 'act' | 'consent';
  onRequestDemoWithContext: (note: string) => void;
}

export function DemoPage({ initialTemplate = 'contract', onRequestDemoWithContext }: DemoPageProps) {
  return (
    <div className="bg-white">
      {/* 1. Полноширинный тёмно-синий блок с заголовком и крупным тренажёром */}
      <section className="bg-grafa-hero pt-8 pb-28 sm:pt-12 sm:pb-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
          <h1 className="text-center text-3xl sm:text-[42px] lg:text-[48px] font-bold text-white tracking-[-0.025em] leading-tight">
            Попробуйте Графу прямо в браузере
          </h1>

          <InteractivePreview
            initialTemplate={initialTemplate}
            onRequestDemoWithContext={onRequestDemoWithContext}
          />
        </div>
      </section>

      {/* 2. Широкая парящая белая карточка из 3 шагов на стыке тёмного и белого */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 -mt-20 relative z-20 pb-20">
        <div className="bg-white rounded-[18px] border border-[#E6EDF4] shadow-[0_24px_60px_-16px_rgba(7,19,30,0.14)] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E8EEF4]">
          {[
            {
              num: '01',
              title: 'Таблица Excel',
              text: 'Нажмите на любую строку или измените текст в ячейках слева — данные сразу обновятся в документе.',
            },
            {
              num: '02',
              title: 'Метки в Word',
              text: 'В своём шаблоне .docx достаточно вписать названия столбцов в фигурных скобках: {ФИО}, {Сумма}.',
            },
            {
              num: '03',
              title: 'Готовые DOCX, PDF и ZIP',
              text: 'Нажмите «Сформировать готовый документ» — скачайте реальные Word (.docx), PDF или общий ZIP-архив прямо в браузере.',
            },
          ].map((step) => (
            <div key={step.num} className="p-8 sm:p-10 space-y-2.5">
              <p className="text-[26px] font-bold text-[#94A3B8] tabular-nums leading-none">
                {step.num}
              </p>
              <h2 className="text-[19px] sm:text-[20px] font-bold text-[#0F172A] pt-1">
                {step.title}
              </h2>
              <p className="text-[15px] text-[#475569] leading-[1.6]">{step.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
