export type LeadRequestType = 'demo' | 'invoice' | 'consultation';

export interface LeadRecord {
  id: string;
  createdAt: string;
  requestType: LeadRequestType;
  name: string;
  company: string;
  phone: string;
  email: string;
  comment: string;
  consentPersonalData: boolean;
  consentMarketing: boolean;
  source: string;
}

export const REQUEST_TYPE_LABELS: Record<LeadRequestType, string> = {
  demo: 'Запрос демонстрации',
  invoice: 'Счёт для юрлица / ИП',
  consultation: 'Консультация по шаблонам',
};
