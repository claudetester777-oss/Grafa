import React from 'react';
import { ArrowLeft, Cookie, FileCheck2, Info, Phone, Scale, Shield } from 'lucide-react';

export type LegalDocId = 'status' | 'privacy' | 'consent' | 'license' | 'cookies';

interface LegalPageProps {
  docId: LegalDocId;
  onBack: () => void;
  onSelectDoc: (id: LegalDocId) => void;
}

const DOC_CARDS: {
  id: LegalDocId;
  title: string;
  subtitle: string;
  icon: typeof Shield;
}[] = [
  {
    id: 'status',
    title: 'Статус сайта (Прототип)',
    subtitle: 'Демо-версия и порядок заказа',
    icon: Info,
  },
  {
    id: 'privacy',
    title: 'Политика обработки ПДн',
    subtitle: 'Ст. 18.1 ФЗ № 152-ФЗ',
    icon: Shield,
  },
  {
    id: 'consent',
    title: 'Согласие на обработку ПДн',
    subtitle: 'Отдельный документ, ст. 9 152-ФЗ',
    icon: FileCheck2,
  },
  {
    id: 'license',
    title: 'Лицензионные условия',
    subtitle: 'Ст. 1235, 1286, 437 ГК РФ',
    icon: Scale,
  },
  {
    id: 'cookies',
    title: 'Политика файлов cookie',
    subtitle: 'Технические данные сайта',
    icon: Cookie,
  },
];

export function LegalPage({ docId, onBack, onSelectDoc }: LegalPageProps) {
  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-10 md:py-14 space-y-8 bg-white">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F996A] hover:text-[#0C835A] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            На главную
          </button>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
            Правовые документы и статус сайта
          </h1>
        </div>
        <p className="text-xs text-[#64748B]">
          Разработчик: Сальников Дмитрий Алексеевич ·{' '}
          <a href="tel:+79805470406" className="hover:text-[#0F172A] tabular-nums transition-colors">
            +7 (980) 547-04-06
          </a>{' '}
          ·{' '}
          <a href="mailto:info@grafa-doc.ru" className="hover:text-[#0F172A] transition-colors">
            info@grafa-doc.ru
          </a>
        </p>
      </div>

      {/* Верхняя официальная плашка о статусе демонстрационного прототипа */}
      <div className="rounded-[12px] border border-[#0F996A]/35 bg-[#F4FBF8] px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#0F996A] uppercase tracking-[0.06em]">
            Официальное уведомление о статусе ресурса
          </p>
          <p className="text-sm text-[#1E293B] leading-relaxed">
            Настоящий сайт является{' '}
            <strong className="text-[#0F172A]">демонстрационным прототипом</strong> программного
            комплекса «Графа» без серверного сбора и хранения персональных данных. Все заявленные
            функции продукта реализуемы и доступны к заказу — для обсуждения и показа свяжитесь
            напрямую по телефону.
          </p>
        </div>
        <a
          href="tel:+79805470406"
          className="btn-grafa-green inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 tabular-nums"
        >
          <Phone className="w-4 h-4" />
          +7 (980) 547-04-06
        </a>
      </div>

      {/* Единый каталог документов */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {DOC_CARDS.map((card) => {
          const Icon = card.icon;
          const active = docId === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => onSelectDoc(card.id)}
              className={`text-left rounded-[12px] p-4 transition-all flex items-start gap-3 ${
                active
                  ? 'card-light-featured text-[#0F172A]'
                  : 'card-light card-light-interactive text-[#334155]'
              }`}
            >
              <Icon
                className={`w-5 h-5 shrink-0 mt-0.5 ${
                  active ? 'text-[#0F996A]' : 'text-[#64748B]'
                }`}
              />
              <div className="min-w-0">
                <p className="text-[13.5px] font-semibold leading-snug text-[#0F172A]">
                  {card.title}
                </p>
                <p className="text-[11px] mt-0.5 text-[#64748B]">{card.subtitle}</p>
              </div>
            </button>
          );
        })}
      </div>

      <article className="card-light rounded-[14px] p-6 md:p-10 text-[#334155] leading-relaxed space-y-6">
        {docId === 'status' && (
          <>
            <header className="border-b border-[#E5ECF3] pb-5 space-y-1.5">
              <p className="text-xs text-[#0F996A] font-semibold">
                Демонстрационная площадка · Ст. 437 ГК РФ и ФЗ № 152-ФЗ
              </p>
              <h2 className="text-xl md:text-2xl font-bold text-[#0F172A]">
                Статус демонстрационного прототипа и порядок обращения
              </h2>
            </header>

            <div className="space-y-4 text-sm md:text-base">
              <p>
                <strong className="text-[#0F172A]">
                  1. Демонстрационный статус веб-сайта (Прототип).
                </strong>{' '}
                Настоящий веб-ресурс представляет собой{' '}
                <strong className="text-[#0F172A]">
                  интерактивный демонстрационный прототип (презентационную версию)
                </strong>{' '}
                сайта программного продукта «Графа». Сайт размещён на демонстрационном хостинге
                исключительно в ознакомительных и презентационных целях — для наглядного показа
                возможностей, интерфейса и принципа работы программы.
              </p>

              <p>
                <strong className="text-[#0F172A]">
                  2. Реализуемость программного продукта и заказ внедрения.
                </strong>{' '}
                Несмотря на демонстрационный статус данного веб-сайта, сам программный комплекс
                «Графа», описанный функционал локальной генерации документов Word (.docx) и PDF из
                таблиц Excel, комплект поставки и индивидуальная настройка фирменных шаблонов{' '}
                <strong className="text-[#0F172A]">
                  являются полностью реализуемыми и доступными к заказу и внедрению
                </strong>
                . Итоговая комплектация, стоимость и сроки согласуются индивидуально и закрепляются
                в отдельном договоре.
              </p>

              <p>
                <strong className="text-[#0F172A]">
                  3. Отсутствие сбора и хранения персональных данных на сервере хостинга.
                </strong>{' '}
                Данная демонстрационная версия является статическим веб-приложением: на серверах
                хостинга <strong className="text-[#0F172A]">отсутствует база данных</strong>,
                серверный приём, запись, накопление и хранение персональных данных посетителей{' '}
                <strong className="text-[#0F172A]">не осуществляются</strong>. Все вычисления в
                разделе «Обучение» (включая формирование файлов DOCX, PDF и ZIP) происходят
                исключительно локально в браузере пользователя. Форма заявки формирует черновик
                обращения на устройстве пользователя без отправки на сторонние серверы.
              </p>

              <p>
                <strong className="text-[#0F172A]">4. Не является публичной офертой.</strong>{' '}
                Размещённые на демонстрационном сайте цены, сроки акций, шаблоны, расчёты и описания
                носят информационно-презентационный характер и не являются публичной офертой в
                смысле ст. 437 Гражданского кодекса РФ. Онлайн-оплата и автоматическое заключение
                договоров на данной площадке не производятся.
              </p>

              <div className="rounded-[12px] bg-[#F8FAFC] border border-[#DCE6F0] p-5 space-y-2">
                <p className="text-sm font-bold text-[#0F172A]">
                  5. Если проект «Графа» вас заинтересовал — свяжитесь напрямую:
                </p>
                <p className="text-sm text-[#334155]">
                  По вопросам живой демонстрации, приобретения программы, разработки под задачи
                  вашей компании или настройки фирменных шаблонов обращайтесь напрямую к
                  разработчику — <strong className="text-[#0F172A]">Сальникову Дмитрию Алексеевичу</strong>:
                </p>
                <ul className="space-y-1 text-sm text-[#0F172A] font-medium pt-1">
                  <li>
                    Телефон:{' '}
                    <a
                      href="tel:+79805470406"
                      className="text-[#0F996A] underline hover:text-[#0C835A] tabular-nums"
                    >
                      +7 (980) 547-04-06
                    </a>
                  </li>
                  <li>
                    Электронная почта:{' '}
                    <a
                      href="mailto:info@grafa-doc.ru"
                      className="text-[#0F996A] underline hover:text-[#0C835A]"
                    >
                      info@grafa-doc.ru
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </>
        )}

        {docId === 'privacy' && (
          <>
            <header className="border-b border-[#E5ECF3] pb-5 space-y-1.5">
              <p className="text-xs text-[#0F996A] font-semibold">
                Редакция от 10.12.2026 · ФЗ от 27.07.2006 № 152-ФЗ «О персональных данных»
              </p>
              <h2 className="text-xl md:text-2xl font-bold text-[#0F172A]">
                Политика в отношении обработки персональных данных
              </h2>
            </header>

            <section className="space-y-2.5 text-sm md:text-base">
              <h3 className="text-base font-semibold text-[#0F172A]">
                1. Общие положения, статус прототипа и сведения об Операторе
              </h3>
              <p>
                1.1. Настоящая Политика разработана в соответствии с ч. 2 ст. 18.1 Федерального
                закона от 27.07.2006 № 152-ФЗ «О персональных данных» (с учётом изменений 2025–2026
                гг.) и описывает принципы защиты персональных данных при обращении по проекту{' '}
                <strong className="text-[#0F172A]">«Графа»</strong>.
              </p>
              <p>
                1.2. Текущая версия веб-сайта является{' '}
                <strong className="text-[#0F172A]">демонстрационным прототипом</strong> и не
                выполняет серверный сбор, запись или хранение персональных данных посетителей на
                серверах хостинга. Вся коммуникация и передача сведений для заключения договора
                осуществляются напрямую по инициативе обратившегося лица по телефону{' '}
                <strong className="text-[#0F172A] tabular-nums">+7 (980) 547-04-06</strong> или
                электронной почте.
              </p>
              <p>
                1.3. Правообладателем и лицом, ответственным за обработку данных при прямом
                обращении, является{' '}
                <strong className="text-[#0F172A]">Сальников Дмитрий Алексеевич</strong> (email:{' '}
                <a
                  href="mailto:info@grafa-doc.ru"
                  className="text-[#0F996A] underline hover:text-[#0C835A]"
                >
                  info@grafa-doc.ru
                </a>
                , телефон: +7 (980) 547-04-06).
              </p>
            </section>

            <section className="space-y-2.5 text-sm md:text-base">
              <h3 className="text-base font-semibold text-[#0F172A]">
                2. Цели обработки при прямом обращении клиента
              </h3>
              <p>
                При самостоятельном обращении клиента по телефону или электронной почте сведения
                используются строго в рамках конкретных целей:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong className="text-[#0F172A]">
                    Проведение демонстрации и консультации:
                  </strong>{' '}
                  имя, контактный телефон, адрес электронной почты, наименование организации и
                  описание задачи.
                </li>
                <li>
                  <strong className="text-[#0F172A]">
                    Заключение и исполнение договора поставки ПО (счёт, ЭДО, доставка комплекта):
                  </strong>{' '}
                  ФИО представителя, реквизиты организации/ИП, контактный телефон, email, адрес
                  доставки.
                </li>
              </ul>
              <p>
                Специальные категории персональных данных и биометрические данные не собираются и не
                обрабатываются.
              </p>
            </section>

            <section className="space-y-2.5 text-sm md:text-base">
              <h3 className="text-base font-semibold text-[#0F172A]">
                3. Локализация в РФ, автономность ПО и уничтожение данных
              </h3>
              <p>
                3.1. На демонстрационном веб-сайте базы данных и серверное хранение ПДн отсутствуют;
                запись ПДн граждан РФ на иностранные серверы не производится (ч. 5 ст. 18 ФЗ №
                152-ФЗ). При переходе к коммерческому взаимодействию учёт обращений и договорных
                документов ведётся исключительно на территории Российской Федерации.
              </p>
              <p>
                3.2. Само программное обеспечение «Графа» работает 100% локально на компьютере
                пользователя без подключения к сети Интернет; обрабатываемые файлы Excel и Word
                разработчику не передаются.
              </p>
              <p>
                3.3. Полученные при прямом обращении данные хранятся до достижения целей обработки,
                сроков хранения первичных документов по ФЗ № 402-ФЗ (при заключении договора) либо
                до отзыва согласия субъектом. Уничтожение данных подтверждается актом в порядке
                приказа Роскомнадзора № 179.
              </p>
            </section>

            <section className="space-y-2.5 text-sm md:text-base">
              <h3 className="text-base font-semibold text-[#0F172A]">
                4. Права субъекта ПДн и отзыв согласия
              </h3>
              <p>
                Субъект персональных данных вправе запросить сведения об обработке своих данных,
                потребовать их уточнения или уничтожения, а также отозвать согласие, направив
                обращение на{' '}
                <a
                  href="mailto:info@grafa-doc.ru"
                  className="text-[#0F996A] underline hover:text-[#0C835A]"
                >
                  info@grafa-doc.ru
                </a>{' '}
                или сообщив по телефону +7 (980) 547-04-06. Обработка прекращается в срок не позднее
                10 рабочих дней.
              </p>
            </section>
          </>
        )}

        {docId === 'consent' && (
          <>
            <header className="border-b border-[#E5ECF3] pb-5 space-y-1.5">
              <p className="text-xs text-[#0F996A] font-semibold">
                Типовая форма отдельного документа по ст. 9 ФЗ № 152-ФЗ (ред. 2025–2026 гг.)
              </p>
              <h2 className="text-xl md:text-2xl font-bold text-[#0F172A]">
                Согласие на обработку персональных данных
              </h2>
            </header>

            <div className="space-y-4 text-sm md:text-base">
              <p>
                Настоящий текст является типовой формой отдельного согласия (не включён в оферту или
                иные соглашения). Поскольку текущая версия сайта функционирует в режиме{' '}
                <strong className="text-[#0F172A]">демонстрационного прототипа</strong> без
                серверного сбора данных, передача сведений осуществляется только при самостоятельном
                направлении письма или звонке пользователем в адрес{' '}
                <strong className="text-[#0F172A]">Сальникова Дмитрия Алексеевича</strong> (email:{' '}
                <a
                  href="mailto:info@grafa-doc.ru"
                  className="text-[#0F996A] underline hover:text-[#0C835A]"
                >
                  info@grafa-doc.ru
                </a>
                , тел.: +7 (980) 547-04-06).
              </p>
              <p>
                <strong className="text-[#0F172A]">1. Перечень персональных данных:</strong> имя
                (ФИО), номер контактного телефона, адрес электронной почты, наименование организации
                (ИП), а также сведения, добровольно указанные в тексте обращения.
              </p>
              <p>
                <strong className="text-[#0F172A]">2. Цели обработки:</strong> обратная связь по
                телефону или электронной почте, проведение демонстрации ПО «Графа», консультация по
                настройке шаблонов Word, подготовка коммерческого предложения, счёта и лицензионного
                договора.
              </p>
              <p>
                <strong className="text-[#0F172A]">3. Способы обработки:</strong> сбор, запись,
                систематизация, хранение, уточнение, использование и уничтожение данных на
                территории РФ без трансграничной передачи.
              </p>
              <p>
                <strong className="text-[#0F172A]">4. Срок действия и порядок отзыва:</strong>{' '}
                согласие действует до достижения целей обработки либо до момента отзыва путём
                направления уведомления на{' '}
                <a
                  href="mailto:info@grafa-doc.ru"
                  className="text-[#0F996A] underline hover:text-[#0C835A]"
                >
                  info@grafa-doc.ru
                </a>
                ; обработка прекращается в течение 10 рабочих дней.
              </p>
            </div>
          </>
        )}

        {docId === 'license' && (
          <>
            <header className="border-b border-[#E5ECF3] pb-5 space-y-1.5">
              <p className="text-xs text-[#0F996A] font-semibold">
                Гражданский кодекс РФ, ст. 437, ст. 1235 и ст. 1286
              </p>
              <h2 className="text-xl md:text-2xl font-bold text-[#0F172A]">
                Условия лицензирования и поставки ПО «Графа»
              </h2>
            </header>

            <div className="space-y-4 text-sm md:text-base">
              <p>
                <strong className="text-[#0F172A]">1. Правообладатель и предмет.</strong>{' '}
                Правообладатель — Сальников Дмитрий Алексеевич. Пользователю предоставляется простая
                (неисключительная) бессрочная лицензия на использование программы для ЭВМ «Графа»
                для ОС Windows на территории Российской Федерации, включая базовые примеры шаблонов
                и помощь в настройке до 5 рабочих документов Word в рамках пилотного запуска.
              </p>
              <p>
                <strong className="text-[#0F172A]">2. Ориентировочная стоимость и документы.</strong>{' '}
                Ориентировочная стоимость единой лицензии и акционных условий указывается на
                демонстрационном сайте в справочных целях. Для юридических лиц и ИП при заказе
                оформляется индивидуальный лицензионный договор, счёт на безналичную оплату и
                закрывающие документы (бумажный акт передачи прав либо УПД актуального формата ФНС
                5.03 по ЭДО).
              </p>
              <p>
                <strong className="text-[#0F172A]">3. Индивидуальная настройка шаблонов.</strong>{' '}
                Разметка и настройка индивидуальных корпоративных шаблонов Word под базу Excel
                заказчика согласуются отдельно; стоимость определяется индивидуально после оценки
                документов.
              </p>
              <p>
                <strong className="text-[#0F172A]">4. Вариант поставки.</strong> Электронный
                автономный дистрибутив программы для ОС Windows, бессрочный лицензионный ключ,
                руководство пользователя в формате PDF и помощь в настройке до 5 ваших шаблонов Word.
              </p>
              <p>
                <strong className="text-[#0F172A]">
                  5. Прототипный характер сайта и отсутствие публичной оферты.
                </strong>{' '}
                Данный веб-сайт является демонстрационным прототипом; все описанные решения
                реализуемы и доступны к заказу по индивидуальному обращению по телефону{' '}
                <a
                  href="tel:+79805470406"
                  className="font-semibold text-[#0F172A] hover:text-[#0F996A] tabular-nums"
                >
                  +7 (980) 547-04-06
                </a>{' '}
                или email{' '}
                <a
                  href="mailto:info@grafa-doc.ru"
                  className="font-semibold text-[#0F996A] underline hover:text-[#0C835A]"
                >
                  info@grafa-doc.ru
                </a>
                . Материалы сайта не являются публичной офертой в соответствии со ст. 437 ГК РФ.
              </p>
            </div>
          </>
        )}

        {docId === 'cookies' && (
          <>
            <header className="border-b border-[#E5ECF3] pb-5 space-y-1.5">
              <p className="text-xs text-[#0F996A] font-semibold">
                Редакция от 10.12.2026 · Технические данные демонстрационного сайта
              </p>
              <h2 className="text-xl md:text-2xl font-bold text-[#0F172A]">
                Политика использования файлов cookie и локального хранилища
              </h2>
            </header>

            <div className="space-y-4 text-sm md:text-base">
              <p>
                1. Демонстрационный сайт проекта «Графа» (Сальников Дмитрий Алексеевич) использует
                исключительно минимальные технические данные браузера (localStorage) для запоминания
                скрытия информационного баннера. Серверные сессии, базы данных и сбор персональных
                данных на сайте отсутствуют.
              </p>

              <div className="border border-[#DCE6F0] rounded-[10px] overflow-hidden text-xs sm:text-sm">
                <div className="grid grid-cols-3 bg-[#F8FAFC] px-4 py-2.5 font-semibold text-[#0F172A] border-b border-[#DCE6F0]">
                  <span>Категория данных</span>
                  <span>Назначение</span>
                  <span>Срок хранения</span>
                </div>
                <div className="grid grid-cols-3 px-4 py-2.5">
                  <span className="font-medium text-[#0F172A]">Отметка cookie-баннера</span>
                  <span>Запоминание факта ознакомления с уведомлением в вашем браузере</span>
                  <span>Локально до очистки браузера</span>
                </div>
              </div>

              <p>
                2. Сторонние рекламные трекеры, ретаргетинговые пиксели, веб-аналитика и системы
                межсайтового отслеживания на сайте отсутствуют.
              </p>
              <p>
                3. Вы вправе в любой момент ограничить или отключить сохранение файлов cookie в
                настройках вашего браузера.
              </p>
            </div>
          </>
        )}
      </article>
    </div>
  );
}
