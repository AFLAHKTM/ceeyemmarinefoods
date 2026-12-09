import { jsPDF } from 'jspdf';
import { PartnershipState } from '../../types/partnership';
import { PartnershipMetrics } from '../../lib/partnershipEngine';

function rs(amount: number): string {
  return `Rs. ${new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(Math.abs(amount))}`;
}

export function exportPartnershipReportPdf(
  state: PartnershipState,
  metrics: PartnershipMetrics,
  includePrivateNotes: boolean
): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;

  // Header Banner
  doc.setFillColor(0, 98, 155);
  doc.rect(0, 0, pageWidth, 30, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(255, 255, 255);
  doc.text('CEEYEM MARINE FOODS', margin, 12);

  doc.setFontSize(9.5);
  doc.setTextColor(245, 184, 65);
  doc.text('60-DAY PARTNERSHIP ROLE DECISION DOSSIER', margin, 19);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(225, 240, 250);
  doc.text(`Partner: ${state.config.partnerName}`, margin, 25);
  doc.text(
    `Day ${metrics.evaluationDay} of ${state.config.totalDays}  |  Generated ${metrics.todayIso}`,
    pageWidth - margin,
    13,
    { align: 'right' }
  );
  doc.text(`Market: ${state.config.marketFocus}`, pageWidth - margin, 19, {
    align: 'right',
  });
  doc.text('Initial Ownership: NOT ALLOCATED', pageWidth - margin, 25, {
    align: 'right',
  });

  let y = 38;

  // Governance Statement
  doc.setFillColor(243, 248, 252);
  doc.roundedRect(margin, y, contentWidth, 16, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(11, 37, 58);
  doc.text(
    'DECISION QUESTION: Is this person genuinely suitable to become a long-term operational business partner?',
    margin + 3,
    y + 6
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(90, 116, 138);
  doc.text(
    'Note: Ownership is never auto-granted by scores. Final decision remains with the Founder & legal agreement.',
    margin + 3,
    y + 12
  );
  y += 22;

  // Executive KPI Grid
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(0, 98, 155);
  doc.text('1. OPERATIONAL & MARKET SUMMARY', margin, y);
  y += 5;

  const summaryRows = [
    ['Overall Weighted Score', `${metrics.overallScore} / 100 (${metrics.readinessBand})`, 'Weekly Score', `${metrics.currentWeeklyScore} / 100`],
    ['Attendance Rate', `${metrics.attendancePct}% (${metrics.presentDays}/${metrics.expectedWorkingDays} d)`, 'Task Completion', `${metrics.taskCompletionRate}% (${metrics.overdueTasks} overdue)`],
    ['Retailer Visits', `${metrics.totalRetailerVisits}`, 'Qualified Leads', `${metrics.qualifiedLeads} / ${metrics.leadsGenerated}`],
    ['First-Time Paying', `${metrics.firstTimePayingRetailers}`, 'Repeat Customers', `${metrics.repeatCustomers}`],
    ['Paid Sales (Completed)', rs(metrics.totalSales), 'Payments Collected', rs(metrics.paymentsCollected)],
    ['Unpaid Receivables', rs(metrics.unpaidReceivables), 'Approved Expenses', rs(metrics.approvedExpenses)],
    ['Founder Capital Verified', rs(metrics.founderCapitalVerified), 'Partner Capital Verified', rs(metrics.partnerCapitalVerified)],
  ];

  doc.setFontSize(8);
  summaryRows.forEach((row, idx) => {
    if (idx % 2 === 0) {
      doc.setFillColor(248, 251, 253);
      doc.rect(margin, y - 3.5, contentWidth, 6.5, 'F');
    }
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(90, 116, 138);
    doc.text(row[0], margin + 2, y);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(11, 37, 58);
    doc.text(row[1], margin + 45, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(90, 116, 138);
    doc.text(row[2], margin + 95, y);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(11, 37, 58);
    doc.text(row[3], margin + 138, y);
    y += 6.5;
  });

  y += 5;

  // Weighted Category Breakdown
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(0, 98, 155);
  doc.text('2. WEIGHTED PERFORMANCE EVALUATION (100%)', margin, y);
  y += 6;

  metrics.categories.forEach((cat) => {
    if (y > pageHeight - 35) {
      doc.addPage();
      y = 20;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(11, 37, 58);
    doc.text(
      `${cat.title} (${cat.weight}%)  —  Effective: ${cat.effectiveScore}/100  (Auto: ${cat.systemScore}, Founder: ${cat.founderScore ?? 'N/A'})`,
      margin,
      y
    );
    y += 4.5;
    if (cat.writtenEvidence) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.8);
      doc.setTextColor(70, 90, 110);
      const lines = doc.splitTextToSize(`Evidence: ${cat.writtenEvidence}`, contentWidth - 4);
      doc.text(lines, margin + 2, y);
      y += lines.length * 4 + 2;
    } else {
      y += 2;
    }
  });

  y += 4;
  if (y > pageHeight - 45) {
    doc.addPage();
    y = 20;
  }

  // Final Decision Status
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(0, 98, 155);
  doc.text('3. FOUNDER FINAL DECISION & LEGAL READINESS', margin, y);
  y += 6;

  doc.setFontSize(8.5);
  doc.setTextColor(11, 37, 58);
  const verdictMap: Record<string, string> = {
    pending: 'Pending 60-Day Evaluation Completion',
    approve_partnership: 'Approve Long-Term Partnership (Subject to Legal Agreement)',
    extend_evaluation: 'Extend Evaluation Period (30 Days)',
    decline_partnership: 'Do Not Proceed to Partnership',
  };
  doc.text(`Verdict: ${verdictMap[state.finalDecision.status] || state.finalDecision.status}`, margin, y);
  y += 5;

  if (state.finalDecision.rationale) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    const ratLines = doc.splitTextToSize(`Rationale: ${state.finalDecision.rationale}`, contentWidth);
    doc.text(ratLines, margin, y);
    y += ratLines.length * 4 + 3;
  }

  if (includePrivateNotes && state.privateNotes.length > 0) {
    if (y > pageHeight - 40) {
      doc.addPage();
      y = 20;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(180, 83, 9);
    doc.text('4. CONFIDENTIAL FOUNDER NOTES', margin, y);
    y += 5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(50, 50, 50);
    state.privateNotes.forEach((n) => {
      const lines = doc.splitTextToSize(
        `[Day ${n.dayNumber} | ${n.category.toUpperCase()} | ${n.sentiment.toUpperCase()}] ${n.note}`,
        contentWidth
      );
      doc.text(lines, margin, y);
      y += lines.length * 4 + 2;
    });
  }

  doc.save(`CEEYEM_Partnership_Evaluation_Day${metrics.evaluationDay}.pdf`);
}
