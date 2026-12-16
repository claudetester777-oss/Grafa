import React, { useEffect, useState } from 'react';
import {
  AlignLeft,
  ArrowRight,
  Bold,
  Check,
  ClipboardCopy,
  Download,
  Eye,
  EyeOff,
  FileCheck2,
  FileText,
  FolderArchive,
  Italic,
  Loader2,
  Plus,
  RotateCcw,
  Table2,
  Underline,
} from 'lucide-react';
import {
  downloadAllZipArchive,
  downloadDocxDocument,
  downloadPdfDocument,
} from '../utils/documentExport';

interface TableRow {
  id: number;
  fio: string;
  company: string;
  inn: string;
  service: string;
  sum: string;
  date: string;
  docNumber: string;
  term: string;
  city: string;
}

type TemplateKey = 'contract' | 'act' | 'consent';
type OutlineStyle = 'solid' | 'dashed' | 'none';
type WordViewMode = 'result' | 'template';
type PlaceholderGroup = 'all' | 'company' | 'fio' | 'sum' | 'service' | 'meta';

interface FieldStyleConfig {
  bold: boolean;
  italic: boolean;
  underline: boolean;
  fontSize: number; // 12 | 13.5 | 15.5
  textColor: string;
  bgColor: string;
  outlineStyle: OutlineStyle;
  outlineColor: string;
}

const PLAIN_STYLE: FieldStyleConfig = {
  bold: false,
  italic: false,
  underline: false,
  fontSize: 13.5,
  textColor: '#0F172A',
  bgColor: 'transparent',
  outlineStyle: 'none',
  outlineColor: '#94A3B8',
};

function createInitialStyles(): Record<Exclude<PlaceholderGroup, 'all'>, FieldStyleConfig> {
  return {
    company: { ...PLAIN_STYLE },
    fio: { ...PLAIN_STYLE },
    sum: { ...PLAIN_STYLE, bold: true },
    service: { ...PLAIN_STYLE },
    meta: {
      ...PLAIN_STYLE,
      fontSize: 12,
      textColor: '#334155',
      outlineStyle: 'solid',
      outlineColor: '#CBD5E1',
    },
  };
}

const PLACEHOLDER_TARGETS: {
  id: PlaceholderGroup;
  label: string;
}[] = [
  { id: 'all', label: 'Все {метки}' },
  { id: 'company', label: '{Организация}' },
  { id: 'fio', label: '{ФИО}' },
  { id: 'sum', label: '{Сумма}' },
  { id: 'service', label: '{Услуга}' },
  { id: 'meta', label: '{Дата / ИНН}' },
];

const TEXT_COLOR_OPTIONS = [
  { label: 'Чёрный', value: '#0F172A' },
  { label: 'Серый графит', value: '#334155' },
  { label: 'Изумрудный', value: '#065F46' },
  { label: 'Синий', value: '#1D4ED8' },
  { label: 'Бордовый', value: '#9F1239' },
];

const BG_COLOR_OPTIONS = [
  { label: 'Без заливки', value: 'transparent' },
  { label: 'Бледно-зелёный', value: '#ECFDF5' },
  { label: 'Бледно-голубой', value: '#EFF6FF' },
  { label: 'Бледно-жёлтый', value: '#FEFCE8' },
];

const OUTLINE_COLOR_OPTIONS = [
  { label: 'Спокойный серый', value: '#CBD5E1' },
  { label: 'Зелёный контур', value: '#0F996A' },
  { label: 'Синий контур', value: '#2563EB' },
  { label: 'Янтарный контур', value: '#D97706' },
];

const INITIAL_ROWS: TableRow[] = [
  {
    id: 1,
    fio: 'Иванов А. А.',
    company: 'ООО «Северная Логистика»',
    inn: '7707412890',
    service: 'Поставка оборудования',
    sum: '120 000 ₽',
    date: '14.12.2026',
    docNumber: '142/26',
    term: '10 раб. дней',
    city: 'Москва',
  },
  {
    id: 2,
    fio: 'Петрова Е. В.',
    company: 'ИП Петрова Е. В.',
    inn: '5001092837',
    service: 'Кадровый аудит',
    sum: '85 000 ₽',
    date: '15.12.2026',
    docNumber: '143/26',
    term: '7 раб. дней',
    city: 'Москва',
  },
  {
    id: 3,
    fio: 'Смирнов Д. С.',
    company: 'ООО «СтройПроект»',
    inn: '7728391045',
    service: 'Сметная документация',
    sum: '150 000 ₽',
    date: '16.12.2026',
    docNumber: '144/26',
    term: '14 раб. дней',
    city: 'Санкт-Петербург',
  },
  {
    id: 4,
    fio: 'Орлова М. П.',
    company: 'АО «ТехноПром»',
    inn: '7810445219',
    service: 'Сопровождение поставок',
    sum: '64 000 ₽',
    date: '18.12.2026',
    docNumber: '145/26',
    term: '5 раб. дней',
    city: 'Казань',
  },
  {
    id: 5,
    fio: 'Волков С. Н.',
    company: 'ООО «Вектор»',
    inn: '7704318920',
    service: 'Внедрение учёта',
    sum: '95 000 ₽',
    date: '20.12.2026',
    docNumber: '146/26',
    term: '10 раб. дней',
    city: 'Москва',
  },
];

function parseNumericSum(value: string): number {
  const digits = value.replace(/[^\d]/g, '');
  return digits ? Number(digits) : 0;
}

function formatVat(sumStr: string): string {
  const num = parseNumericSum(sumStr);
  const vat = Math.round((num * 22) / 122);
  return `${vat.toLocaleString('ru-RU')} ₽`;
}

interface InteractivePreviewProps {
  initialTemplate?: TemplateKey;
  onRequestDemoWithContext: (note: string) => void;
}

export function InteractivePreview({
  initialTemplate = 'contract',
  onRequestDemoWithContext,
}: InteractivePreviewProps) {
  const [rows, setRows] = useState<TableRow[]>(INITIAL_ROWS);
  const [selectedId, setSelectedId] = useState<number>(1);
  const [template, setTemplate] = useState<TemplateKey>(initialTemplate);
  const [pdfGenerated, setPdfGenerated] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<WordViewMode>('template');
  const [cleanResultView, setCleanResultView] = useState<boolean>(true);
  const [activeTarget, setActiveTarget] = useState<PlaceholderGroup>('sum');
  const [downloadingFormat, setDownloadingFormat] = useState<'docx' | 'pdf' | 'zip' | null>(null);
  const [lastDownloadedFile, setLastDownloadedFile] = useState<string | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [groupStyles, setGroupStyles] = useState<
    Record<Exclude<PlaceholderGroup, 'all'>, FieldStyleConfig>
  >(() => createInitialStyles());

  useEffect(() => {
    setTemplate(initialTemplate);
    setViewMode('template');
    setPdfGenerated(false);
    setLastDownloadedFile(null);
    setDownloadError(null);
  }, [initialTemplate]);

  const activeRow = rows.find((r) => r.id === selectedId) || rows[0];
  const activeIndex = rows.findIndex((r) => r.id === activeRow.id);
  const totalSum = rows.reduce((acc, row) => acc + parseNumericSum(row.sum), 0);
  const formattedTotal = `${totalSum.toLocaleString('ru-RU')} ₽`;
  const activeVat = formatVat(activeRow.sum);

  const inspectedGroup: Exclude<PlaceholderGroup, 'all'> =
    activeTarget === 'all' ? 'company' : activeTarget;
  const currentToolbarStyle = groupStyles[inspectedGroup];

  const updateStyle = (patch: Partial<FieldStyleConfig>) => {
    setGroupStyles((prev) => {
      if (activeTarget === 'all') {
        return {
          company: { ...prev.company, ...patch },
          fio: { ...prev.fio, ...patch },
          sum: { ...prev.sum, ...patch },
          service: { ...prev.service, ...patch },
          meta: { ...prev.meta, ...patch },
        };
      }
      return {
        ...prev,
        [activeTarget]: { ...prev[activeTarget], ...patch },
      };
    });
  };

  const handleCellChange = (id: number, field: keyof TableRow, value: string) => {
    setRows((prev) => prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
    setPdfGenerated(false);
  };

  const handleAddRow = () => {
    if (rows.length >= 9) return;
    const newId = Math.max(...rows.map((r) => r.id), 0) + 1;
    const newRow: TableRow = {
      id: newId,
      fio: 'Козлова Т. И.',
      company: 'ООО «Альфа-Сервис»',
      inn: '7715883401',
      service: 'Консультации по учёту',
      sum: '72 000 ₽',
      date: '22.12.2026',
      docNumber: `${141 + rows.length + 1}/26`,
      term: '7 раб. дней',
      city: 'Москва',
    };
    setRows((prev) => [...prev, newRow]);
    setSelectedId(newId);
    setPdfGenerated(false);
  };

  const handleReset = () => {
    setRows(INITIAL_ROWS);
    setSelectedId(1);
    setViewMode('template');
    setPdfGenerated(false);
    setLastDownloadedFile(null);
    setDownloadError(null);
  };

  const handleDownloadFile = async (format: 'docx' | 'pdf' | 'zip') => {
    if (downloadingFormat) return;
    setDownloadingFormat(format);
    setDownloadError(null);
    try {
      setViewMode('result');
      setPdfGenerated(true);
      const filename =
        format === 'docx'
          ? await downloadDocxDocument(activeRow, template, groupStyles, activeVat)
          : format === 'pdf'
            ? await downloadPdfDocument(activeRow, template, groupStyles, activeVat)
            : await downloadAllZipArchive(rows, template, groupStyles, formatVat);
      setLastDownloadedFile(filename);
    } catch {
      setDownloadError('Не удалось сформировать файл. Попробуйте ещё раз.');
    } finally {
      setDownloadingFormat(null);
    }
  };

  const getStyleCss = (
    style: FieldStyleConfig,
    options?: {
      isTemplateMode?: boolean;
      isCleanResult?: boolean;
      isSelected?: boolean;
    }
  ): React.CSSProperties => {
    const hasExplicitBg = style.bgColor !== 'transparent';
    const hasExplicitOutline = style.outlineStyle !== 'none';

    let backgroundColor = style.bgColor;
    let border: string = hasExplicitOutline
      ? `1px ${style.outlineStyle} ${style.outlineColor}`
      : 'none';

    if (options?.isCleanResult) {
      // В режиме «Как на печати» показываем строго те стили, которые задал пользователь — без служебных рамок
      return {
        fontWeight: style.bold ? 700 : 400,
        fontStyle: style.italic ? 'italic' : 'normal',
        textDecoration: style.underline ? 'underline' : 'none',
        fontSize: `${style.fontSize}px`,
        color: style.textColor,
        backgroundColor: hasExplicitBg ? style.bgColor : 'transparent',
        border,
        padding: hasExplicitBg || hasExplicitOutline ? '0 4px' : '0',
      };
    }

    if (options?.isTemplateMode) {
      if (!hasExplicitBg) {
        backgroundColor = options.isSelected ? '#FEF9C3' : '#F1F5F9';
      }
      if (!hasExplicitOutline) {
        border = options.isSelected ? '1px solid #D97706' : '1px dashed #CBD5E1';
      }
    } else if (!hasExplicitBg) {
      backgroundColor = options?.isSelected ? '#FEF9C3' : '#ECFDF5';
    }

    return {
      fontWeight: style.bold ? 700 : 400,
      fontStyle: style.italic ? 'italic' : 'normal',
      textDecoration: style.underline ? 'underline' : 'none',
      fontSize: `${style.fontSize}px`,
      color: style.textColor,
      backgroundColor,
      border,
      padding: '0 4px',
    };
  };

  const renderField = (
    value: string,
    tagName: string,
    group: Exclude<PlaceholderGroup, 'all'>
  ) => {
    const clean = value.trim();
    const style = groupStyles[group];
    const isExplicitlySelected = activeTarget === group;
    const isTemplate = viewMode === 'template';
    const isCleanResult = viewMode === 'result' && cleanResultView;
    const displayText = isTemplate ? `{${tagName}}` : clean || `{${tagName}}`;

    return (
      <button
        type="button"
        onClick={() => setActiveTarget(group)}
        title={`Нажмите, чтобы настроить стиль метки {${tagName}}`}
        style={getStyleCss(style, {
          isTemplateMode: isTemplate,
          isCleanResult,
          isSelected: isExplicitlySelected,
        })}
        className={`relative inline rounded-[3px] leading-[1.4] transition-colors duration-150 cursor-pointer align-baseline ${
          isTemplate ? 'font-mono' : ''
        } ${
          isCleanResult
            ? 'hover:bg-[#F1F5F9]'
            : isExplicitlySelected
              ? 'ring-1 ring-[#D97706]/70 ring-offset-1'
              : activeTarget === 'all'
                ? 'ring-1 ring-[#2357A0]/35'
                : 'hover:ring-1 hover:ring-[#94A3B8]/60'
        }`}
      >
        {displayText}
      </button>
    );
  };

  const samplePreviewValue =
    inspectedGroup === 'fio'
      ? activeRow.fio
      : inspectedGroup === 'sum'
        ? activeRow.sum
        : inspectedGroup === 'service'
          ? activeRow.service
          : inspectedGroup === 'meta'
            ? activeRow.date
            : activeRow.company;

  const samplePreviewTag =
    inspectedGroup === 'fio'
      ? '{ФИО}'
      : inspectedGroup === 'sum'
        ? '{Сумма}'
        : inspectedGroup === 'service'
          ? '{Услуга}'
          : inspectedGroup === 'meta'
            ? '{Дата}'
            : '{Организация}';

  const activeTargetLabel =
    PLACEHOLDER_TARGETS.find((t) => t.id === activeTarget)?.label || '{Организация}';

  const docTitle =
    template === 'act'
      ? 'АКТ СДАЧИ-ПРИЁМКИ РАБОТ'
      : template === 'consent'
        ? 'СОГЛАСИЕ НА ОБРАБОТКУ ПДН'
        : 'ДОГОВОР ОКАЗАНИЯ УСЛУГ';

  const wordWindowTitle =
    template === 'act'
      ? 'Акт — Word'
      : template === 'consent'
        ? 'Согласие — Word'
        : 'Договор — Word';

  const emptyRowsCount = Math.max(4, 10 - rows.length);

  return (
    <div className="w-full">
      {/* Полноширинный тёмный корпус окна тренажёра */}
      <div className="rounded-[18px] bg-[#17212B] p-2 sm:p-2.5 border border-white/15 shadow-[0_32px_80px_-14px_rgba(0,0,0,0.85)]">
        <div className="rounded-[12px] overflow-hidden bg-[#E5E9EF] grid grid-cols-1 xl:grid-cols-12 border border-black/30">
          {/* ЛЕВАЯ ЧАСТЬ (6/12 на XL) — Чёткий необрезанный Microsoft Excel */}
          <div className="xl:col-span-6 flex flex-col bg-white border-b xl:border-b-0 xl:border-r border-[#CBD5E1]">
            {/* Зелёная шапка Excel */}
            <div className="bg-[#1E7145] text-white px-4 pt-2.5 pb-1.5 select-none">
              <div className="flex items-center justify-between text-xs sm:text-[13px]">
                <span className="font-medium text-white/90">Реестр_контрагентов_2026.xlsx</span>
                <span className="font-semibold tracking-wide">Excel</span>
                <div className="flex items-center gap-3 text-white/75 text-sm">
                  <span>—</span>
                  <span>□</span>
                  <span>×</span>
                </div>
              </div>
              <div className="flex items-center gap-4 mt-2 text-xs text-white/85">
                <span>Файл</span>
                <span className="bg-white text-[#1E7145] font-semibold px-3 py-1 rounded-t-[4px]">
                  Главная
                </span>
                <span>Вставка</span>
                <span>Разметка</span>
                <span>Данные</span>
                <span className="hidden sm:inline">Вид</span>
              </div>
            </div>

            {/* Компактная светлая лента Excel */}
            <div className="bg-[#F3F5F7] border-b border-[#D5DCE4] px-4 py-2.5 flex items-center justify-between gap-2 text-[#475569]">
              <div className="flex items-center gap-2.5 text-xs">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white border border-[#D5DCE4] text-[#334155]">
                  <ClipboardCopy className="w-3.5 h-3.5 text-[#1E7145]" />
                  <span className="hidden sm:inline">Вставить</span>
                </span>
                <span className="text-[#CBD5E1]">|</span>
                <span className="inline-flex items-center gap-2 text-[#334155]">
                  <Bold className="w-3.5 h-3.5" />
                  <Italic className="w-3.5 h-3.5" />
                  <Underline className="w-3.5 h-3.5" />
                </span>
                <span className="text-[#CBD5E1]">|</span>
                <AlignLeft className="w-3.5 h-3.5" />
                <Table2 className="w-3.5 h-3.5 text-[#1E7145]" />
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleAddRow}
                  disabled={rows.length >= 9}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] bg-white border border-[#CBD5E1] hover:border-[#1E7145] text-xs font-medium text-[#0F172A] disabled:opacity-40 transition-colors whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5 text-[#1E7145]" />
                  Добавить строку
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  title="Сбросить таблицу"
                  className="p-1.5 rounded-[6px] bg-white border border-[#CBD5E1] hover:border-[#0F172A] text-[#475569] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Строка формул */}
            <div className="bg-white border-b border-[#D5DCE4] px-4 py-2 flex items-center gap-3 text-xs sm:text-[13px] font-mono text-[#334155]">
              <span className="px-2 py-0.5 bg-[#F8FAFC] border border-[#DCE3EC] rounded-[4px] font-semibold text-[#0F172A]">
                B{activeIndex + 2}
              </span>
              <span className="italic font-serif text-[#94A3B8] text-sm">fx</span>
              <span className="truncate text-[#0F172A]">
                {activeRow.company} · ИНН {activeRow.inn} · от {activeRow.date} · {activeRow.sum}
              </span>
            </div>

            {/* Таблица Excel — все 5 столбцов A–E полностью видны без обрезания */}
            <div className="flex-1 overflow-x-auto bg-white">
              <table className="w-full min-w-[610px] xl:min-w-0 table-fixed border-collapse text-left text-[12.5px] tabular-nums">
                <colgroup>
                  <col className="w-7" />
                  <col className="w-[16%]" />
                  <col className="w-[27%]" />
                  <col className="w-[15.5%]" />
                  <col className="w-[25.5%]" />
                  <col className="w-[16%]" />
                </colgroup>
                <thead>
                  <tr className="bg-[#F3F5F7] text-[#475569] text-[11px] border-b border-[#CBD5E1] select-none">
                    <th className="py-1.5 text-center border-r border-[#D5DCE4] font-normal" />
                    <th className="py-1.5 px-2 border-r border-[#D5DCE4] text-center font-medium">A</th>
                    <th className="py-1.5 px-2 border-r border-[#D5DCE4] text-center font-medium">B</th>
                    <th className="py-1.5 px-2 border-r border-[#D5DCE4] text-center font-medium">C</th>
                    <th className="py-1.5 px-2 border-r border-[#D5DCE4] text-center font-medium">D</th>
                    <th className="py-1.5 px-2 text-center font-medium">E</th>
                  </tr>
                  <tr className="bg-[#F8FAFC] text-[#334155] border-b border-[#CBD5E1] font-semibold text-[12px]">
                    <td className="py-2 text-center bg-[#F3F5F7] text-[#64748B] border-r border-[#D5DCE4] text-[11px] font-normal">
                      1
                    </td>
                    <td className="py-2 px-2 border-r border-[#D5DCE4]">ФИО</td>
                    <td className="py-2 px-2 border-r border-[#D5DCE4]">Организация</td>
                    <td className="py-2 px-2 border-r border-[#D5DCE4]">ИНН</td>
                    <td className="py-2 px-2 border-r border-[#D5DCE4]">Услуга</td>
                    <td className="py-2 px-2 text-right">Сумма</td>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, idx) => {
                    const isSelected = row.id === activeRow.id;
                    return (
                      <tr
                        key={row.id}
                        onClick={() => setSelectedId(row.id)}
                        className={`border-b border-[#E2E8F0] cursor-pointer transition-colors ${
                          isSelected ? 'bg-[#ECFDF5]' : 'hover:bg-[#F8FAFC]'
                        }`}
                      >
                        <td
                          className={`py-2.5 text-center border-r border-[#D5DCE4] text-xs select-none ${
                            isSelected
                              ? 'bg-[#1E7145] text-white font-semibold'
                              : 'bg-[#F3F5F7] text-[#64748B]'
                          }`}
                        >
                          {idx + 2}
                        </td>
                        <td
                          className={`p-0 border-r border-[#E2E8F0] ${
                            isSelected ? 'ring-2 ring-inset ring-[#1E7145]' : ''
                          }`}
                        >
                          <input
                            type="text"
                            value={row.fio}
                            aria-label={`ФИО строка ${idx + 1}`}
                            onChange={(e) => handleCellChange(row.id, 'fio', e.target.value)}
                            className="w-full bg-transparent px-2 py-2.5 text-[12px] font-medium text-[#0F172A] focus:bg-white focus:outline-none"
                          />
                        </td>
                        <td className="p-0 border-r border-[#E2E8F0]">
                          <input
                            type="text"
                            value={row.company}
                            aria-label={`Организация строка ${idx + 1}`}
                            onChange={(e) => handleCellChange(row.id, 'company', e.target.value)}
                            className="w-full bg-transparent px-2 py-2.5 text-[12px] text-[#334155] focus:bg-white focus:outline-none"
                          />
                        </td>
                        <td className="p-0 border-r border-[#E2E8F0]">
                          <input
                            type="text"
                            value={row.inn}
                            aria-label={`ИНН строка ${idx + 1}`}
                            onChange={(e) => handleCellChange(row.id, 'inn', e.target.value)}
                            className="w-full bg-transparent px-2 py-2.5 font-mono text-[11.5px] text-[#475569] focus:bg-white focus:outline-none"
                          />
                        </td>
                        <td className="p-0 border-r border-[#E2E8F0]">
                          <input
                            type="text"
                            value={row.service}
                            aria-label={`Услуга строка ${idx + 1}`}
                            onChange={(e) => handleCellChange(row.id, 'service', e.target.value)}
                            className="w-full bg-transparent px-2 py-2.5 text-[12px] text-[#334155] focus:bg-white focus:outline-none"
                          />
                        </td>
                        <td className="p-0">
                          <input
                            type="text"
                            value={row.sum}
                            aria-label={`Сумма строка ${idx + 1}`}
                            onChange={(e) => handleCellChange(row.id, 'sum', e.target.value)}
                            className="w-full bg-transparent px-2 py-2.5 text-right font-mono text-[12px] text-[#047857] font-semibold focus:bg-white focus:outline-none"
                          />
                        </td>
                      </tr>
                    );
                  })}

                  {/* Динамическая строка ИТОГО */}
                  <tr className="border-b border-[#CBD5E1] bg-[#F8FAFC] font-bold text-[#0F172A]">
                    <td className="py-2.5 text-center bg-[#F3F5F7] text-[#64748B] border-r border-[#D5DCE4] text-xs font-normal">
                      {rows.length + 2}
                    </td>
                    <td className="py-2.5 px-2 border-r border-[#E2E8F0]">Итого</td>
                    <td
                      colSpan={3}
                      className="py-2.5 px-2 border-r border-[#E2E8F0] text-xs font-normal text-[#64748B]"
                    >
                      Документов в пакете: {rows.length} шт. · Дата договора: {activeRow.date}
                    </td>
                    <td className="py-2.5 px-2 text-right font-mono text-[12px] text-[#0F172A]">
                      {formattedTotal}
                    </td>
                  </tr>

                  {/* Дополняющие строки сетки */}
                  {Array.from({ length: emptyRowsCount }).map((_, i) => (
                    <tr key={`empty-${i}`} className="border-b border-[#EEF2F6]">
                      <td className="py-2.5 text-center bg-[#F3F5F7] text-[#94A3B8] border-r border-[#D5DCE4] text-xs">
                        {rows.length + i + 3}
                      </td>
                      <td className="border-r border-[#EEF2F6]" />
                      <td className="border-r border-[#EEF2F6]" />
                      <td className="border-r border-[#EEF2F6]" />
                      <td className="border-r border-[#EEF2F6]" />
                      <td />
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Нижняя панель листов Excel */}
            <div className="bg-[#F3F5F7] border-t border-[#D5DCE4] px-3 py-1.5 flex items-center justify-between gap-3 text-xs select-none">
              <div className="flex items-center gap-1.5">
                <span className="px-3 py-1 rounded-t-[4px] bg-white border border-b-0 border-[#CBD5E1] text-[#1E7145] font-semibold">
                  Лист1
                </span>
                <span className="px-2 py-1 text-[#64748B]">Реквизиты</span>
                <span className="w-5 h-5 flex items-center justify-center text-[#64748B] font-bold">
                  +
                </span>
              </div>
              <div className="hidden sm:flex items-center gap-3 text-[11px] text-[#64748B] tabular-nums">
                <span>Строк: {rows.length}</span>
                <span>Сумма: {formattedTotal}</span>
                <span className="text-[#1E7145] font-medium">100%</span>
              </div>
            </div>
          </div>

          {/* ПРАВАЯ ЧАСТЬ (6/12 на XL) — Просторный Word с удобной панелью стилей и янтарной подсветкой выбранной метки */}
          <div className="xl:col-span-6 flex flex-col bg-[#EDF2F7]">
            {/* Синяя шапка Word */}
            <div className="bg-[#2357A0] text-white px-4 pt-2.5 pb-1.5 select-none">
              <div className="flex items-center justify-between gap-2 text-xs sm:text-[13px]">
                <div className="flex items-center gap-1.5">
                  {(['contract', 'act', 'consent'] as TemplateKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setTemplate(key);
                        setViewMode('template');
                        setPdfGenerated(false);
                      }}
                      className={`px-2.5 py-0.5 rounded-[4px] text-xs transition-colors whitespace-nowrap ${
                        template === key
                          ? 'bg-white/25 text-white font-semibold'
                          : 'text-white/75 hover:text-white'
                      }`}
                    >
                      {key === 'contract' ? 'Договор' : key === 'act' ? 'Акт' : 'ПДн'}
                    </button>
                  ))}
                </div>
                <span className="font-semibold tracking-wide hidden sm:inline truncate">
                  {wordWindowTitle}
                </span>
                <div className="flex items-center gap-2.5 text-white/75 text-sm shrink-0">
                  <span>—</span>
                  <span>□</span>
                  <span>×</span>
                </div>
              </div>

              {/* Переключатель режима: Шаблон {метки} ↔ Готовый текст */}
              <div className="flex items-center justify-between gap-2 mt-2 text-xs">
                <div className="flex items-center gap-3.5 text-white/85">
                  <span>Файл</span>
                  <span className="text-white font-semibold border-b-2 border-white pb-1">
                    Главная
                  </span>
                  <span className="hidden sm:inline">Вставка</span>
                  <span className="hidden sm:inline">Макет</span>
                </div>

                <div className="inline-flex items-center bg-[#183E73] p-0.5 rounded-[6px] text-[11.5px]">
                  <button
                    type="button"
                    onClick={() => setViewMode('template')}
                    className={`px-3 py-1 rounded-[4px] transition-colors whitespace-nowrap ${
                      viewMode === 'template'
                        ? 'bg-white text-[#183E73] font-semibold'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    Шаблон {'{метки}'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('result')}
                    className={`px-3 py-1 rounded-[4px] transition-colors whitespace-nowrap ${
                      viewMode === 'result'
                        ? 'bg-white text-[#183E73] font-semibold'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    Готовый текст
                  </button>
                </div>
              </div>
            </div>

            {/* Просторная, удобная панель оформления выбранной {метки} */}
            <div className="bg-[#F5F7FA] border-b border-[#D5DCE4] px-4 py-3.5 space-y-3 text-xs text-[#334155]">
              {/* Ряд 1: выбор редактируемой метки с ярким янтарным акцентом */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {PLACEHOLDER_TARGETS.map((target) => {
                    const active = activeTarget === target.id;
                    return (
                      <button
                        key={target.id}
                        type="button"
                        onClick={() => setActiveTarget(target.id)}
                        className={`px-2.5 py-1.5 rounded-[6px] font-mono text-[12px] transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-[#FEF3C7] border border-[#D97706]/70 text-[#92400E] font-semibold'
                            : 'bg-white border border-[#CBD5E1] text-[#334155] hover:border-[#94A3B8]'
                        }`}
                      >
                        {target.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setGroupStyles(createInitialStyles())}
                  title="Сбросить оформление всех меток"
                  className="px-2.5 py-1.5 rounded-[6px] bg-white border border-[#CBD5E1] hover:border-[#0F172A] text-xs font-medium text-[#475569] transition-colors whitespace-nowrap"
                >
                  Сброс стилей
                </button>
              </div>

              {/* Ряд 2: крупные, удобные контролы форматирования (B/I/U + Размер + Цвет + Фон + Контур) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {/* Группа А: Начертание + Размер */}
                <div className="flex flex-wrap items-center gap-2 bg-white border border-[#DCE6F0] rounded-[8px] px-3 py-2">
                  <div className="inline-flex items-center border border-[#CBD5E1] rounded-[6px] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => updateStyle({ bold: !currentToolbarStyle.bold })}
                      aria-pressed={currentToolbarStyle.bold}
                      title="Жирный"
                      className={`px-2.5 py-1.5 transition-colors ${
                        currentToolbarStyle.bold
                          ? 'bg-[#2357A0] text-white'
                          : 'bg-white text-[#334155] hover:bg-[#F1F5F9]'
                      }`}
                    >
                      <Bold className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => updateStyle({ italic: !currentToolbarStyle.italic })}
                      aria-pressed={currentToolbarStyle.italic}
                      title="Курсив"
                      className={`px-2.5 py-1.5 border-l border-[#E2E8F0] transition-colors ${
                        currentToolbarStyle.italic
                          ? 'bg-[#2357A0] text-white'
                          : 'bg-white text-[#334155] hover:bg-[#F1F5F9]'
                      }`}
                    >
                      <Italic className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => updateStyle({ underline: !currentToolbarStyle.underline })}
                      aria-pressed={currentToolbarStyle.underline}
                      title="Подчёркнутый"
                      className={`px-2.5 py-1.5 border-l border-[#E2E8F0] transition-colors ${
                        currentToolbarStyle.underline
                          ? 'bg-[#2357A0] text-white'
                          : 'bg-white text-[#334155] hover:bg-[#F1F5F9]'
                      }`}
                    >
                      <Underline className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="inline-flex items-center border border-[#CBD5E1] rounded-[6px] overflow-hidden tabular-nums">
                    {[12, 13.5, 15.5].map((size, idx) => {
                      const label = idx === 0 ? '12 pt' : idx === 1 ? '14 pt' : '16 pt';
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => updateStyle({ fontSize: size })}
                          aria-pressed={currentToolbarStyle.fontSize === size}
                          className={`px-2.5 py-1.5 text-[12px] border-r last:border-r-0 border-[#E2E8F0] transition-colors whitespace-nowrap ${
                            currentToolbarStyle.fontSize === size
                              ? 'bg-[#2357A0] text-white font-semibold'
                              : 'bg-white text-[#475569] hover:bg-[#F1F5F9]'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Группа Б: Цвет текста и заливка */}
                <div className="flex flex-wrap items-center justify-between gap-2 bg-white border border-[#DCE6F0] rounded-[8px] px-3 py-2">
                  <div className="inline-flex items-center gap-1.5">
                    <span className="text-[11.5px] font-medium text-[#64748B]">Текст:</span>
                    {TEXT_COLOR_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => updateStyle({ textColor: opt.value })}
                        aria-label={opt.label}
                        title={opt.label}
                        style={{ backgroundColor: opt.value }}
                        className={`w-5 h-5 rounded-[4px] border transition-transform ${
                          currentToolbarStyle.textColor === opt.value
                            ? 'ring-2 ring-offset-1 ring-[#D97706] scale-110'
                            : 'border-black/20'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="inline-flex items-center gap-1.5">
                    <span className="text-[11.5px] font-medium text-[#64748B]">Фон:</span>
                    {BG_COLOR_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => updateStyle({ bgColor: opt.value })}
                        aria-label={opt.label}
                        title={opt.label}
                        style={{
                          backgroundColor: opt.value === 'transparent' ? '#FFFFFF' : opt.value,
                        }}
                        className={`w-5 h-5 rounded-[4px] border relative transition-transform ${
                          currentToolbarStyle.bgColor === opt.value
                            ? 'ring-2 ring-offset-1 ring-[#D97706] scale-110 border-[#D97706]'
                            : 'border-[#94A3B8]'
                        }`}
                      >
                        {opt.value === 'transparent' && (
                          <span className="absolute inset-0 flex items-center justify-center text-[11px] leading-none text-red-500 font-bold">
                            /
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Ряд 3: Контур / Обводка + наглядное наследование выбранной метки */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 bg-white border border-[#DCE6F0] rounded-[8px] px-3 py-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11.5px] font-medium text-[#64748B]">Контур:</span>
                  {(
                    [
                      { id: 'solid', label: 'Сплошной' },
                      { id: 'dashed', label: 'Пунктир' },
                      { id: 'none', label: 'Без контура' },
                    ] as { id: OutlineStyle; label: string }[]
                  ).map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => updateStyle({ outlineStyle: mode.id })}
                      aria-pressed={currentToolbarStyle.outlineStyle === mode.id}
                      className={`px-2 py-1 rounded-[5px] text-[11.5px] transition-colors whitespace-nowrap ${
                        currentToolbarStyle.outlineStyle === mode.id
                          ? 'bg-[#2357A0] text-white font-semibold'
                          : 'bg-[#F8FAFC] text-[#475569] hover:bg-[#E2E8F0]/60'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}

                  {currentToolbarStyle.outlineStyle !== 'none' && (
                    <span className="inline-flex items-center gap-1.5 pl-2 ml-1 border-l border-[#E2E8F0]">
                      {OUTLINE_COLOR_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => updateStyle({ outlineColor: opt.value })}
                          aria-label={opt.label}
                          title={opt.label}
                          style={{ borderColor: opt.value }}
                          className={`w-5 h-5 rounded-[4px] border-2 bg-white transition-transform ${
                            currentToolbarStyle.outlineColor === opt.value
                              ? 'ring-2 ring-offset-1 ring-[#D97706] scale-110'
                              : ''
                          }`}
                        />
                      ))}
                    </span>
                  )}
                </div>

                {/* Живая мини-связка выбранной метки */}
                <div className="flex flex-wrap items-center gap-1.5 text-[12px]">
                  <span className="text-[#475569] font-medium">
                    Стиль {activeTargetLabel}:
                  </span>
                  <span
                    style={getStyleCss(currentToolbarStyle, {
                      isTemplateMode: true,
                      isSelected: true,
                    })}
                    className="inline-block rounded-[3px] font-mono leading-tight"
                  >
                    {samplePreviewTag}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#0F996A] shrink-0" />
                  <span
                    style={getStyleCss(currentToolbarStyle, { isCleanResult: true })}
                    className="inline-block rounded-[3px] leading-tight"
                  >
                    {samplePreviewValue}
                  </span>
                </div>
              </div>
            </div>

            {/* Белый лист A4 документа Word */}
            <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between gap-2.5">
              {/* Переключатель чистого вида итогового документа (как на печати ↔ подсветка подстановок) */}
              {viewMode === 'result' && (
                <div className="flex flex-wrap items-center justify-between gap-2 bg-white/80 border border-[#DCE3EC] rounded-[8px] px-3 py-2 text-xs">
                  <span className="text-[#475569] font-medium">
                    {cleanResultView
                      ? 'Итоговый вид документа — так он сохранится в DOCX и PDF'
                      : 'Подсвечены места, куда подставились данные из Excel'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setCleanResultView((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-white border border-[#CBD5E1] hover:border-[#0F996A] text-[#0F172A] font-medium transition-colors whitespace-nowrap"
                  >
                    {cleanResultView ? (
                      <>
                        <Eye className="w-3.5 h-3.5 text-[#0F996A]" />
                        Подсветить поля
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3.5 h-3.5 text-[#475569]" />
                        Чистый лист (как на печати)
                      </>
                    )}
                  </button>
                </div>
              )}

              <div className="bg-white border border-[#DCE3EC] rounded-[4px] shadow-sm p-5 sm:p-6 flex-1 flex flex-col justify-between text-[#1E293B] text-[13px] sm:text-[13.5px] leading-[1.75]">
                <div className="space-y-3">
                  <div className="text-center pb-1">
                    <p className="text-[15.5px] sm:text-[17px] font-extrabold tracking-[0.04em] text-[#0F172A]">
                      {docTitle} № {renderField(activeRow.docNumber, 'Номер', 'meta')}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[12.5px] text-[#475569]">
                    <span>г. {renderField(activeRow.city, 'Город', 'meta')}</span>
                    <span className="tabular-nums">
                      от {renderField(activeRow.date, 'Дата', 'meta')}
                    </span>
                  </div>

                  {template === 'contract' && (
                    <>
                      <p>
                        {renderField(activeRow.company, 'Организация', 'company')} (ИНН{' '}
                        <span className="tabular-nums">
                          {renderField(activeRow.inn, 'ИНН', 'meta')}
                        </span>
                        ), именуемое «Заказчик», в лице руководителя{' '}
                        {renderField(activeRow.fio, 'ФИО', 'fio')}, действующего на основании
                        Устава, и ООО «Вектор» («Исполнитель») заключили настоящий Договор:
                      </p>

                      <div className="space-y-1">
                        <p className="text-[12px] font-bold tracking-wide text-[#0F172A] uppercase">
                          1. Предмет и сроки исполнения
                        </p>
                        <p className="text-[#334155]">
                          Исполнитель обязуется выполнить:{' '}
                          {renderField(activeRow.service, 'Услуга', 'service')}. Срок исполнения —{' '}
                          {renderField(activeRow.term, 'Срок', 'meta')} с даты подписания.
                        </p>
                      </div>

                      <div className="space-y-1">
                        <p className="text-[12px] font-bold tracking-wide text-[#0F172A] uppercase">
                          2. Стоимость и порядок расчётов
                        </p>
                        <p className="text-[#334155]">
                          Стоимость услуг составляет{' '}
                          <span className="tabular-nums">
                            {renderField(activeRow.sum, 'Сумма', 'sum')}
                          </span>
                          , в т.ч. НДС 22% —{' '}
                          <span className="tabular-nums">
                            {renderField(activeVat, 'НДС', 'sum')}
                          </span>
                          . Оплата по счёту в течение 5 банковских дней.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-2.5 mt-1 border-t border-[#E2E8F0] text-[11.5px] text-[#475569]">
                        <div className="space-y-1">
                          <p className="font-semibold text-[#0F172A]">Заказчик:</p>
                          <p>{renderField(activeRow.company, 'Организация', 'company')}</p>
                          <p className="pt-0.5">
                            _______ / {renderField(activeRow.fio, 'ФИО', 'fio')}
                          </p>
                        </div>
                        <div className="space-y-1">
                          <p className="font-semibold text-[#0F172A]">Исполнитель:</p>
                          <p>ООО «Вектор» (ИНН 7704318920)</p>
                          <p className="pt-0.5">_______ / Сальников Д. А. (М.П.)</p>
                        </div>
                      </div>
                    </>
                  )}

                  {template === 'act' && (
                    <>
                      <p>
                        Исполнитель ООО «Вектор» и Заказчик{' '}
                        {renderField(activeRow.company, 'Организация', 'company')} (ИНН{' '}
                        <span className="tabular-nums">
                          {renderField(activeRow.inn, 'ИНН', 'meta')}
                        </span>
                        ) в лице {renderField(activeRow.fio, 'ФИО', 'fio')} составили Акт к Договору
                        № {renderField(activeRow.docNumber, 'Номер', 'meta')}:
                      </p>

                      <div className="border border-[#CBD5E1] rounded-[5px] overflow-hidden text-[11.5px]">
                        <div className="grid grid-cols-[2fr_1fr_1fr] bg-[#F8FAFC] px-2.5 py-1.5 font-semibold text-[#334155] border-b border-[#CBD5E1]">
                          <span>Наименование работ</span>
                          <span className="text-right">Срок</span>
                          <span className="text-right">Сумма</span>
                        </div>
                        <div className="grid grid-cols-[2fr_1fr_1fr] px-2.5 py-2 items-center border-b border-[#E2E8F0]">
                          <span>{renderField(activeRow.service, 'Услуга', 'service')}</span>
                          <span className="text-right">
                            {renderField(activeRow.term, 'Срок', 'meta')}
                          </span>
                          <span className="text-right tabular-nums">
                            {renderField(activeRow.sum, 'Сумма', 'sum')}
                          </span>
                        </div>
                        <div className="grid grid-cols-[2fr_1fr_1fr] px-2.5 py-1.5 bg-[#F8FAFC] font-semibold">
                          <span>НДС 22%: {renderField(activeVat, 'НДС', 'sum')}</span>
                          <span className="text-right text-[#64748B]">Итого:</span>
                          <span className="text-right tabular-nums">
                            {renderField(activeRow.sum, 'Сумма', 'sum')}
                          </span>
                        </div>
                      </div>

                      <p className="text-[#475569] text-[12.5px]">
                        Претензий по объёму, качеству и срокам оказания услуг Заказчик не имеет.
                      </p>
                    </>
                  )}

                  {template === 'consent' && (
                    <>
                      <p>
                        Я, {renderField(activeRow.fio, 'ФИО', 'fio')}, представитель{' '}
                        {renderField(activeRow.company, 'Организация', 'company')} (ИНН{' '}
                        <span className="tabular-nums">
                          {renderField(activeRow.inn, 'ИНН', 'meta')}
                        </span>
                        ), в соответствии со ст. 9 ФЗ № 152-ФЗ даю согласие на обработку ПДн по
                        Договору № {renderField(activeRow.docNumber, 'Номер', 'meta')} от{' '}
                        {renderField(activeRow.date, 'Дата', 'meta')}.
                      </p>
                      <div className="space-y-1">
                        <p className="text-[12px] font-bold tracking-wide text-[#0F172A] uppercase">
                          1. Цель и условия обработки (152-ФЗ)
                        </p>
                        <p className="text-[#334155]">
                          Цель: исполнение услуг «
                          {renderField(activeRow.service, 'Услуга', 'service')}» на сумму{' '}
                          <span className="tabular-nums">
                            {renderField(activeRow.sum, 'Сумма', 'sum')}
                          </span>
                          . Локальная обработка на территории РФ без трансграничной передачи.
                        </p>
                      </div>
                      <div className="pt-2.5 border-t border-[#E2E8F0] flex items-center justify-between text-[11.5px] text-[#475569]">
                        <span>Субъект: {renderField(activeRow.fio, 'ФИО', 'fio')}</span>
                        <span>
                          Подпись: ________ · {renderField(activeRow.date, 'Дата', 'meta')}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                {/* Кнопки формирования и реального скачивания Word (.docx) / PDF (.pdf) */}
                <div className="pt-4 flex flex-col items-center gap-3">
                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    {viewMode === 'template' ? (
                      <button
                        type="button"
                        onClick={() => {
                          setViewMode('result');
                          setPdfGenerated(true);
                          setLastDownloadedFile(null);
                        }}
                        className="btn-grafa-green px-7 py-3 rounded-[8px] text-[14.5px] font-semibold whitespace-nowrap inline-flex items-center gap-2"
                      >
                        <FileCheck2 className="w-4 h-4" />
                        Сформировать готовый документ
                      </button>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => handleDownloadFile('docx')}
                          disabled={downloadingFormat !== null}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] bg-[#2357A0] hover:bg-[#1B4684] text-white text-[13px] font-semibold transition-colors disabled:opacity-60 whitespace-nowrap"
                        >
                          {downloadingFormat === 'docx' ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <FileText className="w-4 h-4" />
                          )}
                          Word (.docx)
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDownloadFile('pdf')}
                          disabled={downloadingFormat !== null}
                          className="btn-grafa-green inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] text-[13px] font-semibold disabled:opacity-60 whitespace-nowrap"
                        >
                          {downloadingFormat === 'pdf' ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Download className="w-4 h-4" />
                          )}
                          PDF (.pdf)
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDownloadFile('zip')}
                          disabled={downloadingFormat !== null}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] bg-[#06111B] hover:bg-[#0F2438] text-white text-[13px] font-semibold transition-colors disabled:opacity-60 whitespace-nowrap tabular-nums"
                        >
                          {downloadingFormat === 'zip' ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <FolderArchive className="w-4 h-4 text-[#34D399]" />
                          )}
                          Все {rows.length} шт. в ZIP
                        </button>

                        <button
                          type="button"
                          onClick={() => setViewMode('template')}
                          className="btn-grafa-light-outline px-3.5 py-2.5 rounded-[8px] text-[13px] font-medium whitespace-nowrap"
                        >
                          К {'{меткам}'}
                        </button>
                      </>
                    )}
                  </div>

                  {downloadError && (
                    <p className="text-xs text-red-600 font-medium" role="alert">
                      {downloadError}
                    </p>
                  )}

                  {pdfGenerated && viewMode === 'result' && (
                    <div className="w-full rounded-[10px] bg-[#ECFDF5] border border-[#0F996A]/35 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[12px]">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#047857]">
                        <Check className="w-4 h-4 shrink-0" />
                        {lastDownloadedFile
                          ? `Файл сохранён: ${lastDownloadedFile}`
                          : `Готово: можете скачать Word или PDF по строке «${activeRow.company}»`}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onRequestDemoWithContext(
                            `Скачал(а) пробный документ из тренажёра на вкладке «Обучение». Хочу проверить пакетную выгрузку в «Графе» на своих шаблонах.`
                          )
                        }
                        className="font-semibold text-[#0F172A] underline hover:text-[#0F996A] whitespace-nowrap"
                      >
                        Пакетная выгрузка 100+ файлов →
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Нижняя статусная строка Word */}
            <div className="bg-[#E5EBF2] border-t border-[#D5DCE4] px-4 py-2 flex items-center justify-between text-[11px] text-[#64748B] select-none tabular-nums">
              <span>
                {viewMode === 'template'
                  ? `Выбрана метка ${activeTargetLabel} — настройте её стиль выше и нажмите «Сформировать»`
                  : cleanResultView
                    ? 'Чистый итоговый документ (как в Word / PDF) · переключайте строки в Excel'
                    : 'Подсветка вставленных полей · кликните по полю, чтобы изменить стиль'}
              </span>
              <span>100%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
