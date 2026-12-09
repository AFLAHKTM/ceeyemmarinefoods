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
  const item = malayalamName ? `${malayalamName} · ${itemName}` : itemName;
  const unit = sale.unit === 'kg' ? 'കിലോ' : 'പാക്കറ്റ്';
  const message = [
    '*CEEYEM MARINE FOODS*',
    'വിൽപ്പന രസീത് · Sales Receipt',
    '',
    `ബിൽ നമ്പർ · ${sale.invoiceNo}`,
    ...(Number.isNaN(date.getTime()) ? [] : [`തീയതി · ${receiptDate.format(date)}`]),
    '',
    `ഇനം · ${item}`,
    `അളവ് · ${sale.quantity} ${unit}`,
    `നിരക്ക് · ${rate} / ${unit}`,
    '',
    `*ആകെ തുക · ${total}*`,
    sale.isPaid
      ? `പണം ലഭിച്ചു · ${malayalamPaymentModes[sale.paymentMode]}`
      : `*അടയ്ക്കാനുള്ള തുക · ${total}*`,
    '',
    'ഞങ്ങളിൽ നിന്ന് വാങ്ങിയതിന് നന്ദി!',
  ].join('\n');

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
