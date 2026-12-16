import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Bold,
  Check,
  FileCheck2,
  FileSpreadsheet,
  FolderCheck,
  Italic,
  Pause,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';

interface GrafaVideoDemoModalProps {
  open: boolean;
  onClose: () => void;
  onTryInteractive: () => void;
  onRequestDemo: () => void;
}

const TOTAL_DURATION = 26; // seconds

const DEMO_ROWS = [
  {
    fio: 'Иванов А. А.',
    company: 'ООО «Северная Логистика»',
    inn: '7707412890',
    service: 'Поставка оборудования',
    sum: '120 000 ₽',
    vat: '21 639 ₽',
    file: 'Договор_142-26_Северная_Логистика.pdf',
  },
  {
    fio: 'Петрова Е. В.',
    company: 'ИП Петрова Е. В.',
    inn: '5001092837',
    service: 'Кадровый аудит',
    sum: '85 000 ₽',
    vat: '15 328 ₽',
    file: 'Договор_143-26_ИП_Петрова.pdf',
  },
  {
    fio: 'Смирнов Д. С.',
    company: 'ООО «СтройПроект»',
    inn: '7728391045',
    service: 'Сметная документация',
    sum: '150 000 ₽',
    vat: '27 049 ₽',
    file: 'Договор_144-26_СтройПроект.pdf',
  },
  {
    fio: 'Орлова М. П.',
    company: 'АО «ТехноПром»',
    inn: '7810445219',
    service: 'Сопровождение поставок',
    sum: '64 000 ₽',
    vat: '11 541 ₽',
    file: 'Договор_145-26_ТехноПром.pdf',
  },
  {
    fio: 'Волков С. Н.',
    company: 'ООО «Вектор»',
    inn: '7704318920',
    service: 'Внедрение учёта',
    sum: '95 000 ₽',
    vat: '17 131 ₽',
    file: 'Договор_146-26_Вектор.pdf',
  },
];

const CHAPTERS = [
  { id: 0, start: 0, label: '01. База Excel' },
  { id: 1, start: 4.5, label: '02. Ввод {меток}' },
  { id: 2, start: 10.5, label: '03. Стиль меток' },
  { id: 3, start: 19.0, label: '04. Готовые PDF' },
];

type TargetId =
  | 'excel'
  | 'wordCompany'
  | 'wordFio'
  | 'wordService'
  | 'wordSum'
  | 'btnBold'
  | 'btnItalic'
  | 'btnHighlight'
  | 'btnGenerate'
  | 'folder';

type SelectedDemoTag = 'none' | 'sum' | 'fio' | 'company';

function typedSlice(full: string, t: number, start: number, duration: number): string {
  if (t < start) return '';
  const progress = Math.min(1, Math.max(0, (t - start) / duration));
  const count = Math.round(full.length * progress);
  return full.slice(0, count);
}

function formatSec(sec: number): string {
  const s = Math.max(0, Math.min(TOTAL_DURATION, Math.floor(sec)));
  return `0:${String(s).padStart(2, '0')}`;
}

export function GrafaVideoDemoModal({
  open,
  onClose,
  onTryInteractive,
  onRequestDemo,
}: GrafaVideoDemoModalProps) {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(true);
  const lastFrameRef = useRef<number | null>(null);

  // Реальные DOM-ссылки на элементы сцены для точного попадания курсора
  const stageRef = useRef<HTMLDivElement | null>(null);
  const excelRef = useRef<HTMLDivElement | null>(null);
  const wordCompanyRef = useRef<HTMLSpanElement | null>(null);
  const wordFioRef = useRef<HTMLSpanElement | null>(null);
  const wordServiceRef = useRef<HTMLSpanElement | null>(null);
  const wordSumRef = useRef<HTMLSpanElement | null>(null);
  const btnBoldRef = useRef<HTMLSpanElement | null>(null);
  const btnItalicRef = useRef<HTMLSpanElement | null>(null);
  const btnHighlightRef = useRef<HTMLSpanElement | null>(null);
  const btnGenerateRef = useRef<HTMLDivElement | null>(null);
  const folderRef = useRef<HTMLDivElement | null>(null);

  const [coords, setCoords] = useState<Record<TargetId, { x: number; y: number }>>({
    excel: { x: 220, y: 180 },
    wordCompany: { x: 640, y: 185 },
    wordFio: { x: 760, y: 205 },
    wordService: { x: 740, y: 245 },
    wordSum: { x: 710, y: 295 },
    btnBold: { x: 560, y: 92 },
    btnItalic: { x: 635, y: 92 },
    btnHighlight: { x: 710, y: 92 },
    btnGenerate: { x: 780, y: 390 },
    folder: { x: 260, y: 390 },
  });

  const measureTargets = useCallback(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;
    const stageRect = stageEl.getBoundingClientRect();

    const getCenter = (el: HTMLElement | null, fallback: { x: number; y: number }) => {
      if (!el) return fallback;
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return fallback;
      return {
        x: Math.round(r.left - stageRect.left + r.width / 2),
        y: Math.round(r.top - stageRect.top + r.height / 2),
      };
    };

    setCoords((prev) => ({
      excel: getCenter(excelRef.current, prev.excel),
      wordCompany: getCenter(wordCompanyRef.current, prev.wordCompany),
      wordFio: getCenter(wordFioRef.current, prev.wordFio),
      wordService: getCenter(wordServiceRef.current, prev.wordService),
      wordSum: getCenter(wordSumRef.current, prev.wordSum),
      btnBold: getCenter(btnBoldRef.current, prev.btnBold),
      btnItalic: getCenter(btnItalicRef.current, prev.btnItalic),
      btnHighlight: getCenter(btnHighlightRef.current, prev.btnHighlight),
      btnGenerate: getCenter(btnGenerateRef.current, prev.btnGenerate),
      folder: getCenter(folderRef.current, prev.folder),
    }));
  }, []);

  const stage = useMemo(() => {
    if (time < 4.5) return 0;
    if (time < 10.5) return 1;
    if (time < 19.0) return 2;
    return 3;
  }, [time]);

  useEffect(() => {
    if (!open) return;
    setTime(0);
    setPlaying(true);
    lastFrameRef.current = null;
    const raf = requestAnimationFrame(() => measureTargets());
    window.addEventListener('resize', measureTargets);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', measureTargets);
    };
  }, [open, measureTargets]);

  // Переизмеряем координаты при смене главы (когда метки уже введены и изменили ширину текста)
  useEffect(() => {
    if (!open) return;
    const raf = requestAnimationFrame(() => measureTargets());
    return () => cancelAnimationFrame(raf);
  }, [open, stage, measureTargets]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === ' ') {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !playing) {
      lastFrameRef.current = null;
      return;
    }

    let rafId = 0;
    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const delta = (now - lastFrameRef.current) / 1000;
      lastFrameRef.current = now;

      setTime((prev) => {
        const next = prev + delta;
        if (next >= TOTAL_DURATION) {
          setPlaying(false);
          return TOTAL_DURATION;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [open, playing]);

  if (!open) return null;

  const visibleRowsCount =
    time < 0.5 ? 1 : Math.min(DEMO_ROWS.length, Math.floor((time - 0.2) / 0.75) + 1);

  const isGenerated = time >= 21.0;
  const isGenerating = time >= 19.6 && time < 21.0;
  const genPercent = isGenerating
    ? Math.min(100, Math.round(((time - 19.6) / 1.4) * 100))
    : isGenerated
      ? 100
      : 0;
  const showFolder = time >= 22.0;

  const activeRowIndex = time >= 24.4 ? 2 : time >= 22.8 ? 1 : 0;
  const activeRow = DEMO_ROWS[activeRowIndex];

  // Ввод {меток} в пустой шаблон (4.5s — 10.3s)
  const tagCompany = typedSlice('{Организация}', time, 4.7, 0.95);
  const tagInn = typedSlice('{ИНН}', time, 5.8, 0.55);
  const tagFio = typedSlice('{ФИО}', time, 6.5, 0.55);
  const tagService = typedSlice('{Услуга}', time, 7.2, 0.8);
  const tagSum = typedSlice('{Сумма}', time, 8.2, 0.75);
  const tagVat = typedSlice('{НДС}', time, 9.1, 0.65);

  // Пошаговый выбор конкретной {метки} -> применение стиля на ленте Word (10.5s — 19.0s)
  // 1) Выделяем {Сумма} (10.5..11.7s) -> клик «Жирный» (12.2..12.6s)
  // 2) Выделяем {ФИО} (13.3..14.4s) -> клик «Курсив» (14.9..15.3s)
  // 3) Выделяем {Организация} (16.0..17.1s) -> клик «Маркер» (17.6..18.0s)
  // 4) Клик «Сформировать DOCX / PDF» (19.3..19.7s)
  const clickingSelectSum = time >= 11.1 && time <= 11.5;
  const clickingBold = time >= 12.2 && time <= 12.65;
  const clickingSelectFio = time >= 13.9 && time <= 14.3;
  const clickingItalic = time >= 14.9 && time <= 15.35;
  const clickingSelectCompany = time >= 16.6 && time <= 17.0;
  const clickingHighlight = time >= 17.6 && time <= 18.05;
  const clickingGenerate = time >= 19.3 && time <= 19.75;

  const boldSumApplied = time >= 12.4;
  const italicFioApplied = time >= 15.1;
  const highlightCompanyApplied = time >= 17.8;

  let selectedDemoTag: SelectedDemoTag = 'none';
  if (!isGenerated) {
    if (time >= 11.2 && time < 13.9) {
      selectedDemoTag = 'sum';
    } else if (time >= 13.9 && time < 16.6) {
      selectedDemoTag = 'fio';
    } else if (time >= 16.6 && time < 19.2) {
      selectedDemoTag = 'company';
    }
  }

  // Точная траектория курсора: сначала клик по самой метке в тексте, потом по кнопке стиля
  let cursorTarget: TargetId = 'excel';
  if (time < 4.5) {
    cursorTarget = 'excel';
  } else if (time < 6.4) {
    cursorTarget = 'wordCompany';
  } else if (time < 7.1) {
    cursorTarget = 'wordFio';
  } else if (time < 8.1) {
    cursorTarget = 'wordService';
  } else if (time < 11.7) {
    cursorTarget = 'wordSum';
  } else if (time < 13.3) {
    cursorTarget = 'btnBold';
  } else if (time < 14.4) {
    cursorTarget = 'wordFio';
  } else if (time < 16.0) {
    cursorTarget = 'btnItalic';
  } else if (time < 17.1) {
    cursorTarget = 'wordCompany';
  } else if (time < 18.6) {
    cursorTarget = 'btnHighlight';
  } else if (time < 21.8) {
    cursorTarget = 'btnGenerate';
  } else {
    cursorTarget = 'folder';
  }

  const cursorPoint = coords[cursorTarget];
  const isClicking =
    clickingSelectSum ||
    clickingBold ||
    clickingSelectFio ||
    clickingItalic ||
    clickingSelectCompany ||
    clickingHighlight ||
    clickingGenerate;

  const ribbonSelectionLabel = isGenerated
    ? 'Итоговый документ без служебных рамок'
    : selectedDemoTag === 'sum'
      ? boldSumApplied
        ? 'Метка {Сумма} → Жирный'
        : 'Выделена метка {Сумма}'
      : selectedDemoTag === 'fio'
        ? italicFioApplied
          ? 'Метка {ФИО} → Курсив'
          : 'Выделена метка {ФИО}'
        : selectedDemoTag === 'company'
          ? highlightCompanyApplied
            ? 'Метка {Организация} → Маркер'
            : 'Выделена метка {Организация}'
          : 'Настройка шаблона Word';

  const stageCaption =
    stage === 0
      ? 'Шаг 1 · Подключаем таблицу Excel с реквизитами контрагентов и суммами'
      : stage === 1
        ? 'Шаг 2 · Вставляем простые {метки} в нужные места шаблона Word'
        : stage === 2
          ? selectedDemoTag === 'sum'
            ? 'Шаг 3 · Выделяем {Сумма} и делаем жирным — сумма в итоговом документе станет жирной'
            : selectedDemoTag === 'fio'
              ? 'Шаг 3 · Выделяем {ФИО} и задаём курсив — ФИО в договоре сохранит курсив'
              : 'Шаг 3 · Выделяем {Организация} и добавляем мягкий маркер — стиль перенесётся в итог'
          : showFolder
            ? 'Шаг 4 · Готово: 5 чистых договоров DOCX / PDF с сохранённым форматированием меток'
            : 'Шаг 4 · Нажимаем «Сформировать» — «Графа» локально подставляет строки из Excel';

  const handleRestart = () => {
    setTime(0);
    setPlaying(true);
  };

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    setTime(ratio * TOTAL_DURATION);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#040B12]/85"
      role="dialog"
      aria-modal="true"
      aria-label="Видео-демонстрация работы программы Графа"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[1160px] bg-[#0B1622] border border-[#1E3349] rounded-[18px] overflow-hidden shadow-[0_40px_100px_-15px_rgba(0,0,0,0.85)] flex flex-col max-h-[95vh]"
      >
        {/* Шапка плеера */}
        <div className="px-5 py-3.5 bg-[#06111B] border-b border-[#16293D] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-7 h-7 rounded-[6px] bg-[#0F996A] text-white flex items-center justify-center shrink-0">
              <FileSpreadsheet className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold text-white truncate">
                Как работает «Графа»: настройка {'{меток}'} в Word и готовые PDF
              </p>
              <p className="text-xs text-[#9FB2C8] truncate">{stageCaption}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть видео"
            className="p-2 rounded-[8px] text-[#9FB2C8] hover:text-white hover:bg-[#132538] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Основная сцена анимированного ролика */}
        <div className="relative bg-[#0E1A26] p-3 sm:p-5 overflow-hidden select-none">
          <div
            ref={stageRef}
            className="relative rounded-[12px] overflow-hidden border border-white/15 bg-[#131C26] shadow-2xl"
          >
            {/* Заголовок окна десктоп-программы ГРАФА */}
            <div className="px-4 py-2 bg-[#0F1822] border-b border-white/10 flex items-center justify-between text-xs text-white/80">
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-[3px] bg-[#0F996A] text-white flex items-center justify-center">
                  <FileSpreadsheet className="w-2.5 h-2.5" />
                </span>
                <span className="font-bold tracking-wider">ГРАФА</span>
                <span className="text-white/40">·</span>
                <span className="text-white/65 hidden sm:inline">
                  Реестр_клиентов_2026.xlsx → Договор_шаблон.docx
                </span>
              </div>
              <div className="flex items-center gap-3 text-white/50">
                <span>—</span>
                <span>□</span>
                <span>×</span>
              </div>
            </div>

            {/* Две половины: Excel слева, Word справа */}
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[430px] sm:min-h-[470px]">
              {/* Левая часть: Excel */}
              <div className="lg:col-span-6 bg-white border-b lg:border-b-0 lg:border-r border-[#CBD5E1] flex flex-col">
                <div className="bg-[#1E7145] text-white px-3.5 py-2 flex items-center justify-between text-xs">
                  <span className="font-medium">Реестр_клиентов_2026.xlsx</span>
                  <span className="font-semibold">Excel</span>
                </div>

                <div ref={excelRef} className="flex-1 text-[11.5px] sm:text-[12px] tabular-nums">
                  <div className="grid grid-cols-[24px_1.1fr_1.45fr_0.85fr] bg-[#F3F5F7] border-b border-[#CBD5E1] font-semibold text-[#334155]">
                    <div className="py-1.5 text-center border-r border-[#D5DCE4] text-[#64748B]">
                      1
                    </div>
                    <div className="px-2 py-1.5 border-r border-[#D5DCE4]">ФИО</div>
                    <div className="px-2 py-1.5 border-r border-[#D5DCE4]">Организация</div>
                    <div className="px-2 py-1.5 text-right">Сумма</div>
                  </div>

                  {DEMO_ROWS.map((row, idx) => {
                    const isVisible = idx < visibleRowsCount;
                    const isActive = isGenerated ? idx === activeRowIndex : idx === 0;
                    return (
                      <div
                        key={row.inn}
                        className={`grid grid-cols-[24px_1.1fr_1.45fr_0.85fr] border-b border-[#E2E8F0] transition-all duration-300 ${
                          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
                        } ${isActive ? 'bg-[#ECFDF5]' : 'bg-white'}`}
                      >
                        <div
                          className={`py-2 text-center border-r border-[#D5DCE4] text-[10.5px] ${
                            isActive
                              ? 'bg-[#1E7145] text-white font-semibold'
                              : 'bg-[#F3F5F7] text-[#64748B]'
                          }`}
                        >
                          {idx + 2}
                        </div>
                        <div className="px-2 py-2 border-r border-[#E2E8F0] font-medium text-[#0F172A] truncate">
                          {row.fio}
                        </div>
                        <div className="px-2 py-2 border-r border-[#E2E8F0] text-[#334155] truncate">
                          {row.company}
                        </div>
                        <div className="px-2 py-2 text-right font-mono font-semibold text-[#047857]">
                          {row.sum}
                        </div>
                      </div>
                    );
                  })}

                  <div className="grid grid-cols-[24px_1.1fr_1.45fr_0.85fr] bg-[#F8FAFC] border-b border-[#CBD5E1] font-bold text-[#0F172A]">
                    <div className="py-2 text-center border-r border-[#D5DCE4] bg-[#F3F5F7] text-[#64748B] font-normal text-[10.5px]">
                      7
                    </div>
                    <div className="px-2 py-2 border-r border-[#E2E8F0]">Итого</div>
                    <div className="px-2 py-2 border-r border-[#E2E8F0] font-normal text-[11px] text-[#64748B]">
                      Строк: {visibleRowsCount} из 5
                    </div>
                    <div className="px-2 py-2 text-right font-mono">514 000 ₽</div>
                  </div>
                </div>

                {/* Панель готовой папки файлов */}
                <div
                  ref={folderRef}
                  className={`border-t border-[#CBD5E1] bg-[#F8FAFC] p-3 transition-all duration-300 ${
                    showFolder ? 'opacity-100' : 'opacity-70'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A]">
                      <FolderCheck className="w-4 h-4 text-[#0F996A]" />
                      Папка вывода: C:\Графа\Готовые_договоры\
                    </span>
                    <span className="text-[11px] font-semibold text-[#0F996A] tabular-nums">
                      {showFolder ? '5 / 5 файлов · 0,4 сек' : 'Ожидание запуска...'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-1 text-[11px]">
                    {DEMO_ROWS.slice(0, 3).map((item, idx) => {
                      const ready = showFolder && time >= 22.1 + idx * 0.35;
                      return (
                        <div
                          key={item.file}
                          className={`flex items-center justify-between px-2.5 py-1 rounded-[5px] border transition-all duration-200 ${
                            ready
                              ? 'bg-[#ECFDF5] border-[#0F996A]/40 text-[#065F46]'
                              : 'bg-white border-[#E2E8F0] text-[#94A3B8]'
                          }`}
                        >
                          <span className="font-mono truncate">{item.file}</span>
                          {ready ? (
                            <span className="inline-flex items-center gap-1 font-semibold text-[#0F996A] shrink-0">
                              <Check className="w-3.5 h-3.5" />
                              PDF
                            </span>
                          ) : (
                            <span>—</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Правая часть: Word */}
              <div className="lg:col-span-6 bg-[#EDF2F7] flex flex-col">
                <div className="bg-[#2357A0] text-white px-3.5 py-2 flex items-center justify-between text-xs">
                  <span className="font-medium">
                    {isGenerated ? `Готовый договор (${activeRow.company})` : 'Договор_шаблон.docx'}
                  </span>
                  <span className="font-semibold">Word</span>
                </div>

                {/* Лента форматирования Word с индикатором активной выбранной {метки} */}
                <div className="bg-[#F3F5F7] border-b border-[#D5DCE4] px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
                  <div className="flex items-center gap-2">
                    <span
                      ref={btnBoldRef}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[5px] border transition-all duration-150 ${
                        selectedDemoTag === 'sum' && boldSumApplied
                          ? 'bg-[#2357A0] border-[#2357A0] text-white font-semibold'
                          : 'bg-white border-[#CBD5E1] text-[#334155]'
                      } ${clickingBold ? 'scale-90 ring-2 ring-[#D97706]' : ''}`}
                    >
                      <Bold className="w-3.5 h-3.5" />
                      Жирный
                    </span>
                    <span
                      ref={btnItalicRef}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[5px] border transition-all duration-150 ${
                        selectedDemoTag === 'fio' && italicFioApplied
                          ? 'bg-[#2357A0] border-[#2357A0] text-white font-semibold'
                          : 'bg-white border-[#CBD5E1] text-[#334155]'
                      } ${clickingItalic ? 'scale-90 ring-2 ring-[#D97706]' : ''}`}
                    >
                      <Italic className="w-3.5 h-3.5" />
                      Курсив
                    </span>
                    <span
                      ref={btnHighlightRef}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[5px] border transition-all duration-150 ${
                        selectedDemoTag === 'company' && highlightCompanyApplied
                          ? 'bg-[#FEFCE8] border-[#D97706] text-[#92400E] font-semibold'
                          : 'bg-white border-[#CBD5E1] text-[#334155]'
                      } ${clickingHighlight ? 'scale-90 ring-2 ring-[#D97706]' : ''}`}
                    >
                      Маркер
                    </span>
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded-[5px] font-medium text-[11px] ${
                      selectedDemoTag !== 'none'
                        ? 'bg-[#FEF3C7] text-[#92400E] border border-[#D97706]/45'
                        : isGenerated
                          ? 'bg-[#ECFDF5] text-[#065F46] border border-[#0F996A]/35'
                          : 'text-[#475569]'
                    }`}
                  >
                    {ribbonSelectionLabel}
                  </span>
                </div>

                {/* Лист Word A4 */}
                <div className="flex-1 p-4 flex flex-col justify-between">
                  <div className="bg-white border border-[#DCE3EC] rounded-[4px] shadow-sm p-5 flex-1 flex flex-col justify-between text-[12.5px] sm:text-[13px] text-[#1E293B] leading-[1.7]">
                    <div className="space-y-3">
                      <p className="text-center font-extrabold tracking-wide text-[#0F172A] text-sm">
                        ДОГОВОР ОКАЗАНИЯ УСЛУГ №{' '}
                        {isGenerated ? `14${activeRowIndex + 2}/26` : '{Номер}'}
                      </p>

                      <p>
                        {/* {Организация} — кликаем и добавляем мягкий маркер */}
                        <span ref={wordCompanyRef}>
                          {isGenerated ? (
                            <span
                              className={`rounded-[3px] transition-all ${
                                highlightCompanyApplied
                                  ? 'px-1 bg-[#FEFCE8] text-[#0F172A]'
                                  : 'text-[#0F172A]'
                              }`}
                            >
                              {activeRow.company}
                            </span>
                          ) : tagCompany ? (
                            <span
                              className={`px-1.5 py-[0.5px] rounded-[3px] font-mono transition-all ${
                                highlightCompanyApplied
                                  ? 'bg-[#FEFCE8] text-[#0F172A] border border-[#D97706]/50'
                                  : 'bg-[#F1F5F9] text-[#334155] border border-dashed border-[#CBD5E1]'
                              } ${
                                selectedDemoTag === 'company'
                                  ? 'ring-2 ring-[#D97706] ring-offset-1 bg-[#FEF9C3]'
                                  : ''
                              }`}
                            >
                              {tagCompany}
                            </span>
                          ) : (
                            <span className="text-[#94A3B8]">___________________</span>
                          )}
                        </span>{' '}
                        (ИНН{' '}
                        {isGenerated ? (
                          <span className="text-[11.5px] px-1 border border-[#CBD5E1] rounded-[3px] text-[#334155] tabular-nums">
                            {activeRow.inn}
                          </span>
                        ) : tagInn ? (
                          <span className="text-[11.5px] px-1 py-[0.5px] rounded-[3px] bg-[#F1F5F9] border border-[#CBD5E1] font-mono text-[#475569]">
                            {tagInn}
                          </span>
                        ) : (
                          <span className="text-[#94A3B8]">__________</span>
                        )}
                        ), в лице руководителя{' '}
                        {/* {ФИО} — кликаем и делаем курсивом */}
                        <span ref={wordFioRef}>
                          {isGenerated ? (
                            <span
                              className={`text-[#0F172A] ${italicFioApplied ? 'italic' : ''}`}
                            >
                              {activeRow.fio}
                            </span>
                          ) : tagFio ? (
                            <span
                              className={`px-1.5 py-[0.5px] rounded-[3px] font-mono transition-all ${
                                selectedDemoTag === 'fio'
                                  ? 'bg-[#FEF9C3] border border-[#D97706] text-[#0F172A] ring-2 ring-[#D97706] ring-offset-1'
                                  : 'bg-[#F1F5F9] border border-dashed border-[#CBD5E1] text-[#334155]'
                              } ${italicFioApplied ? 'italic' : ''}`}
                            >
                              {tagFio}
                            </span>
                          ) : (
                            <span className="text-[#94A3B8]">_____________</span>
                          )}
                        </span>
                        , и ООО «Вектор» заключили настоящий договор:
                      </p>

                      <p className="text-[#334155]">
                        <strong>1. Предмет:</strong> Исполнитель обязуется выполнить работы:{' '}
                        <span ref={wordServiceRef}>
                          {isGenerated ? (
                            <span className="text-[#0F172A]">{activeRow.service}</span>
                          ) : tagService ? (
                            <span className="px-1.5 py-[0.5px] rounded-[3px] bg-[#F1F5F9] border border-dashed border-[#CBD5E1] font-mono text-[#334155]">
                              {tagService}
                            </span>
                          ) : (
                            <span className="text-[#94A3B8]">_______________________</span>
                          )}
                        </span>
                        .
                      </p>

                      <p className="text-[#334155]">
                        <strong>2. Стоимость:</strong> Цена по договору составляет{' '}
                        {/* {Сумма} — кликаем и делаем жирным */}
                        <span ref={wordSumRef}>
                          {isGenerated ? (
                            <span
                              className={`tabular-nums text-[#0F172A] ${
                                boldSumApplied ? 'font-bold' : 'font-normal'
                              }`}
                            >
                              {activeRow.sum}
                            </span>
                          ) : tagSum ? (
                            <span
                              className={`px-1.5 py-[0.5px] rounded-[3px] font-mono transition-all ${
                                selectedDemoTag === 'sum'
                                  ? 'bg-[#FEF9C3] border border-[#D97706] text-[#0F172A] ring-2 ring-[#D97706] ring-offset-1'
                                  : 'bg-[#F1F5F9] border border-dashed border-[#CBD5E1] text-[#334155]'
                              } ${boldSumApplied ? 'font-bold text-[#0F172A]' : 'font-normal'}`}
                            >
                              {tagSum}
                            </span>
                          ) : (
                            <span className="text-[#94A3B8]">___________</span>
                          )}
                        </span>{' '}
                        (в т.ч. НДС 22% —{' '}
                        {isGenerated ? (
                          <span className="font-bold text-[#0F172A] tabular-nums">
                            {activeRow.vat}
                          </span>
                        ) : tagVat ? (
                          <span className="px-1.5 py-[0.5px] rounded-[3px] bg-[#F1F5F9] border border-dashed border-[#CBD5E1] font-mono text-[#334155]">
                            {tagVat}
                          </span>
                        ) : (
                          <span className="text-[#94A3B8]">_______</span>
                        )}
                        ).
                      </p>

                      {/* Подсказка наследования стилей после генерации */}
                      {isGenerated && (
                        <div className="pt-2 border-t border-[#E2E8F0] flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#475569]">
                          <span>
                            <strong>{activeRow.sum}</strong> — жирный от {'{Сумма}'}
                          </span>
                          <span>
                            <em>{activeRow.fio}</em> — курсив от {'{ФИО}'}
                          </span>
                          <span>
                            <span className="px-1 bg-[#FEFCE8] text-[#0F172A] rounded-[2px]">
                              {activeRow.company}
                            </span>{' '}
                            — маркер от {'{Организация}'}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Кнопка запуска / индикатор генерации внутри Word */}
                    <div className="pt-4 space-y-2">
                      {isGenerating && (
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-[11px] font-semibold text-[#0F996A] tabular-nums">
                            <span>Локальная генерация 5 документов...</span>
                            <span>{genPercent}%</span>
                          </div>
                          <div className="h-2 rounded-full bg-[#E2E8F0] overflow-hidden">
                            <div
                              className="h-full bg-[#0F996A] transition-all duration-75"
                              style={{ width: `${genPercent}%` }}
                            />
                          </div>
                        </div>
                      )}

                      <div className="flex justify-center">
                        <div
                          ref={btnGenerateRef}
                          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-[8px] text-xs sm:text-sm font-semibold text-white transition-all duration-150 ${
                            isGenerated ? 'bg-[#0C835A]' : 'bg-[#0F996A]'
                          } ${clickingGenerate ? 'scale-95 ring-4 ring-[#F59E0B]/60' : ''}`}
                        >
                          <FileCheck2 className="w-4 h-4" />
                          {isGenerated
                            ? 'Сформировано 5 файлов DOCX / PDF'
                            : 'Сформировать DOCX / PDF (5 шт.)'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Точный анимированный курсор — кликает сначала по {метке}, затем по кнопке стиля */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-30 transition-all duration-400 ease-out hidden sm:block"
              style={{
                left: `${cursorPoint.x}px`,
                top: `${cursorPoint.y}px`,
              }}
            >
              {isClicking && (
                <span className="absolute -left-3 -top-3 w-6 h-6 rounded-full border-2 border-[#D97706] bg-[#D97706]/25 animate-ping" />
              )}
              <svg
                width="20"
                height="22"
                viewBox="0 0 20 22"
                fill="none"
                className="-translate-x-[2px] -translate-y-[2px]"
              >
                <path
                  d="M2 2L17 11.2L10.2 12.6L7.4 19.5L2 2Z"
                  fill="#06111B"
                  stroke="white"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Панель управления плеером + главы + переход в обучение */}
        <div className="px-5 py-4 bg-[#06111B] border-t border-[#16293D] space-y-3.5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (time >= TOTAL_DURATION) {
                  handleRestart();
                } else {
                  setPlaying((p) => !p);
                }
              }}
              aria-label={playing ? 'Пауза' : 'Воспроизвести'}
              className="w-9 h-9 rounded-[8px] bg-[#0F996A] hover:bg-[#0D865C] text-white flex items-center justify-center transition-colors shrink-0"
            >
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>

            <button
              type="button"
              onClick={handleRestart}
              aria-label="Смотреть сначала"
              title="Смотреть сначала"
              className="w-9 h-9 rounded-[8px] bg-[#102234] hover:bg-[#173049] text-[#CBD5E1] hover:text-white flex items-center justify-center transition-colors shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <div
              onClick={handleScrub}
              role="slider"
              aria-label="Шкала воспроизведения"
              aria-valuemin={0}
              aria-valuemax={TOTAL_DURATION}
              aria-valuenow={Math.round(time)}
              tabIndex={0}
              className="flex-1 h-2.5 rounded-full bg-[#16293D] cursor-pointer overflow-hidden relative"
            >
              <div
                className="h-full bg-[#0F996A] transition-[width] duration-75"
                style={{ width: `${(time / TOTAL_DURATION) * 100}%` }}
              />
            </div>

            <span className="text-xs font-mono text-[#9FB2C8] tabular-nums shrink-0">
              {formatSec(time)} / {formatSec(TOTAL_DURATION)}
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    setTime(ch.start);
                    setPlaying(true);
                  }}
                  className={`px-2.5 py-1.5 rounded-[6px] text-xs transition-colors whitespace-nowrap ${
                    stage === ch.id
                      ? 'bg-[#0F996A]/20 text-[#34D399] border border-[#0F996A]/50 font-semibold'
                      : 'bg-[#102234] text-[#9FB2C8] border border-transparent hover:text-white'
                  }`}
                >
                  {ch.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onTryInteractive();
                }}
                className="btn-grafa-green px-4 py-2 rounded-[8px] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                Попробовать в «Обучении»
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestDemo();
                }}
                className="btn-grafa-dark-outline px-4 py-2 rounded-[8px] text-xs sm:text-sm font-medium whitespace-nowrap"
              >
                Заказать показ
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
