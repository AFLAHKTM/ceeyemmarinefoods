import type { SaleRecord } from '../../types/erp';

const receiptCurrency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
});

const receiptDate = new Intl.DateTimeFormat('en-IN', {
  dateStyle: 'medium',
  timeZone: 'Asia/Kolkata',
});

const malayalamItemNames = new Map([
  ['Ayala (Indian Mackerel)', 'അയല'],
  ['Mathi (Sardine)', 'മത്തി'],
  ['Neymeen (King Seer)', 'നെയ്മീൻ'],
  ['Chemmeen (Prawns)', 'ചെമ്മീൻ'],
  ['Koonthal (Squid)', 'കൂന്തൽ'],
  ['Karimeen (Pearl Spot)', 'കരിമീൻ'],
  ['Fresh Fish Lot', 'പുതിയ മീൻ'],
]);

const malayalamPaymentModes = {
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

export function saleReceiptUrl(sale: SaleRecord): string | undefined {
  const phone = sale.customerPhone;
  if (!phone || !/^[1-9]\d{7,14}$/.test(phone)) return undefined;

  const total = receiptCurrency.format(sale.total);
  const rate = receiptCurrency.format(sale.rate);
  const date = new Date(sale.timestamp);
  const itemName = sale.itemName.replace(/\s+/g, ' ').trim();
  const malayalamName = malayalamItemNames.get(itemName);
  const item = malayalamName ? `${itemName} / ${malayalamName}` : itemName;
  const unit = sale.unit === 'kg' ? 'kg / കിലോ' : 'pack / പാക്കറ്റ്';
  const paymentMode = malayalamPaymentModes[sale.paymentMode];
  const paidVia = paymentMode === sale.paymentMode
    ? paymentMode
    : `${sale.paymentMode} / ${paymentMode}`;
  const message = [
    '*CEEYEM MARINE FOODS*',
    'Sales Receipt / വിൽപ്പന രസീത്',
    '',
    `Bill No. / ബിൽ നമ്പർ: ${sale.invoiceNo}`,
    ...(Number.isNaN(date.getTime()) ? [] : [`Date / തീയതി: ${receiptDate.format(date)}`]),
    '',
    `Item / ഇനം: ${item}`,
    `Quantity / അളവ്: ${sale.quantity} ${unit}`,
    `Unit Price / യൂണിറ്റ് നിരക്ക്: ${rate} / ${sale.unit}`,
    '',
    `*Total / ആകെ തുക: ${total}*`,
    sale.isPaid
      ? `Paid via / പണം ലഭിച്ച രീതി: ${paidVia}`
      : `*Balance Due / അടയ്ക്കാനുള്ള തുക: ${total}*`,
    '',
    'Thank you for shopping with us.',
    'ഞങ്ങളിൽ നിന്ന് വാങ്ങിയതിന് നന്ദി.',
  ].join('\n');

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
