import React, { useEffect, useState } from 'react';
import { LegalDocId } from './LegalPage';

interface CookieBannerProps {
  onOpenLegal: (doc: LegalDocId) => void;
}

const COOKIE_KEY = 'grafa_cookie_choice_v1';

export function CookieBanner({ onOpenLegal }: CookieBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(COOKIE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(false);
    }
  }, []);

  const handleChoice = (choice: 'all' | 'necessary') => {
    try {
      localStorage.setItem(COOKIE_KEY, choice);
    } catch {
      // ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Уведомление об использовании файлов cookie"
      className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-6 sm:bottom-6 z-40 max-w-xl bg-white border border-[#DCE6F0] rounded-[12px] px-4 py-3.5 shadow-[0_18px_40px_-14px_rgba(7,19,30,0.18)] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
    >
      <p className="text-xs text-[#475569] leading-relaxed">
        Мы используем только технические файлы cookie для работы сайта и не передаём данные
        зарубежным трекерам.{' '}
        <button
          type="button"
          onClick={() => onOpenLegal('cookies')}
          className="text-[#0F996A] underline hover:text-[#0C835A]"
        >
          Подробнее
        </button>
      </p>
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => handleChoice('necessary')}
          className="btn-grafa-light-outline px-3 py-1.5 text-xs font-medium rounded-[8px] whitespace-nowrap"
        >
          Только необходимые
        </button>
        <button
          type="button"
          onClick={() => handleChoice('all')}
          className="btn-grafa-green px-3.5 py-1.5 text-xs font-semibold rounded-[8px] whitespace-nowrap"
        >
          Принять
        </button>
      </div>
    </div>
  );
}
