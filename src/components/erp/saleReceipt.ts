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
> & { customerName?: string };

function encodeSharedReceipt(sale: SharedReceipt): string {
  // Version 1 field order is fixed so links can be decoded without a server lookup.
  const customerName = sale.customerName?.trim().replace(/\s+/g, ' ');
  const fields = [
    sale.invoiceNo, Date.parse(sale.timestamp), sale.itemName, sale.quantity,
    sale.unit, sale.rate, sale.total, sale.paymentMode, sale.isPaid,
  ];
  if (customerName && customerName !== 'Roadside Customer') fields.push(customerName);
  const bytes = new TextEncoder().encode(JSON.stringify(fields));
  const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join('');
  return '1.' + btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeCompactReceipt(encoded: string): Partial<SharedReceipt> | null {
  if (!/^[A-Za-z0-9_-]+$/.test(encoded)) return null;
  const binary = atob(encoded.replace(/-/g, '+').replace(/_/g, '/'));
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  const fields = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
  if (!Array.isArray(fields) || (fields.length !== 9 && fields.length !== 10)) return null;

  const [invoiceNo, time, itemName, quantity, unit, rate, total, paymentMode, isPaid, customerName] = fields;
  if (!Number.isFinite(time)) return null;
  const timestamp = new Date(time).toISOString();
  return { invoiceNo, timestamp, itemName, quantity, unit, rate, total, paymentMode, isPaid, customerName };
}

export function readSharedReceipt(fragment: string): SharedReceipt | null {
  try {
    const payload = fragment.slice(1);
    const data: Partial<SharedReceipt> | null = payload.startsWith('1.')
      ? decodeCompactReceipt(payload.slice(2))
      : JSON.parse(decodeURIComponent(payload));
    if (
      !data ||
      typeof data.invoiceNo !== 'string' || !data.invoiceNo.trim() ||
      typeof data.itemName !== 'string' || !data.itemName.trim() ||
      typeof data.timestamp !== 'string' || !Number.isFinite(Date.parse(data.timestamp)) ||
      (data.unit !== 'kg' && data.unit !== 'pack') ||
      ![data.quantity, data.rate, data.total].every(Number.isFinite) ||
      typeof data.isPaid !== 'boolean' ||
      (data.customerName !== undefined && typeof data.customerName !== 'string') ||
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

  const receiptLink = `https://ceeyemmarinefoods.vercel.app/receipt#${encodeSharedReceipt(sale)}`;
  const total = receiptCurrency.format(sale.total);
  const message = [
    'Dear Customer,',
    '',
    'Thank you for shopping with Ceeyem Marine Foods.',
    '',
    `Bill No. — ${sale.invoiceNo}`,
    `Total — ${total}`,
    `Payment Status — ${sale.isPaid ? 'Paid' : 'Payment Due'}`,
    '',
    'പ്രിയ ഉപഭോക്താവേ,',
    '',
    'Ceeyem മറൈൻ ഫുഡ്‌സിൽ നിന്ന് വാങ്ങിയതിന് നന്ദി.',
    '',
    `ബിൽ നമ്പർ — ${sale.invoiceNo}`,
    `ആകെ തുക — ${total}`,
    `പണമടച്ച നില — ${sale.isPaid ? 'പണം ലഭിച്ചു' : 'പണം അടയ്ക്കാനുണ്ട്'}`,
    '',
    'Use the link below to view or save your receipt.',
    'രസീത് കാണാനോ സൂക്ഷിക്കാനോ താഴെയുള്ള ലിങ്ക് ഉപയോഗിക്കുക.',
    receiptLink,
    '',
    'Regards / സ്നേഹപൂർവ്വം,',
    'Ceeyem Marine Foods',
  ].join('\n');

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
