import { jsPDF } from 'jspdf';
import { CashEntry } from '../../types/erp';

function formatRs(amount: number): string {
  return `Rs. ${new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(Math.abs(amount))}`;
}

export function exportCashbookToPdf(
  entries: CashEntry[],
  incomeSum: number,
  outcomeSum: number
): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;

  // Top Ocean Blue Header Banner (#00629B)
  doc.setFillColor(0, 98, 155);
  doc.rect(0, 0, pageWidth, 28, 'F');

  // CEEYEM Wordmark (White CEE / Gold Y / White EM)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(255, 255, 255);
  doc.text('CEE', margin, 13);
  const ceeW = doc.getTextWidth('CEE');
  doc.setTextColor(245, 184, 65);
  doc.text('Y', margin + ceeW, 13);
  const yW = doc.getTextWidth('Y');
  doc.setTextColor(255, 255, 255);
  doc.text('EM', margin + ceeW + yW, 13);

  doc.setFontSize(9);
  doc.setTextColor(245, 184, 65);
  doc.text('MARINE FOODS  |  CAR RETAIL & WHOLESALE CASHBOOK', margin, 21);

  // Generated Timestamp on right
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(225, 240, 250);
  const generatedStr = new Date().toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
  doc.text(`Generated: ${generatedStr}`, pageWidth - margin, 14, { align: 'right' });
  doc.text(`Entries: ${entries.length}`, pageWidth - margin, 21, { align: 'right' });

  // 3 KPI Summary Boxes
  let y = 36;
  const boxGap = 4;
  const boxW = (contentWidth - boxGap * 2) / 3;
  const boxH = 18;
  const netBalance = incomeSum - outcomeSum;

  const summaryBoxes: {
    label: string;
    value: string;
    r: number;
    g: number;
    b: number;
  }[] = [
    { label: 'TOTAL INCOME', value: `+${formatRs(incomeSum)}`, r: 5, g: 150, b: 105 },
    { label: 'TOTAL OUTCOME', value: `-${formatRs(outcomeSum)}`, r: 225, g: 29, b: 72 },
    {
      label: 'NET BALANCE',
      value: `${netBalance >= 0 ? '+' : '-'}${formatRs(netBalance)}`,
      r: 0,
      g: 98,
      b: 155,
    },
  ];

  summaryBoxes.forEach((box, idx) => {
    const x = margin + idx * (boxW + boxGap);
    doc.setFillColor(245, 249, 253);
    doc.setDrawColor(218, 231, 242);
    doc.roundedRect(x, y, boxW, boxH, 2.5, 2.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(90, 116, 138);
    doc.text(box.label, x + 4, y + 6.5);

    doc.setFontSize(12);
    doc.setTextColor(box.r, box.g, box.b);
    doc.text(box.value, x + 4, y + 13.5);
  });

  y += boxH + 8;

  // Table Column Definitions (widths sum to contentWidth = 182mm)
  const colDate = margin;
  const colCat = margin + 32;
  const colDesc = margin + 68;
  const colMode = margin + 138;
  const colAmtRight = pageWidth - margin;

  const drawTableHeader = (currY: number) => {
    doc.setFillColor(11, 37, 58);
    doc.roundedRect(margin, currY, contentWidth, 8, 1.5, 1.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(255, 255, 255);
    doc.text('DATE & TIME', colDate + 2, currY + 5.3);
    doc.text('CATEGORY', colCat, currY + 5.3);
    doc.text('DESCRIPTION', colDesc, currY + 5.3);
    doc.text('MODE', colMode, currY + 5.3);
    doc.text('AMOUNT', colAmtRight - 2, currY + 5.3, { align: 'right' });
    return currY + 10;
  };

  y = drawTableHeader(y);

  entries.forEach((entry, idx) => {
    if (y > pageHeight - 20) {
      doc.addPage();
      y = drawTableHeader(16);
    }

    if (idx % 2 === 1) {
      doc.setFillColor(248, 251, 253);
      doc.rect(margin, y - 4.2, contentWidth, 7.5, 'F');
    }

    const d = new Date(entry.timestamp);
    const dateStr = d.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
    });
    const timeStr = d.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(75, 95, 115);
    doc.text(`${dateStr}, ${timeStr}`, colDate + 2, y);

    doc.setTextColor(0, 98, 155);
    doc.text(entry.category.slice(0, 20), colCat, y);

    doc.setTextColor(15, 23, 42);
    const titleTrunc =
      entry.title.length > 36 ? `${entry.title.slice(0, 34)}...` : entry.title;
    doc.text(titleTrunc, colDesc, y);

    doc.setTextColor(90, 116, 138);
    doc.text(entry.paymentMode, colMode, y);

    doc.setFont('helvetica', 'bold');
    if (entry.type === 'income') {
      doc.setTextColor(5, 150, 105);
      doc.text(`+${formatRs(entry.amount)}`, colAmtRight - 2, y, { align: 'right' });
    } else {
      doc.setTextColor(225, 29, 72);
      doc.text(`-${formatRs(entry.amount)}`, colAmtRight - 2, y, { align: 'right' });
    }

    y += 7.5;
  });

  // Footer with page numbers
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(130, 145, 160);
    doc.text(
      `Ceeyem Marine Foods • Retail & Wholesale Ledger • Page ${p} of ${totalPages}`,
      pageWidth / 2,
      pageHeight - 8,
      { align: 'center' }
    );
  }

  doc.save(`ceeyem-cashbook-${new Date().toISOString().slice(0, 10)}.pdf`);
}
