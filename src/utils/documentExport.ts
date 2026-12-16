export interface ExportTableRow {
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

export type ExportTemplateKey = 'contract' | 'act' | 'consent';
export type ExportOutlineStyle = 'solid' | 'dashed' | 'none';
export type ExportFieldGroup = 'company' | 'fio' | 'sum' | 'service' | 'meta';

export interface ExportFieldStyleConfig {
  bold: boolean;
  italic: boolean;
  underline: boolean;
  fontSize: number; // 12 | 13.5 | 15.5
  textColor: string;
  bgColor: string;
  outlineStyle: ExportOutlineStyle;
  outlineColor: string;
}

export type ExportStyleMap = Record<ExportFieldGroup, ExportFieldStyleConfig>;

function stripHash(hex: string): string {
  return hex.replace('#', '').toUpperCase();
}

function sanitizeFilePart(value: string): string {
  return value
    .replace(/[«»"'\\/:*?<>|]/g, '')
    .trim()
    .replace(/\s+/g, '_')
    .slice(0, 36);
}

function buildFilename(row: ExportTableRow, template: ExportTemplateKey, ext: 'docx' | 'pdf'): string {
  const prefix =
    template === 'act' ? 'Акт' : template === 'consent' ? 'Согласие_ПДн' : 'Договор';
  const num = sanitizeFilePart(row.docNumber || String(row.id));
  const org = sanitizeFilePart(row.company || row.fio || 'Клиент');
  return `${prefix}_${num}_${org}.${ext}`;
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function mapDocxHalfPoints(fontSize: number): number {
  if (fontSize <= 12) return 20; // 10 pt
  if (fontSize >= 15) return 26; // 13 pt
  return 22; // 11 pt
}

function mapPdfFontSize(fontSize: number): number {
  if (fontSize <= 12) return 9.5;
  if (fontSize >= 15) return 12.5;
  return 11;
}

async function createDocxBlob(
  row: ExportTableRow,
  template: ExportTemplateKey,
  styles: ExportStyleMap,
  vatFormatted: string
): Promise<Blob> {
  const {
    AlignmentType,
    BorderStyle,
    Document,
    Packer,
    Paragraph,
    ShadingType,
    Table,
    TableCell,
    TableRow,
    TextRun,
    UnderlineType,
    WidthType,
  } = await import('docx');

  const FONT = 'Calibri';

  const plainRun = (text: string, opts?: { bold?: boolean; size?: number; color?: string }) =>
    new TextRun({
      text,
      font: FONT,
      bold: opts?.bold ?? false,
      size: opts?.size ?? 22,
      color: opts?.color ?? '1E293B',
    });

  const styledField = (text: string, group: ExportFieldGroup) => {
    const s = styles[group];
    const hasBg = s.bgColor !== 'transparent';
    const hasBorder = s.outlineStyle !== 'none';

    return new TextRun({
      text: text || '—',
      font: FONT,
      bold: s.bold,
      italics: s.italic,
      underline: s.underline ? { type: UnderlineType.SINGLE } : undefined,
      size: mapDocxHalfPoints(s.fontSize),
      color: stripHash(s.textColor),
      shading: hasBg
        ? {
            type: ShadingType.CLEAR,
            color: 'auto',
            fill: stripHash(s.bgColor),
          }
        : undefined,
      border: hasBorder
        ? {
            style: s.outlineStyle === 'dashed' ? BorderStyle.DASHED : BorderStyle.SINGLE,
            size: 6,
            color: stripHash(s.outlineColor),
            space: 1,
          }
        : undefined,
    });
  };

  const docTitle =
    template === 'act'
      ? 'АКТ СДАЧИ-ПРИЁМКИ РАБОТ'
      : template === 'consent'
        ? 'СОГЛАСИЕ НА ОБРАБОТКУ ПЕРСОНАЛЬНЫХ ДАННЫХ'
        : 'ДОГОВОР ОКАЗАНИЯ УСЛУГ';

  const noBorders = {
    top: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    insideHorizontal: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    insideVertical: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  };

  const headerRowTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: noBorders,
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 50, type: WidthType.PERCENTAGE },
            children: [
              new Paragraph({
                children: [plainRun('г. ', { color: '475569' }), styledField(row.city, 'meta')],
              }),
            ],
          }),
          new TableCell({
            width: { size: 50, type: WidthType.PERCENTAGE },
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [plainRun('от ', { color: '475569' }), styledField(row.date, 'meta')],
              }),
            ],
          }),
        ],
      }),
    ],
  });

  const bodyElements: (InstanceType<typeof Paragraph> | InstanceType<typeof Table>)[] = [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
      children: [
        plainRun(`${docTitle} № `, { bold: true, size: 28, color: '0F172A' }),
        styledField(row.docNumber, 'meta'),
      ],
    }),
    headerRowTable,
    new Paragraph({ spacing: { after: 140 }, children: [] }),
  ];

  if (template === 'contract') {
    bodyElements.push(
      new Paragraph({
        spacing: { after: 200, line: 300 },
        children: [
          styledField(row.company, 'company'),
          plainRun(' (ИНН '),
          styledField(row.inn, 'meta'),
          plainRun('), именуемое «Заказчик», в лице руководителя '),
          styledField(row.fio, 'fio'),
          plainRun(
            ', действующего на основании Устава, и ООО «Вектор» («Исполнитель») заключили настоящий Договор:'
          ),
        ],
      }),
      new Paragraph({
        spacing: { before: 120, after: 80 },
        children: [plainRun('1. ПРЕДМЕТ И СРОКИ ИСПОЛНЕНИЯ', { bold: true, size: 22, color: '0F172A' })],
      }),
      new Paragraph({
        spacing: { after: 200, line: 300 },
        children: [
          plainRun('Исполнитель обязуется выполнить: '),
          styledField(row.service, 'service'),
          plainRun('. Срок исполнения — '),
          styledField(row.term, 'meta'),
          plainRun(' с даты подписания.'),
        ],
      }),
      new Paragraph({
        spacing: { before: 120, after: 80 },
        children: [plainRun('2. СТОИМОСТЬ И ПОРЯДОК РАСЧЁТОВ', { bold: true, size: 22, color: '0F172A' })],
      }),
      new Paragraph({
        spacing: { after: 320, line: 300 },
        children: [
          plainRun('Стоимость услуг составляет '),
          styledField(row.sum, 'sum'),
          plainRun(', в т.ч. НДС 22% — '),
          styledField(vatFormatted, 'sum'),
          plainRun('. Оплата по счёту в течение 5 банковских дней.'),
        ],
      }),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        borders: {
          ...noBorders,
          top: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
        },
        rows: [
          new TableRow({
            children: [
              new TableCell({
                width: { size: 50, type: WidthType.PERCENTAGE },
                margins: { top: 140, right: 120 },
                children: [
                  new Paragraph({
                    spacing: { after: 80 },
                    children: [plainRun('Заказчик:', { bold: true, color: '0F172A' })],
                  }),
                  new Paragraph({
                    spacing: { after: 120 },
                    children: [styledField(row.company, 'company')],
                  }),
                  new Paragraph({
                    children: [plainRun('___________ / '), styledField(row.fio, 'fio')],
                  }),
                ],
              }),
              new TableCell({
                width: { size: 50, type: WidthType.PERCENTAGE },
                margins: { top: 140, left: 120 },
                children: [
                  new Paragraph({
                    spacing: { after: 80 },
                    children: [plainRun('Исполнитель:', { bold: true, color: '0F172A' })],
                  }),
                  new Paragraph({
                    spacing: { after: 120 },
                    children: [plainRun('ООО «Вектор» (ИНН 7704318920)', { color: '334155' })],
                  }),
                  new Paragraph({
                    children: [plainRun('___________ / Сальников Д. А. (М.П.)', { color: '334155' })],
                  }),
                ],
              }),
            ],
          }),
        ],
      })
    );
  } else if (template === 'act') {
    const gridBorder = { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' };
    bodyElements.push(
      new Paragraph({
        spacing: { after: 220, line: 300 },
        children: [
          plainRun('Исполнитель ООО «Вектор» и Заказчик '),
          styledField(row.company, 'company'),
          plainRun(' (ИНН '),
          styledField(row.inn, 'meta'),
          plainRun(') в лице '),
          styledField(row.fio, 'fio'),
          plainRun(' составили Акт к Договору № '),
          styledField(row.docNumber, 'meta'),
          plainRun(':'),
        ],
      }),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        borders: {
          top: gridBorder,
          bottom: gridBorder,
          left: gridBorder,
          right: gridBorder,
          insideHorizontal: gridBorder,
          insideVertical: gridBorder,
        },
        rows: [
          new TableRow({
            children: [
              new TableCell({
                width: { size: 52, type: WidthType.PERCENTAGE },
                shading: { type: ShadingType.CLEAR, color: 'auto', fill: 'F8FAFC' },
                margins: { top: 100, bottom: 100, left: 120, right: 120 },
                children: [
                  new Paragraph({
                    children: [plainRun('Наименование работ', { bold: true, size: 20, color: '0F172A' })],
                  }),
                ],
              }),
              new TableCell({
                width: { size: 24, type: WidthType.PERCENTAGE },
                shading: { type: ShadingType.CLEAR, color: 'auto', fill: 'F8FAFC' },
                margins: { top: 100, bottom: 100, left: 120, right: 120 },
                children: [
                  new Paragraph({
                    alignment: AlignmentType.RIGHT,
                    children: [plainRun('Срок', { bold: true, size: 20, color: '0F172A' })],
                  }),
                ],
              }),
              new TableCell({
                width: { size: 24, type: WidthType.PERCENTAGE },
                shading: { type: ShadingType.CLEAR, color: 'auto', fill: 'F8FAFC' },
                margins: { top: 100, bottom: 100, left: 120, right: 120 },
                children: [
                  new Paragraph({
                    alignment: AlignmentType.RIGHT,
                    children: [plainRun('Сумма', { bold: true, size: 20, color: '0F172A' })],
                  }),
                ],
              }),
            ],
          }),
          new TableRow({
            children: [
              new TableCell({
                margins: { top: 110, bottom: 110, left: 120, right: 120 },
                children: [new Paragraph({ children: [styledField(row.service, 'service')] })],
              }),
              new TableCell({
                margins: { top: 110, bottom: 110, left: 120, right: 120 },
                children: [
                  new Paragraph({
                    alignment: AlignmentType.RIGHT,
                    children: [styledField(row.term, 'meta')],
                  }),
                ],
              }),
              new TableCell({
                margins: { top: 110, bottom: 110, left: 120, right: 120 },
                children: [
                  new Paragraph({
                    alignment: AlignmentType.RIGHT,
                    children: [styledField(row.sum, 'sum')],
                  }),
                ],
              }),
            ],
          }),
          new TableRow({
            children: [
              new TableCell({
                shading: { type: ShadingType.CLEAR, color: 'auto', fill: 'F8FAFC' },
                margins: { top: 100, bottom: 100, left: 120, right: 120 },
                children: [
                  new Paragraph({
                    children: [
                      plainRun('В т.ч. НДС 22%: ', { bold: true, size: 20 }),
                      styledField(vatFormatted, 'sum'),
                    ],
                  }),
                ],
              }),
              new TableCell({
                shading: { type: ShadingType.CLEAR, color: 'auto', fill: 'F8FAFC' },
                margins: { top: 100, bottom: 100, left: 120, right: 120 },
                children: [
                  new Paragraph({
                    alignment: AlignmentType.RIGHT,
                    children: [plainRun('Итого:', { bold: true, size: 20, color: '475569' })],
                  }),
                ],
              }),
              new TableCell({
                shading: { type: ShadingType.CLEAR, color: 'auto', fill: 'F8FAFC' },
                margins: { top: 100, bottom: 100, left: 120, right: 120 },
                children: [
                  new Paragraph({
                    alignment: AlignmentType.RIGHT,
                    children: [styledField(row.sum, 'sum')],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      new Paragraph({
        spacing: { before: 220, after: 300, line: 280 },
        children: [
          plainRun(
            'Претензий по объёму, качеству и срокам оказания услуг Заказчик не имеет.',
            { color: '334155' }
          ),
        ],
      }),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        borders: {
          ...noBorders,
          top: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
        },
        rows: [
          new TableRow({
            children: [
              new TableCell({
                width: { size: 50, type: WidthType.PERCENTAGE },
                margins: { top: 140 },
                children: [
                  new Paragraph({
                    children: [plainRun('От Заказчика: ________ / '), styledField(row.fio, 'fio')],
                  }),
                ],
              }),
              new TableCell({
                width: { size: 50, type: WidthType.PERCENTAGE },
                margins: { top: 140 },
                children: [
                  new Paragraph({
                    alignment: AlignmentType.RIGHT,
                    children: [plainRun('От Исполнителя: ________ / Сальников Д. А.')],
                  }),
                ],
              }),
            ],
          }),
        ],
      })
    );
  } else {
    bodyElements.push(
      new Paragraph({
        spacing: { after: 200, line: 300 },
        children: [
          plainRun('Я, '),
          styledField(row.fio, 'fio'),
          plainRun(', представитель '),
          styledField(row.company, 'company'),
          plainRun(' (ИНН '),
          styledField(row.inn, 'meta'),
          plainRun('), в соответствии со ст. 9 ФЗ № 152-ФЗ даю согласие на обработку персональных данных по Договору № '),
          styledField(row.docNumber, 'meta'),
          plainRun(' от '),
          styledField(row.date, 'meta'),
          plainRun('.'),
        ],
      }),
      new Paragraph({
        spacing: { before: 100, after: 80 },
        children: [
          plainRun('1. ЦЕЛЬ И УСЛОВИЯ ОБРАБОТКИ (152-ФЗ)', { bold: true, size: 22, color: '0F172A' }),
        ],
      }),
      new Paragraph({
        spacing: { after: 320, line: 300 },
        children: [
          plainRun('Цель: исполнение услуг «'),
          styledField(row.service, 'service'),
          plainRun('» на сумму '),
          styledField(row.sum, 'sum'),
          plainRun(
            '. Обработка осуществляется локально на территории Российской Федерации без трансграничной передачи.'
          ),
        ],
      }),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        borders: {
          ...noBorders,
          top: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
        },
        rows: [
          new TableRow({
            children: [
              new TableCell({
                width: { size: 55, type: WidthType.PERCENTAGE },
                margins: { top: 140 },
                children: [
                  new Paragraph({
                    children: [plainRun('Субъект ПДн: '), styledField(row.fio, 'fio')],
                  }),
                ],
              }),
              new TableCell({
                width: { size: 45, type: WidthType.PERCENTAGE },
                margins: { top: 140 },
                children: [
                  new Paragraph({
                    alignment: AlignmentType.RIGHT,
                    children: [plainRun('Подпись: ________ · '), styledField(row.date, 'meta')],
                  }),
                ],
              }),
            ],
          }),
        ],
      })
    );
  }

  bodyElements.push(
    new Paragraph({
      spacing: { before: 420 },
      alignment: AlignmentType.RIGHT,
      children: [
        plainRun('Сформировано локально в тренажёре «ГРАФА»', { size: 17, color: '94A3B8' }),
      ],
    })
  );

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 1134,
              right: 850,
              bottom: 1134,
              left: 1417,
            },
          },
        },
        children: bodyElements,
      },
    ],
  });

  return Packer.toBlob(doc);
}

let pdfFontsRegistered = false;

async function createPdfBlob(
  row: ExportTableRow,
  template: ExportTemplateKey,
  styles: ExportStyleMap,
  vatFormatted: string
): Promise<Blob> {
  const [pdfMakeModule, vfsModule] = await Promise.all([
    import('pdfmake/build/pdfmake'),
    import('pdfmake/build/vfs_fonts'),
  ]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pdfMake: any = (pdfMakeModule as any).default ?? pdfMakeModule;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const vfs: any = (vfsModule as any).default ?? vfsModule;

  if (!pdfFontsRegistered) {
    if (typeof pdfMake.addVirtualFileSystem === 'function') {
      pdfMake.addVirtualFileSystem(vfs);
    } else {
      pdfMake.vfs = vfs;
    }
    pdfMake.fonts = {
      Roboto: {
        normal: 'Roboto-Regular.ttf',
        bold: 'Roboto-Medium.ttf',
        italics: 'Roboto-Italic.ttf',
        bolditalics: 'Roboto-MediumItalic.ttf',
      },
    };
    pdfFontsRegistered = true;
  }

  const styledSpan = (text: string, group: ExportFieldGroup) => {
    const s = styles[group];
    const hasBg = s.bgColor !== 'transparent';
    return {
      text: text || '—',
      bold: s.bold,
      italics: s.italic,
      decoration: s.underline ? 'underline' : undefined,
      fontSize: mapPdfFontSize(s.fontSize),
      color: s.textColor,
      background: hasBg ? s.bgColor : s.outlineStyle !== 'none' ? '#F8FAFC' : undefined,
    };
  };

  const docTitle =
    template === 'act'
      ? 'АКТ СДАЧИ-ПРИЁМКИ РАБОТ'
      : template === 'consent'
        ? 'СОГЛАСИЕ НА ОБРАБОТКУ ПЕРСОНАЛЬНЫХ ДАННЫХ'
        : 'ДОГОВОР ОКАЗАНИЯ УСЛУГ';

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const content: any[] = [
    {
      alignment: 'center',
      margin: [0, 0, 0, 14],
      text: [
        { text: `${docTitle} № `, bold: true, fontSize: 14, color: '#0F172A' },
        styledSpan(row.docNumber, 'meta'),
      ],
    },
    {
      columns: [
        { text: [{ text: 'г. ', color: '#475569' }, styledSpan(row.city, 'meta')] },
        {
          alignment: 'right',
          text: [{ text: 'от ', color: '#475569' }, styledSpan(row.date, 'meta')],
        },
      ],
      margin: [0, 0, 0, 16],
    },
  ];

  if (template === 'contract') {
    content.push(
      {
        margin: [0, 0, 0, 14],
        lineHeight: 1.45,
        text: [
          styledSpan(row.company, 'company'),
          ' (ИНН ',
          styledSpan(row.inn, 'meta'),
          '), именуемое «Заказчик», в лице руководителя ',
          styledSpan(row.fio, 'fio'),
          ', действующего на основании Устава, и ООО «Вектор» («Исполнитель») заключили настоящий Договор:',
        ],
      },
      {
        text: '1. ПРЕДМЕТ И СРОКИ ИСПОЛНЕНИЯ',
        bold: true,
        fontSize: 10.5,
        color: '#0F172A',
        margin: [0, 4, 0, 5],
      },
      {
        margin: [0, 0, 0, 14],
        lineHeight: 1.45,
        text: [
          'Исполнитель обязуется выполнить: ',
          styledSpan(row.service, 'service'),
          '. Срок исполнения — ',
          styledSpan(row.term, 'meta'),
          ' с даты подписания.',
        ],
      },
      {
        text: '2. СТОИМОСТЬ И ПОРЯДОК РАСЧЁТОВ',
        bold: true,
        fontSize: 10.5,
        color: '#0F172A',
        margin: [0, 4, 0, 5],
      },
      {
        margin: [0, 0, 0, 24],
        lineHeight: 1.45,
        text: [
          'Стоимость услуг составляет ',
          styledSpan(row.sum, 'sum'),
          ', в т.ч. НДС 22% — ',
          styledSpan(vatFormatted, 'sum'),
          '. Оплата по счёту в течение 5 банковских дней.',
        ],
      },
      {
        canvas: [{ type: 'line', x1: 0, y1: 0, x2: 495, y2: 0, lineWidth: 0.7, lineColor: '#CBD5E1' }],
        margin: [0, 0, 0, 12],
      },
      {
        columns: [
          {
            stack: [
              { text: 'Заказчик:', bold: true, color: '#0F172A', margin: [0, 0, 0, 4] },
              { text: [styledSpan(row.company, 'company')], margin: [0, 0, 0, 10] },
              { text: ['___________ / ', styledSpan(row.fio, 'fio')] },
            ],
          },
          {
            stack: [
              { text: 'Исполнитель:', bold: true, color: '#0F172A', margin: [0, 0, 0, 4] },
              { text: 'ООО «Вектор» (ИНН 7704318920)', color: '#334155', margin: [0, 0, 0, 10] },
              { text: '___________ / Сальников Д. А. (М.П.)', color: '#334155' },
            ],
          },
        ],
      }
    );
  } else if (template === 'act') {
    content.push(
      {
        margin: [0, 0, 0, 16],
        lineHeight: 1.45,
        text: [
          'Исполнитель ООО «Вектор» и Заказчик ',
          styledSpan(row.company, 'company'),
          ' (ИНН ',
          styledSpan(row.inn, 'meta'),
          ') в лице ',
          styledSpan(row.fio, 'fio'),
          ' составили Акт к Договору № ',
          styledSpan(row.docNumber, 'meta'),
          ':',
        ],
      },
      {
        margin: [0, 0, 0, 16],
        table: {
          headerRows: 1,
          widths: ['*', 95, 105],
          body: [
            [
              { text: 'Наименование работ', bold: true, fillColor: '#F8FAFC', color: '#0F172A' },
              { text: 'Срок', bold: true, alignment: 'right', fillColor: '#F8FAFC', color: '#0F172A' },
              { text: 'Сумма', bold: true, alignment: 'right', fillColor: '#F8FAFC', color: '#0F172A' },
            ],
            [
              { text: [styledSpan(row.service, 'service')] },
              { text: [styledSpan(row.term, 'meta')], alignment: 'right' },
              { text: [styledSpan(row.sum, 'sum')], alignment: 'right' },
            ],
            [
              {
                text: [{ text: 'В т.ч. НДС 22%: ', bold: true }, styledSpan(vatFormatted, 'sum')],
                fillColor: '#F8FAFC',
              },
              { text: 'Итого:', bold: true, alignment: 'right', fillColor: '#F8FAFC', color: '#475569' },
              { text: [styledSpan(row.sum, 'sum')], alignment: 'right', fillColor: '#F8FAFC' },
            ],
          ],
        },
        layout: {
          hLineColor: () => '#CBD5E1',
          vLineColor: () => '#CBD5E1',
          paddingLeft: () => 8,
          paddingRight: () => 8,
          paddingTop: () => 6,
          paddingBottom: () => 6,
        },
      },
      {
        text: 'Претензий по объёму, качеству и срокам оказания услуг Заказчик не имеет.',
        color: '#334155',
        margin: [0, 0, 0, 22],
      },
      {
        canvas: [{ type: 'line', x1: 0, y1: 0, x2: 495, y2: 0, lineWidth: 0.7, lineColor: '#CBD5E1' }],
        margin: [0, 0, 0, 12],
      },
      {
        columns: [
          { text: ['От Заказчика: ________ / ', styledSpan(row.fio, 'fio')] },
          { text: 'От Исполнителя: ________ / Сальников Д. А.', alignment: 'right', color: '#334155' },
        ],
      }
    );
  } else {
    content.push(
      {
        margin: [0, 0, 0, 14],
        lineHeight: 1.45,
        text: [
          'Я, ',
          styledSpan(row.fio, 'fio'),
          ', представитель ',
          styledSpan(row.company, 'company'),
          ' (ИНН ',
          styledSpan(row.inn, 'meta'),
          '), в соответствии со ст. 9 ФЗ № 152-ФЗ даю согласие на обработку персональных данных по Договору № ',
          styledSpan(row.docNumber, 'meta'),
          ' от ',
          styledSpan(row.date, 'meta'),
          '.',
        ],
      },
      {
        text: '1. ЦЕЛЬ И УСЛОВИЯ ОБРАБОТКИ (152-ФЗ)',
        bold: true,
        fontSize: 10.5,
        color: '#0F172A',
        margin: [0, 4, 0, 5],
      },
      {
        margin: [0, 0, 0, 24],
        lineHeight: 1.45,
        text: [
          'Цель: исполнение услуг «',
          styledSpan(row.service, 'service'),
          '» на сумму ',
          styledSpan(row.sum, 'sum'),
          '. Обработка осуществляется локально на территории Российской Федерации без трансграничной передачи.',
        ],
      },
      {
        canvas: [{ type: 'line', x1: 0, y1: 0, x2: 495, y2: 0, lineWidth: 0.7, lineColor: '#CBD5E1' }],
        margin: [0, 0, 0, 12],
      },
      {
        columns: [
          { text: ['Субъект ПДн: ', styledSpan(row.fio, 'fio')] },
          {
            alignment: 'right',
            text: ['Подпись: ________ · ', styledSpan(row.date, 'meta')],
          },
        ],
      }
    );
  }

  const docDefinition = {
    pageSize: 'A4',
    pageMargins: [56, 48, 42, 48],
    defaultStyle: {
      font: 'Roboto',
      fontSize: 11,
      color: '#1E293B',
    },
    footer: {
      text: 'Сформировано локально в тренажёре «ГРАФА»',
      alignment: 'right',
      fontSize: 8.5,
      color: '#94A3B8',
      margin: [0, 0, 42, 0],
    },
    content,
  };

  return pdfMake.createPdf(docDefinition).getBlob();
}

export async function downloadDocxDocument(
  row: ExportTableRow,
  template: ExportTemplateKey,
  styles: ExportStyleMap,
  vatFormatted: string
): Promise<string> {
  const blob = await createDocxBlob(row, template, styles, vatFormatted);
  const filename = buildFilename(row, template, 'docx');
  triggerBlobDownload(blob, filename);
  return filename;
}

export async function downloadPdfDocument(
  row: ExportTableRow,
  template: ExportTemplateKey,
  styles: ExportStyleMap,
  vatFormatted: string
): Promise<string> {
  const blob = await createPdfBlob(row, template, styles, vatFormatted);
  const filename = buildFilename(row, template, 'pdf');
  triggerBlobDownload(blob, filename);
  return filename;
}

export async function downloadAllZipArchive(
  rows: ExportTableRow[],
  template: ExportTemplateKey,
  styles: ExportStyleMap,
  formatVatFn: (sum: string) => string
): Promise<string> {
  const JSZipModule = await import('jszip');
  const JSZip = JSZipModule.default ?? JSZipModule;
  const zip = new JSZip();

  const docxFolder = zip.folder('Word_DOCX');
  const pdfFolder = zip.folder('PDF');

  for (const row of rows) {
    const vatFormatted = formatVatFn(row.sum);
    const [docxBlob, pdfBlob] = await Promise.all([
      createDocxBlob(row, template, styles, vatFormatted),
      createPdfBlob(row, template, styles, vatFormatted),
    ]);
    docxFolder?.file(buildFilename(row, template, 'docx'), docxBlob);
    pdfFolder?.file(buildFilename(row, template, 'pdf'), pdfBlob);
  }

  const zipBlob = await zip.generateAsync({ type: 'blob' });
  const prefix =
    template === 'act' ? 'Акты' : template === 'consent' ? 'Согласия_ПДн' : 'Договоры';
  const archiveName = `Графа_${prefix}_${rows.length}_шт.zip`;
  triggerBlobDownload(zipBlob, archiveName);
  return archiveName;
}
