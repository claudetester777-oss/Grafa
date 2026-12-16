import React, { useEffect, useState } from 'react';
import { Check, CheckCircle2, Copy, Mail, Phone } from 'lucide-react';
import { LeadRecord, LeadRequestType, REQUEST_TYPE_LABELS } from '../types/leads';
import { LegalDocId } from './LegalPage';

interface LeadFormProps {
  initialType: LeadRequestType;
  initialComment: string;
  sourceLabel: string;
  onSubmitLead: (lead: LeadRecord) => void;
  onOpenLegal: (doc: LegalDocId) => void;
  compact?: boolean;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  consentPersonalData?: string;
}

function validatePhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 12;
}

function validateEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

const DEFAULT_COMMENTS_BY_TYPE: Record<LeadRequestType, string> = {
  demo: 'Хочу посмотреть 15-минутный показ программы «Графа» на наших документах и уточнить условия пилотного запуска за 9 999 ₽ до 31.12.2026.',
  invoice:
    'Хочу принять участие в пилотном запуске «Графы» за 9 999 ₽ (до 31.12.2026) — бессрочная электронная лицензия и помощь в настройке до 5 шаблонов Word. Прошу направить счёт и договор.',
  consultation:
    'Хочу обсудить персональную настройку наших фирменных шаблонов Word под базу Excel. Прошу связаться для оценки объёма и стоимости.',
};

export function LeadForm({
  initialType,
  initialComment,
  sourceLabel,
  onSubmitLead,
  onOpenLegal,
  compact = false,
}: LeadFormProps) {
  const [requestType, setRequestType] = useState<LeadRequestType>(initialType);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [comment, setComment] = useState(initialComment || DEFAULT_COMMENTS_BY_TYPE[initialType]);
  const [consentPersonalData, setConsentPersonalData] = useState(false);
  const [consentMarketing, setConsentMarketing] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<LeadRecord | null>(null);

  useEffect(() => {
    setRequestType(initialType);
  }, [initialType]);

  useEffect(() => {
    setComment(initialComment || DEFAULT_COMMENTS_BY_TYPE[initialType]);
  }, [initialComment, initialType]);

  const handleSelectRequestType = (nextType: LeadRequestType) => {
    setRequestType(nextType);
    setComment(DEFAULT_COMMENTS_BY_TYPE[nextType]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const nextErrors: FormErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Укажите ваше имя (минимум 2 символа).';
    }
    if (!validatePhone(phone)) {
      nextErrors.phone = 'Введите корректный российский номер телефона (+7 980 547-04-06).';
    }
    if (!validateEmail(email)) {
      nextErrors.email = 'Введите корректный адрес электронной почты.';
    }
    if (!consentPersonalData) {
      nextErrors.consentPersonalData =
        'Подтвердите ознакомление со статусом демонстрационного сайта и порядком обращения.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const record: LeadRecord = {
      id: `GR-${String(Date.now()).slice(-6)}`,
      createdAt: new Date().toISOString(),
      requestType,
      name: name.trim(),
      company: company.trim(),
      phone: phone.trim(),
      email: email.trim(),
      comment: comment.trim(),
      consentPersonalData,
      consentMarketing,
      source: sourceLabel,
    };

    onSubmitLead(record);
    setCopied(false);
    setSubmittedLead(record);
  };

  if (submittedLead) {
    const typeLabel = REQUEST_TYPE_LABELS[submittedLead.requestType];
    const summaryText = [
      `Обращение по проекту «ГРАФА» (${typeLabel})`,
      `Имя: ${submittedLead.name}`,
      submittedLead.company ? `Компания: ${submittedLead.company}` : null,
      `Телефон: ${submittedLead.phone}`,
      `Email: ${submittedLead.email}`,
      submittedLead.comment ? `Комментарий: ${submittedLead.comment}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const mailtoHref = `mailto:info@grafa-doc.ru?subject=${encodeURIComponent(
      `ГРАФА: ${typeLabel} — ${submittedLead.name}`
    )}&body=${encodeURIComponent(summaryText)}`;

    const handleCopy = async () => {
      try {
        await navigator.clipboard.writeText(summaryText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } catch {
        setCopied(false);
      }
    };

    return (
      <div className="bg-[#ECFDF5] border border-[#0F996A]/35 rounded-[12px] p-6 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#0F996A] shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#047857]">
              Обращение сформировано локально · Демо-версия сайта
            </p>
            <h3 className="text-lg font-bold text-[#0F172A]">
              {submittedLead.name}, ваша заявка готова к отправке
            </h3>
            <p className="text-sm text-[#334155] leading-relaxed">
              Этот сайт является демонстрационным прототипом — данные формы{' '}
              <strong className="text-[#0F172A]">не передаются и не хранятся на сервере</strong>{' '}
              (152-ФЗ). Продукт полностью реализуем — позвоните напрямую или отправьте готовое
              письмо:
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <a
            href="tel:+79805470406"
            className="btn-grafa-green inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] text-sm font-semibold whitespace-nowrap tabular-nums"
          >
            <Phone className="w-4 h-4" />
            Позвонить +7 (980) 547-04-06
          </a>

          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] bg-white border border-[#CBD5E1] hover:border-[#0F996A] text-[#0F172A] text-sm font-medium transition-colors whitespace-nowrap"
          >
            <Mail className="w-4 h-4 text-[#0F996A]" />
            Отправить на info@grafa-doc.ru
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-[8px] bg-white border border-[#CBD5E1] hover:border-[#94A3B8] text-[#334155] text-xs font-medium transition-colors whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#0F996A]" />
                Скопировано
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Скопировать текст
              </>
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmittedLead(null);
            setName('');
            setCompany('');
            setPhone('');
            setEmail('');
            setComment(DEFAULT_COMMENTS_BY_TYPE[requestType]);
            setConsentPersonalData(false);
            setConsentMarketing(false);
          }}
          className="text-xs font-semibold text-[#0F996A] hover:text-[#0C835A] underline transition-colors"
        >
          Заполнить форму заново
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Тип обращения */}
      <div>
        <p className="text-[13px] font-medium text-[#475569] mb-2">Цель обращения</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1.5 bg-[#EFF4F8] border border-[#DCE6F0] rounded-[10px]">
          {(Object.keys(REQUEST_TYPE_LABELS) as LeadRequestType[]).map((key) => {
            const isSelected = requestType === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleSelectRequestType(key)}
                className={`px-3.5 py-2.5 text-[13px] rounded-[7px] transition-colors whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#0F996A] text-white font-semibold shadow-sm'
                    : 'text-[#475569] font-medium hover:text-[#0F172A] hover:bg-white/80'
                }`}
              >
                {REQUEST_TYPE_LABELS[key]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`lead-name-${sourceLabel}`}
            className="block text-[13px] font-medium text-[#334155] mb-1.5"
          >
            Ваше имя *
          </label>
          <input
            id={`lead-name-${sourceLabel}`}
            type="text"
            autoComplete="name"
            placeholder="Елена Смирнова"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            className={`input-light w-full px-4 py-3 text-[14.5px] rounded-[8px] ${
              errors.name ? 'border-red-500' : ''
            }`}
          />
          {errors.name && (
            <p className="text-xs text-red-600 mt-1" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`lead-company-${sourceLabel}`}
            className="block text-[13px] font-medium text-[#334155] mb-1.5"
          >
            Компания
          </label>
          <input
            id={`lead-company-${sourceLabel}`}
            type="text"
            autoComplete="organization"
            placeholder="ООО «Вектор»"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="input-light w-full px-4 py-3 text-[14.5px] rounded-[8px]"
          />
        </div>

        <div>
          <label
            htmlFor={`lead-phone-${sourceLabel}`}
            className="block text-[13px] font-medium text-[#334155] mb-1.5"
          >
            Телефон *
          </label>
          <input
            id={`lead-phone-${sourceLabel}`}
            type="tel"
            autoComplete="tel"
            placeholder="+7 (980) 547-04-06"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            className={`input-light w-full px-4 py-3 text-[14.5px] rounded-[8px] tabular-nums ${
              errors.phone ? 'border-red-500' : ''
            }`}
          />
          {errors.phone && (
            <p className="text-xs text-red-600 mt-1" role="alert">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`lead-email-${sourceLabel}`}
            className="block text-[13px] font-medium text-[#334155] mb-1.5"
          >
            Электронная почта *
          </label>
          <input
            id={`lead-email-${sourceLabel}`}
            type="email"
            autoComplete="email"
            placeholder="name@company.ru"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            className={`input-light w-full px-4 py-3 text-[14.5px] rounded-[8px] ${
              errors.email ? 'border-red-500' : ''
            }`}
          />
          {errors.email && (
            <p className="text-xs text-red-600 mt-1" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={`lead-comment-${sourceLabel}`}
          className="block text-[13px] font-medium text-[#334155] mb-1.5"
        >
          Комментарий
        </label>
        <textarea
          id={`lead-comment-${sourceLabel}`}
          rows={compact ? 3 : 4}
          placeholder="Опишите вашу задачу или удобное время для связи..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="input-light w-full min-h-[112px] px-4 py-3 text-[14.5px] leading-relaxed rounded-[8px] resize-y"
        />
      </div>

      {/* Раздельные согласия по 152-ФЗ и 38-ФЗ */}
      <div className="space-y-2.5 pt-1">
        <div>
          <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#334155] leading-relaxed">
            <input
              type="checkbox"
              checked={consentPersonalData}
              onChange={(e) => {
                setConsentPersonalData(e.target.checked);
                if (errors.consentPersonalData) {
                  setErrors((prev) => ({ ...prev, consentPersonalData: undefined }));
                }
              }}
              className="mt-0.5 w-4 h-4 accent-[#0F996A] shrink-0"
            />
            <span>
              Я ознакомлен(а) со{' '}
              <button
                type="button"
                onClick={() => onOpenLegal('status')}
                className="text-[#0F996A] underline hover:text-[#0C835A]"
              >
                статусом демонстрационного сайта
              </button>{' '}
              и{' '}
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="text-[#0F996A] underline hover:text-[#0C835A]"
              >
                Политикой ПДн
              </button>{' '}
              (данные не сохраняются на сервере) *
            </span>
          </label>
          {errors.consentPersonalData && (
            <p className="text-xs text-red-600 mt-1 pl-6" role="alert">
              {errors.consentPersonalData}
            </p>
          )}
        </div>

        <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#64748B] leading-relaxed">
          <input
            type="checkbox"
            checked={consentMarketing}
            onChange={(e) => setConsentMarketing(e.target.checked)}
            className="mt-0.5 w-4 h-4 accent-[#0F996A] shrink-0"
          />
          <span>
            Согласен(на) получать редкие письма об обновлениях «Графы» (необязательно)
          </span>
        </label>
      </div>

      <div className="space-y-2.5">
        <button
          type="submit"
          className="btn-grafa-green w-full sm:w-auto px-6 py-3 rounded-[8px] font-semibold text-sm whitespace-nowrap"
        >
          {requestType === 'invoice'
            ? 'Сформировать запрос на счёт'
            : requestType === 'consultation'
              ? 'Сформировать запрос на консультацию'
              : 'Сформировать заявку на демо'}
        </button>
        <p className="text-[11.5px] text-[#64748B] leading-relaxed">
          Демонстрационная версия сайта — данные не сохраняются на сервере. Для быстрого заказа
          звоните{' '}
          <a
            href="tel:+79805470406"
            className="text-[#0F172A] font-medium hover:text-[#0F996A] tabular-nums"
          >
            +7 (980) 547-04-06
          </a>
          .
        </p>
      </div>
    </form>
  );
}
