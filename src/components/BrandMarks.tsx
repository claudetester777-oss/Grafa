import React from 'react';

/**
 * Флагманский строгий логотип «ГРАФА» для шапки и подвала:
 * матовый лист документа с загнутым уголком + архитектурная буква «Г» из ячеек таблицы
 * + изумрудный акцент автозаполнения (без liquid glass и размытий).
 */
export function HeaderGrafaLogo({
  compact = false,
  darkText = false,
}: {
  compact?: boolean;
  darkText?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width={compact ? 26 : 38}
        height={compact ? 26 : 38}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Строгий силуэт листа документа с чётким загнутым уголком */}
        <path
          d="M8.5 3H25.2L35 12.8V31.5C35 34.5376 32.5376 37 29.5 37H8.5C5.46243 37 3 34.5376 3 31.5V8.5C3 5.46243 5.46243 3 8.5 3Z"
          fill="#0F996A"
        />
        {/* Тонкий верхний кант для архитектурной чёткости */}
        <path
          d="M8.5 3.6H24.9L34.4 13.1V31.5C34.4 34.2062 32.2062 36.4 29.5 36.4H8.5C5.7938 36.4 3.6 34.2062 3.6 31.5V8.5C3.6 5.7938 5.7938 3.6 8.5 3.6Z"
          stroke="#34D399"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        {/* Загнутый уголок листа */}
        <path d="M25.2 3L35 12.8H28.4C26.6327 12.8 25.2 11.3673 25.2 9.6V3Z" fill="#075E41" />
        <path
          d="M25.2 3L35 12.8H28.4C26.6327 12.8 25.2 11.3673 25.2 9.6V3Z"
          stroke="#6EE7B7"
          strokeOpacity="0.5"
          strokeWidth="0.8"
        />

        {/* Геометрическая монограмма «Г» (шапка столбца + вертикальная графа) */}
        <path
          d="M10.5 11.5C10.5 10.6716 11.1716 10 12 10H22.2V14.2H14.8V29.5H10.5V11.5Z"
          fill="#FFFFFF"
        />

        {/* Структурированные строки / ячейки данных справа от «Г» */}
        <rect x="18" y="17.8" width="11.5" height="3.2" rx="1.2" fill="#A7F3D0" />
        <rect x="18" y="22.8" width="11.5" height="2.6" rx="1.1" fill="#FFFFFF" fillOpacity="0.82" />
        <rect x="18" y="27.2" width="7.8" height="2.4" rx="1.1" fill="#FFFFFF" fillOpacity="0.58" />
      </svg>

      {!compact ? (
        <span className="flex flex-col leading-none">
          <span
            className={`text-[19.5px] sm:text-[21px] font-extrabold tracking-[0.11em] ${
              darkText ? 'text-[#07131E]' : 'text-white'
            }`}
          >
            ГРАФА
          </span>
          <span
            className={`hidden sm:block text-[9px] font-semibold tracking-[0.18em] uppercase mt-1 ${
              darkText ? 'text-[#0F996A]' : 'text-[#6EE7B7]/85'
            }`}
          >
            Excel → Word
          </span>
        </span>
      ) : (
        <span
          className={`font-extrabold tracking-[0.09em] text-[15px] leading-none ${
            darkText ? 'text-[#07131E]' : 'text-white'
          }`}
        >
          ГРАФА
        </span>
      )}
    </span>
  );
}

interface MascotProps {
  className?: string;
  size?: number;
  mood?: 'happy' | 'alert' | 'ready';
  invertedBraces?: boolean;
}

/**
 * Сдержанный графичный маскот «Графы» строго по брендбуку (без мультяшности и румян).
 */
export function GrafaMascot({
  className = '',
  size = 84,
  mood = 'happy',
  invertedBraces = false,
}: MascotProps) {
  const braceColor = invertedBraces ? '#D1FAE5' : '#1B3A66';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M25 28C19 28 16.5 31.5 16.5 38V49.5C16.5 54.8 13.8 57.8 9 59.3V60.7C13.8 62.2 16.5 65.2 16.5 70.5V82C16.5 88.5 19 92 25 92"
        stroke={braceColor}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M95 28C101 28 103.5 31.5 103.5 38V49.5C103.5 54.8 106.2 57.8 111 59.3V60.7C106.2 62.2 103.5 65.2 103.5 70.5V82C103.5 88.5 101 92 95 92"
        stroke={braceColor}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 20C32 16.6863 34.6863 14 38 14H71L88 31V100C88 103.314 85.3137 106 82 106H38C34.6863 106 32 103.314 32 100V20Z"
        fill="#FFFFFF"
        stroke="#CBD5E1"
        strokeWidth="1.8"
      />
      <path d="M71 14L88 31H75.5C73.0147 31 71 28.9853 71 26.5V14Z" fill="#109E75" />
      <circle cx="49" cy="48" r="3.6" fill="#1B3A66" />
      <circle cx="71" cy="48" r="3.6" fill="#1B3A66" />

      {mood === 'alert' ? (
        <path d="M55 58.5H65" stroke="#1B3A66" strokeWidth="2.8" strokeLinecap="round" />
      ) : mood === 'ready' ? (
        <path
          d="M53.5 56.5C56 60.8 64 60.8 66.5 56.5"
          stroke="#109E75"
          strokeWidth="3"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M54.5 57C56.8 60.2 63.2 60.2 65.5 57"
          stroke="#1B3A66"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      )}

      <rect x="44" y="69" width="32" height="27" rx="2.5" fill="#109E75" />
      <rect x="44" y="69" width="32" height="7" rx="2" fill="#23B68B" />
      <line x1="44" y1="76" x2="76" y2="76" stroke="#D1FAE5" strokeWidth="1.2" />
      <line x1="44" y1="82.5" x2="76" y2="82.5" stroke="#D1FAE5" strokeWidth="1.1" strokeOpacity="0.85" />
      <line x1="44" y1="89" x2="76" y2="89" stroke="#D1FAE5" strokeWidth="1.1" strokeOpacity="0.85" />
      <line x1="54.6" y1="69" x2="54.6" y2="96" stroke="#D1FAE5" strokeWidth="1.1" strokeOpacity="0.85" />
      <line x1="65.3" y1="69" x2="65.3" y2="96" stroke="#D1FAE5" strokeWidth="1.1" strokeOpacity="0.85" />
    </svg>
  );
}

/**
 * Аутентичная строгая иконка Word [W]
 */
export function WordFileIcon({ size = 28, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`.trim()}
    >
      <rect x="7" y="3" width="22" height="26" rx="3" fill="#185ABD" />
      <rect x="18" y="3" width="11" height="9" rx="2" fill="#41A5EE" />
      <rect x="18" y="12" width="11" height="8" fill="#2B7CD3" />
      <rect x="18" y="20" width="11" height="9" rx="2" fill="#103F91" />
      <rect x="3" y="8" width="16" height="16" rx="2.5" fill="#185ABD" />
      <path
        d="M6.4 12.2H8.1L9.3 17.5L10.6 12.2H12.1L13.4 17.5L14.6 12.2H16.2L14.2 19.8H12.5L11.3 14.9L10.1 19.8H8.4L6.4 12.2Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
