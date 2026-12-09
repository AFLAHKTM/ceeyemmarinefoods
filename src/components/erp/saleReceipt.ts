import type { SaleRecord } from '../../types/erp';

const receiptCurrency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
});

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
  const message = [
    'Ceeyem Marine Foods',
    `Bill ${sale.invoiceNo}`,
    `${sale.itemName} · ${sale.quantity} ${sale.unit} @ ${rate}/${sale.unit}`,
    `Total: ${total}`,
    sale.isPaid ? `Paid via ${sale.paymentMode}` : `Payment due: ${total}`,
    'Thank you for shopping with us!',
  ].join('\n');

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
