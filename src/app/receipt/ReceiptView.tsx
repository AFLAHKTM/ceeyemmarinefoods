'use client';

import { useEffect, useState } from 'react';
import {
  malayalamItemNames,
  malayalamPaymentModes,
  readSharedReceipt,
  receiptCurrency,
  receiptDate,
  type SharedReceipt,
} from '../../components/erp/saleReceipt';

export function ReceiptView() {
  const [receipt, setReceipt] = useState<SharedReceipt | null>();
  useEffect(() => {
    const loadReceipt = () => setReceipt(readSharedReceipt(window.location.hash));
    loadReceipt();
    window.addEventListener('hashchange', loadReceipt);
    return () => window.removeEventListener('hashchange', loadReceipt);
  }, []);

  const itemTranslation = receipt && malayalamItemNames.get(receipt.itemName.trim());
  const total = receipt && receiptCurrency.format(receipt.total);

  return (
    <main className="min-h-screen bg-[#f3f6f8] px-4 py-8 text-[#102638] print:min-h-0 print:bg-white print:p-0">
      <article className="mx-auto max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm print:max-w-none print:rounded-none print:shadow-none">
        <header className="border-b border-[#c8a15a] px-5 py-6 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#845b20]">Ceeyem Marine Foods</p>
          <h1 className="mt-2 text-2xl font-bold">Sales Receipt</h1>
          <p lang="ml" className="mt-1 text-sm text-slate-600">വിൽപ്പന രസീത്</p>
        </header>

        {receipt ? (
          <div className="space-y-5 px-5 py-6 sm:px-8">
            <dl className="space-y-3 text-sm">
              {[
                ['Bill No. / ബിൽ നമ്പർ', receipt.invoiceNo],
                ['Date / തീയതി', receiptDate.format(new Date(receipt.timestamp))],
                ['Item / ഇനം', itemTranslation ? `${receipt.itemName} / ${itemTranslation}` : receipt.itemName],
                ['Quantity / അളവ്', `${receipt.quantity} ${receipt.unit === 'kg' ? 'kg / കിലോ' : 'pack / പാക്കറ്റ്'}`],
                ['Unit Price / യൂണിറ്റ് നിരക്ക്', `${receiptCurrency.format(receipt.rate)} / ${receipt.unit}`],
              ].map(([label, value]) => (
                <div key={label} className="grid grid-cols-2 gap-3">
                  <dt className="text-slate-600">{label}</dt>
                  <dd className="break-words text-right font-medium">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="border-y border-slate-200 py-4">
              <div className="flex items-baseline justify-between gap-3 font-bold">
                <span>Total / ആകെ തുക</span>
                <span className="text-xl">{total}</span>
              </div>
              <p className="mt-2 text-sm text-slate-700">
                {receipt.isPaid
                  ? `Paid / പണം ലഭിച്ചു · ${receipt.paymentMode}${receipt.paymentMode === 'UPI' ? '' : ` / ${malayalamPaymentModes[receipt.paymentMode]}`}`
                  : `Balance Due / അടയ്ക്കാനുള്ള തുക · ${total}`}
              </p>
            </div>

            <button type="button" onClick={() => window.print()} className="w-full rounded-xl bg-[#102638] px-4 py-3 text-sm font-semibold text-white print:hidden">
              Print / Save as PDF
            </button>
          </div>
        ) : (
          <p className="px-5 py-6 text-sm text-slate-600" role="status">
            {receipt === null
              ? 'This receipt link is incomplete. Open the full link from your WhatsApp message.'
              : 'Loading receipt…'}
          </p>
        )}
      </article>
    </main>
  );
}
