'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './receipt.module.css';
import {
  malayalamItemNames,
  malayalamPaymentModes,
  readSharedReceipt,
  receiptCurrency,
  receiptDate,
  type SharedReceipt,
} from '../../components/erp/saleReceipt';

export function ReceiptView({ fontClassName }: { fontClassName: string }) {
  const [receipt, setReceipt] = useState<SharedReceipt | null>();
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState(false);
  const ticketRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const loadReceipt = () => setReceipt(readSharedReceipt(window.location.hash));
    loadReceipt();
    window.addEventListener('hashchange', loadReceipt);
    return () => window.removeEventListener('hashchange', loadReceipt);
  }, []);

  const itemTranslation = receipt && malayalamItemNames.get(receipt.itemName.trim());
  const total = receipt && receiptCurrency.format(receipt.total);

  async function downloadPdf() {
    const ticket = ticketRef.current;
    if (!receipt || !ticket || isExporting) return;

    setIsExporting(true);
    setExportError(false);
    try {
      const [{ toCanvas }, { jsPDF, GState }, logo] = await Promise.all([
        import('html-to-image'),
        import('jspdf'),
        fetch('/ceeyem-receipt-logo.png').then(async (response) => {
          if (!response.ok) throw new Error('Receipt logo unavailable');
          return new Uint8Array(await response.arrayBuffer());
        }),
        document.fonts.ready,
      ]);
      const { width, height } = ticket.getBoundingClientRect();
      const image = await toCanvas(ticket, { width, height, pixelRatio: 3 });
      const logoWidth = Math.min(width * 0.48, 190);
      const logoHeight = logoWidth * 0.32;
      const pageHeight = Math.max(height + 2 * (logoHeight + 24), width * 1.95);
      const ticketTop = (pageHeight - height) / 2;
      const pdf = new jsPDF({
        orientation: 'portrait',
        format: [width, pageHeight],
        unit: 'px',
        hotfixes: ['px_scaling'],
        compress: true,
      });
      pdf.setProperties({ title: `Ceeyem Marine Foods Receipt ${receipt.invoiceNo}` });
      pdf.setFillColor('#016ca5');
      pdf.rect(0, 0, width, pageHeight, 'F');
      const logoSize = pdf.getImageProperties(logo);
      const logoScale = Math.min(logoWidth / logoSize.width, logoHeight / logoSize.height);
      const scaledLogoWidth = logoSize.width * logoScale;
      const scaledLogoHeight = logoSize.height * logoScale;
      pdf.addImage(logo, 'PNG', (width - scaledLogoWidth) / 2, (ticketTop - scaledLogoHeight) / 2, scaledLogoWidth, scaledLogoHeight);
      pdf.addImage(image, 'PNG', 0, ticketTop, width, height);

      if (receipt.isPaid) {
        const sealWidth = 138;
        const sealHeight = 49;
        const sealX = width / 2;
        const sealY = pageHeight - ticketTop / 2;
        const angle = 11;
        const radians = angle * Math.PI / 180;
        pdf.saveGraphicsState();
        pdf.setGState(new GState({ opacity: 0.34, 'stroke-opacity': 0.30 }));
        pdf.setDrawColor('#ffffff');
        pdf.setTextColor('#ffffff');
        for (const [inset, lineWidth] of [[0, 2.6], [4.5, 1]]) {
          const borderWidth = sealWidth - 2 * inset;
          const borderHeight = sealHeight - 2 * inset;
          const horizontal = [borderWidth * Math.cos(radians), -borderWidth * Math.sin(radians)];
          const vertical = [borderHeight * Math.sin(radians), borderHeight * Math.cos(radians)];
          pdf.setLineWidth(lineWidth);
          pdf.lines(
            [horizontal, vertical, horizontal.map((component) => -component)],
            sealX - (horizontal[0] + vertical[0]) / 2,
            sealY - (horizontal[1] + vertical[1]) / 2,
            [1, 1],
            'S',
            true,
          );
        }
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(16);
        const baselineOffset = 8;
        pdf.text(
          'RECEIVED',
          sealX + baselineOffset * Math.sin(radians),
          sealY + baselineOffset * Math.cos(radians),
          { align: 'center', baseline: 'middle', angle },
        );
        pdf.restoreGraphicsState();
      }
      pdf.save(`Ceeyem-Receipt-${receipt.invoiceNo.replace(/[^\w-]/g, '_')}.pdf`);
    } catch {
      setExportError(true);
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#016ca5] py-8 text-[#181f27] print:block print:min-h-0 print:bg-white print:p-0">
      <div ref={ticketRef} className="w-full max-w-[424px] bg-[#016ca5] px-5 py-5 print:mx-auto print:bg-white">
        <article className={`${styles.paper} ${fontClassName} bg-white px-5 py-7 sm:px-8`}>
          <header className="pb-5 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em]">Ceeyem Marine Foods</p>
            <h1 className="mt-2 text-3xl font-black uppercase tracking-[0.12em]">Receipt</h1>
            <p lang="ml" className="mt-1 text-sm text-slate-600">വിൽപ്പന രസീത്</p>
          </header>

          {receipt ? (
            <>
              <dl className="space-y-2 border-y border-dashed border-slate-400 py-3 text-xs">
                {([
                  ['Bill No.', 'ബിൽ നമ്പർ', receipt.invoiceNo],
                  ['Date', 'തീയതി', receiptDate.format(new Date(receipt.timestamp))],
                ] as const).map(([label, translation, value]) => (
                  <div key={label} className="flex items-baseline justify-between gap-2">
                    <dt>{label} / <span lang="ml">{translation}</span></dt>
                    <dd className="min-w-0 break-words text-right font-mono font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>

              <section className="border-b border-dashed border-slate-400 py-4">
                <p lang={/[\u0D00-\u0D7F]/.test(receipt.itemName) ? 'ml' : undefined} className="break-words text-sm font-bold">{receipt.itemName}</p>
                {itemTranslation && <p lang="ml" className="mt-0.5 text-xs text-slate-600">{itemTranslation}</p>}
                <dl className="mt-3 space-y-2 text-xs">
                  {([
                    ['Quantity', 'അളവ്', <>{receipt.quantity} {receipt.unit} / <span lang="ml">{receipt.unit === 'kg' ? 'കിലോ' : 'പാക്കറ്റ്'}</span></>],
                    ['Unit Price', 'യൂണിറ്റ് നിരക്ക്', `${receiptCurrency.format(receipt.rate)} / ${receipt.unit}`],
                  ] as const).map(([label, translation, value]) => (
                    <div key={label} className="flex items-baseline gap-2">
                      <dt>{label} / <span lang="ml">{translation}</span></dt>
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
                  <span className="text-sm">TOTAL / <span lang="ml">ആകെ തുക</span></span>
                  <span className="font-mono text-xl tabular-nums">{total}</span>
                </div>
                <p className="mt-2 text-right text-xs text-slate-700">
                  {receipt.isPaid
                    ? <>Paid / <span lang="ml">പണം ലഭിച്ചു</span> · {receipt.paymentMode}
                        {receipt.paymentMode !== 'UPI' && <> / <span lang="ml">{malayalamPaymentModes[receipt.paymentMode]}</span></>}
                      </>
                    : <>Balance Due / <span lang="ml">അടയ്ക്കാനുള്ള തുക</span> · {total}</>}
                </p>
              </section>

              <footer className="pt-4 text-center text-xs font-semibold">
                Thank you! / <span lang="ml">നന്ദി!</span>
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
      </div>

      {receipt && (
        <button type="button" onClick={downloadPdf} disabled={isExporting} className="rounded-full border border-white/60 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:opacity-70 print:hidden">
          {isExporting ? 'Preparing PDF…' : 'Download PDF'}
        </button>
      )}
      {exportError && (
        <p role="alert" className="px-5 text-center text-sm text-white">
          The PDF couldn’t be downloaded. Please try again.
        </p>
      )}
    </main>
  );
}
