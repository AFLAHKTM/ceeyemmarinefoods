'use client';

import { useEffect, useState } from 'react';
import styles from './receipt.module.css';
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
    <main className="flex min-h-screen flex-col items-center justify-center gap-7 bg-[#183fe0] px-5 py-12 text-[#181f27] print:block print:min-h-0 print:bg-white print:p-0">
      <article className={`${styles.paper} w-full max-w-sm bg-white px-5 py-7 sm:px-8 print:mx-auto print:max-w-md`}>
        <header className="pb-5 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em]">Ceeyem Marine Foods</p>
          <h1 className="mt-2 text-3xl font-black uppercase tracking-[0.12em]">Receipt</h1>
          <p lang="ml" className="mt-1 text-sm text-slate-600">വിൽപ്പന രസീത്</p>
        </header>

        {receipt ? (
          <>
            <dl className="space-y-2 border-y border-dashed border-slate-400 py-3 text-xs">
              {[
                ['Bill No. / ബിൽ നമ്പർ', receipt.invoiceNo],
                ['Date / തീയതി', receiptDate.format(new Date(receipt.timestamp))],
              ].map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-2">
                  <dt>{label}</dt>
                  <dd className="min-w-0 break-words text-right font-mono font-semibold">{value}</dd>
                </div>
              ))}
            </dl>

            <section className="border-b border-dashed border-slate-400 py-4">
              <p className="break-words text-sm font-bold">{receipt.itemName}</p>
              {itemTranslation && <p lang="ml" className="mt-0.5 text-xs text-slate-600">{itemTranslation}</p>}
              <dl className="mt-3 space-y-2 text-xs">
                {[
                  ['Quantity / അളവ്', `${receipt.quantity} ${receipt.unit === 'kg' ? 'kg / കിലോ' : 'pack / പാക്കറ്റ്'}`],
                  ['Unit Price / യൂണിറ്റ് നിരക്ക്', `${receiptCurrency.format(receipt.rate)} / ${receipt.unit}`],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-baseline gap-2">
                    <dt>{label}</dt>
                    <dd className="flex flex-1 items-baseline gap-2 text-right font-medium tabular-nums">
                      <span aria-hidden="true" className="min-w-2 flex-1 border-b border-dotted border-slate-400" />
                      <span>{value}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="border-b border-dashed border-slate-400 py-4">
              <div className="flex items-baseline justify-between gap-2 font-bold">
                <span className="text-sm">TOTAL / ആകെ തുക</span>
                <span className="font-mono text-xl tabular-nums">{total}</span>
              </div>
              <p className="mt-2 text-right text-xs text-slate-700">
                {receipt.isPaid
                  ? `Paid / പണം ലഭിച്ചു · ${receipt.paymentMode}${receipt.paymentMode === 'UPI' ? '' : ` / ${malayalamPaymentModes[receipt.paymentMode]}`}`
                  : `Balance Due / അടയ്ക്കാനുള്ള തുക · ${total}`}
              </p>
            </section>

            <footer className="pt-4 text-center text-xs font-semibold">
              Thank you! / നന്ദി!
            </footer>
          </>
        ) : (
          <p className="border-t border-dashed border-slate-400 pt-4 text-center text-sm text-slate-600" role="status">
            {receipt === null
              ? 'This receipt link is incomplete. Open the full link from your WhatsApp message.'
              : 'Loading receipt…'}
          </p>
        )}
      </article>

      {receipt && (
        <button type="button" onClick={() => window.print()} className="rounded-full border border-white/60 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white print:hidden">
          Print / Save as PDF
        </button>
      )}
    </main>
  );
}
