import type { SaleRecord } from '../../types/erp';

export const receiptCurrency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
});

export const receiptDate = new Intl.DateTimeFormat('en-IN', {
  dateStyle: 'medium',
  timeZone: 'Asia/Kolkata',
});

export const malayalamItemNames = new Map([
  ['Ayala (Indian Mackerel)', 'അയല'],
  ['Mathi (Sardine)', 'മത്തി'],
  ['Neymeen (King Seer)', 'നെയ്മീൻ'],
  ['Chemmeen (Prawns)', 'ചെമ്മീൻ'],
  ['Koonthal (Squid)', 'കൂന്തൽ'],
  ['Karimeen (Pearl Spot)', 'കരിമീൻ'],
  ['Fresh Fish Lot', 'പുതിയ മീൻ'],
]);

export const malayalamPaymentModes = {
  Cash: 'പണം',
  UPI: 'UPI',
  Card: 'കാർഡ്',
  Credit: 'കടം',
};

export function normalizeCustomerPhone(input: string): string | undefined {
  const phone = input.trim().replace(/[\s()-]/g, '');
  if (/^\+[1-9]\d{7,14}$/.test(phone)) return phone.slice(1);
  if (/^0?[6-9]\d{9}$/.test(phone)) return `91${phone.slice(-10)}`;
  if (/^91[6-9]\d{9}$/.test(phone)) return phone;
  return undefined;
}

export type SharedReceipt = Pick<
  SaleRecord,
  'invoiceNo' | 'timestamp' | 'itemName' | 'quantity' | 'unit' | 'rate' | 'total' | 'paymentMode' | 'isPaid'
>;

export function readSharedReceipt(fragment: string): SharedReceipt | null {
  try {
    const data: Partial<SharedReceipt> | null = JSON.parse(decodeURIComponent(fragment.slice(1)));
    if (
      !data ||
      typeof data.invoiceNo !== 'string' || !data.invoiceNo.trim() ||
      typeof data.itemName !== 'string' || !data.itemName.trim() ||
      typeof data.timestamp !== 'string' || !Number.isFinite(Date.parse(data.timestamp)) ||
      (data.unit !== 'kg' && data.unit !== 'pack') ||
      ![data.quantity, data.rate, data.total].every(Number.isFinite) ||
      typeof data.isPaid !== 'boolean' ||
      !data.paymentMode || !Object.hasOwn(malayalamPaymentModes, data.paymentMode)
    ) return null;
    return data as SharedReceipt;
  } catch {
    return null;
  }
}

export function saleReceiptUrl(sale: SaleRecord): string | undefined {
  const phone = sale.customerPhone;
  if (!phone || !/^[1-9]\d{7,14}$/.test(phone)) return undefined;

  const receipt: SharedReceipt = {
    invoiceNo: sale.invoiceNo,
    timestamp: sale.timestamp,
    itemName: sale.itemName,
    quantity: sale.quantity,
    unit: sale.unit,
    rate: sale.rate,
    total: sale.total,
    paymentMode: sale.paymentMode,
    isPaid: sale.isPaid,
  };
  const receiptLink = `https://ceeyemmarinefoods.vercel.app/receipt#${encodeURIComponent(JSON.stringify(receipt))}`;
  const total = receiptCurrency.format(sale.total);
  const message = [
    'Dear Customer,',
    'പ്രിയ ഉപഭോക്താവേ,',
    '',
    'Thank you for shopping with Ceeyem Marine Foods.',
    'സീയെം മറൈൻ ഫുഡ്‌സിൽ നിന്ന് വാങ്ങിയതിന് നന്ദി.',
    '',
    `Bill No. / ബിൽ നമ്പർ: ${sale.invoiceNo}`,
    `*Total / ആകെ തുക: ${total}*`,
    sale.isPaid
      ? 'Payment status / പണമടച്ച നില: Paid / പണം ലഭിച്ചു'
      : `Balance due / അടയ്ക്കാനുള്ള തുക: ${total}`,
    '',
    'View or save your receipt using the link below.',
    'രസീത് കാണാനോ സേവ് ചെയ്യാനോ താഴെയുള്ള ലിങ്ക് ഉപയോഗിക്കുക.',
    receiptLink,
    '',
    'Regards / സ്നേഹപൂർവ്വം,',
    '*Ceeyem Marine Foods*',
  ].join('\n');

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
