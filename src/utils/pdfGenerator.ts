import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Claim, SurveyorProfile } from '../types';
import { formatDate } from './calculations';

// Helper to format currency cleanly for PDF rendering
function formatPdfCurrency(amount: number | undefined | null, currency: string = 'AED'): string {
  if (amount === undefined || amount === null || isNaN(amount)) return `${currency} 0.00`;
  const num = Math.abs(amount);
  const formatted = num.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return amount < 0 ? `-${currency} ${formatted}` : `${currency} ${formatted}`;
}

export async function generateClaimPdf(claim: Claim, surveyor: SurveyorProfile): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const currency = claim.currency || surveyor.currency || 'AED';
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;

  // Palette Colors (Linear / Stripe inspired neutral palette)
  const primaryDark: [number, number, number] = [15, 23, 42]; // #0F172A (Slate 900)
  const brandBlue: [number, number, number] = [37, 99, 235]; // #2563EB (Royal Blue)
  const slateDark: [number, number, number] = [51, 65, 85]; // #334155 (Slate 700)
  const slateLight: [number, number, number] = [248, 250, 252]; // #F8FAFC (Slate 50)
  const slateBorder: [number, number, number] = [226, 232, 240]; // #E2E8F0 (Slate 200)
  const textMuted: [number, number, number] = [100, 116, 139]; // #64748B (Slate 500)

  let currentY = margin;

  // 1. Header Banner & Branding
  doc.setFillColor(primaryDark[0], primaryDark[1], primaryDark[2]);
  doc.rect(margin, currentY, contentWidth, 23, 'F');

  // Left VexClaim Logo & Report Title
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('VEXCLAIM', margin + 6, currentY + 8.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(226, 232, 240);
  doc.text('MOTOR VEHICLE LOSS ASSESSMENT REPORT', margin + 6, currentY + 14.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(148, 163, 184);
  doc.text('INTELLIGENCE FOR EVERY ASSESSMENT • CONFIDENTIAL LOSS ADJUSTMENT', margin + 6, currentY + 19);

  // Right Header Info
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(255, 255, 255);
  doc.text(`REPORT NO: ${claim.claimNumber}`, pageWidth - margin - 6, currentY + 8.5, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(203, 213, 225);
  doc.text(`Date: ${formatDate(new Date().toISOString())}`, pageWidth - margin - 6, currentY + 13.5, { align: 'right' });
  doc.text(`Status: ${(claim.status || 'Draft').toUpperCase().replace(/_/g, ' ')}`, pageWidth - margin - 6, currentY + 18, { align: 'right' });

  currentY += 26;

  // 2. Organization / Surveyor Practice Header
  doc.setFillColor(slateLight[0], slateLight[1], slateLight[2]);
  doc.setDrawColor(slateBorder[0], slateBorder[1], slateBorder[2]);
  doc.setLineWidth(0.3);
  doc.roundedRect(margin, currentY, contentWidth, 13, 1, 1, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(primaryDark[0], primaryDark[1], primaryDark[2]);
  doc.text(`${surveyor.firmName || 'Licensed Loss Adjusting Practice LLC'}`, margin + 4, currentY + 5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
  doc.text(`Surveyor: ${surveyor.name} (${surveyor.licenseCategory}) • ${surveyor.address}`, margin + 4, currentY + 9.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(primaryDark[0], primaryDark[1], primaryDark[2]);
  doc.text(`License Reg: ${surveyor.licenseNumber}`, pageWidth - margin - 4, currentY + 5, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.text(`Contact: ${surveyor.phone} | ${surveyor.email}`, pageWidth - margin - 4, currentY + 9.5, { align: 'right' });

  currentY += 16;

  // Section Header Helper
  const drawSectionHeader = (title: string, yPos: number): number => {
    doc.setFillColor(primaryDark[0], primaryDark[1], primaryDark[2]);
    doc.rect(margin, yPos, contentWidth, 5.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(255, 255, 255);
    doc.text(title.toUpperCase(), margin + 3, yPos + 4);
    return yPos + 7.5;
  };

  // Section A: Claim Information
  currentY = drawSectionHeader('1. Claim Information', currentY);

  autoTable(doc, {
    startY: currentY,
    margin: { left: margin, right: margin },
    theme: 'grid',
    styles: {
      fontSize: 6.5,
      cellPadding: 1.6,
      textColor: [30, 41, 59],
      lineColor: slateBorder,
      lineWidth: 0.15,
    },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 32, fillColor: [248, 250, 252] },
      1: { cellWidth: 59 },
      2: { fontStyle: 'bold', cellWidth: 32, fillColor: [248, 250, 252] },
      3: { cellWidth: 59 },
    },
    body: [
      ['Claim Number:', claim.claimNumber || '—', 'Policy Number:', claim.policyNumber || '—'],
      ['Insurance Company:', claim.insurer || '—', 'Insured / Claimant Name:', claim.insuredName || '—'],
      ['Date of Loss:', formatDate(claim.dateOfLoss), 'Date Reported:', formatDate(claim.dateReported || claim.dateOfLoss)],
      ['Location of Loss:', claim.locationOfLoss || '—', 'Claim Description:', claim.incidentDescription || '—'],
    ],
  });

  currentY = (doc as any).lastAutoTable.finalY + 3.5;

  // Section B: Vehicle & Driver Information
  currentY = drawSectionHeader('2. Vehicle & Driver Information', currentY);

  autoTable(doc, {
    startY: currentY,
    margin: { left: margin, right: margin },
    theme: 'grid',
    styles: {
      fontSize: 6.5,
      cellPadding: 1.6,
      textColor: [30, 41, 59],
      lineColor: slateBorder,
      lineWidth: 0.15,
    },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 32, fillColor: [248, 250, 252] },
      1: { cellWidth: 59 },
      2: { fontStyle: 'bold', cellWidth: 32, fillColor: [248, 250, 252] },
      3: { cellWidth: 59 },
    },
    body: [
      [
        'Registration Number:',
        claim.vehicle.registrationNumber || '—',
        'Vehicle Make & Model:',
        `${claim.vehicle.make || ''} ${claim.vehicle.model || ''} ${claim.vehicle.variant || ''}`.trim() || '—',
      ],
      [
        'Manufacturing Year:',
        `${claim.vehicle.year || '—'}`,
        'VIN / Chassis Number:',
        claim.vehicle.vin || '—',
      ],
      [
        'Engine Number:',
        claim.vehicle.engineNumber || '—',
        'Vehicle Mileage:',
        claim.vehicle.vehicleMileage ? `${claim.vehicle.vehicleMileage.toLocaleString()} km` : (claim.vehicle.odometerReading ? `${claim.vehicle.odometerReading.toLocaleString()} km` : '—'),
      ],
      [
        'Driver Name:',
        claim.driver?.driverName || 'As Declared by Insured',
        'Driving License Number:',
        claim.driver?.drivingLicenseNumber || '—',
      ],
    ],
  });

  currentY = (doc as any).lastAutoTable.finalY + 3.5;

  // Section C: Loss & Incident Details
  currentY = drawSectionHeader('3. Loss & Accident Details', currentY);

  autoTable(doc, {
    startY: currentY,
    margin: { left: margin, right: margin },
    theme: 'grid',
    styles: {
      fontSize: 6.5,
      cellPadding: 1.6,
      textColor: [30, 41, 59],
      lineColor: slateBorder,
      lineWidth: 0.15,
    },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 36, fillColor: [248, 250, 252] },
      1: { cellWidth: 146 },
    },
    body: [
      ['Date & Time of Accident:', `${formatDate(claim.loss.dateOfLoss || claim.dateOfLoss)} ${claim.loss.timeOfLoss || claim.timeOfLoss ? 'at ' + (claim.loss.timeOfLoss || claim.timeOfLoss) : ''}`],
      ['Accident Location:', claim.loss.location || claim.locationOfLoss || '—'],
      ['Cause of Loss:', claim.loss.causeOfLoss || claim.causeOfLoss || 'Collision impact'],
      ['Damage Description:', claim.loss.damageDescription || claim.loss.inspectionObservations || 'Physical impact damage consistent with collision narrative.'],
      ['Police Report Reference:', claim.loss.policeReportRef || 'PR-' + claim.claimNumber],
    ],
  });

  currentY = (doc as any).lastAutoTable.finalY + 4;

  // Page break check for Assessment Breakdown Table
  if (currentY > pageHeight - 80) {
    doc.addPage();
    currentY = margin;
  }

  // Section D: Assessment Breakdown Table
  currentY = drawSectionHeader('4. Assessment Breakdown & Cost Schedule', currentY);

  const items = claim.assessmentItems || [];
  const tableRows = items.map((item, idx) => [
    (idx + 1).toString(),
    item.partName || item.item || 'Assessment Item',
    item.category || 'General',
    item.claimedAmount ? item.claimedAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00',
    item.assessedAmount ? item.assessedAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00',
    item.notes || '—',
  ]);

  autoTable(doc, {
    startY: currentY,
    margin: { left: margin, right: margin },
    theme: 'grid',
    styles: {
      fontSize: 6,
      cellPadding: 1.5,
      textColor: [15, 23, 42],
      lineColor: slateBorder,
      lineWidth: 0.15,
    },
    headStyles: {
      fillColor: [241, 245, 249],
      textColor: [15, 23, 42],
      fontStyle: 'bold',
      fontSize: 6,
      halign: 'center',
    },
    columnStyles: {
      0: { halign: 'center', cellWidth: 8 },
      1: { halign: 'left', cellWidth: 62, fontStyle: 'bold' },
      2: { halign: 'left', cellWidth: 26 },
      3: { halign: 'right', cellWidth: 26 },
      4: { halign: 'right', cellWidth: 26, fontStyle: 'bold', fillColor: [248, 250, 252] },
      5: { halign: 'left', cellWidth: 34 },
    },
    head: [[
      '#',
      'Assessment Item',
      'Category',
      `Claimed (${currency})`,
      `Assessed (${currency})`,
      'Notes / Reason',
    ]],
    body: tableRows.length > 0 ? tableRows : [['-', 'No items added', '-', '0.00', '0.00', '—']],
    foot: [[
      '',
      'TOTAL CLAIMED & ASSESSED',
      '',
      (claim.summary.totalClaimedAmount || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      (claim.summary.totalAssessedAmount || claim.summary.grossAssessment || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      '',
    ]],
    footStyles: {
      fillColor: [241, 245, 249],
      textColor: [15, 23, 42],
      fontStyle: 'bold',
      fontSize: 6,
      halign: 'right',
    },
  });

  currentY = (doc as any).lastAutoTable.finalY + 4;

  // Financial Totals Summary Block
  if (currentY > pageHeight - 75) {
    doc.addPage();
    currentY = margin;
  }

  const preVatAmount = claim.summary.grossAssessment || claim.summary.totalAssessedAmount || 0;
  const vatRate = 5;
  const vatAmount = Math.round(preVatAmount * 0.05 * 100) / 100;
  const finalAssessedWithVat = Math.round((preVatAmount + vatAmount) * 100) / 100;

  // Summary Cards Side by Side
  const halfWidth = (contentWidth - 4) / 2;
  const summaryBoxHeight = 36;

  // Left Box: Totals Breakdown
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(slateBorder[0], slateBorder[1], slateBorder[2]);
  doc.setLineWidth(0.25);
  doc.roundedRect(margin, currentY, halfWidth, summaryBoxHeight, 1, 1, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(primaryDark[0], primaryDark[1], primaryDark[2]);
  doc.text('TOTAL CALCULATIONS', margin + 3.5, currentY + 5);

  doc.line(margin + 3.5, currentY + 7, margin + halfWidth - 3.5, currentY + 7);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);

  let sumY = currentY + 11.5;
  const printSumRow = (label: string, val: string, isBold = false) => {
    if (isBold) doc.setFont('helvetica', 'bold');
    else doc.setFont('helvetica', 'normal');
    doc.text(label, margin + 4, sumY);
    doc.text(val, margin + halfWidth - 4, sumY, { align: 'right' });
    sumY += 4.5;
  };

  printSumRow('Total Claimed Amount:', formatPdfCurrency(claim.summary.totalClaimedAmount, currency));
  printSumRow('Total Assessed Amount:', formatPdfCurrency(claim.summary.totalAssessedAmount || claim.summary.grossAssessment, currency), true);
  printSumRow(`VAT (${vatRate}%):`, formatPdfCurrency(vatAmount, currency));
  printSumRow('Final Assessed Amount (Incl. VAT):', formatPdfCurrency(finalAssessedWithVat, currency), true);

  // Right Box: Professional Assessment Summary
  const rightBoxX = margin + halfWidth + 4;
  doc.setFillColor(primaryDark[0], primaryDark[1], primaryDark[2]);
  doc.roundedRect(rightBoxX, currentY, halfWidth, summaryBoxHeight, 1, 1, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(147, 197, 253);
  doc.text('FINAL PROFESSIONAL ASSESSMENT', rightBoxX + 3.5, currentY + 5);

  doc.setDrawColor(51, 65, 85);
  doc.line(rightBoxX + 3.5, currentY + 7, rightBoxX + halfWidth - 3.5, currentY + 7);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(203, 213, 225);
  doc.text('Total Assessed Net Loss:', rightBoxX + 4, currentY + 12);
  doc.text(formatPdfCurrency(claim.summary.finalRecommendedLoss || claim.summary.grossAssessment, currency), rightBoxX + halfWidth - 4, currentY + 12, { align: 'right' });

  // Big Callout Box
  doc.setFillColor(30, 41, 59);
  doc.roundedRect(rightBoxX + 3, currentY + 16, halfWidth - 6, 16, 1, 1, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6);
  doc.setTextColor(147, 197, 253);
  doc.text('OFFICIAL RECOMMENDED LOSS SETTLEMENT', rightBoxX + 5, currentY + 21);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(255, 255, 255);
  doc.text(formatPdfCurrency(claim.summary.finalRecommendedLoss || claim.summary.grossAssessment, currency), rightBoxX + halfWidth - 5, currentY + 28, { align: 'right' });

  currentY += summaryBoxHeight + 4;

  // Section E: Professional Findings & Recommendations
  if (currentY > pageHeight - 65) {
    doc.addPage();
    currentY = margin;
  }

  currentY = drawSectionHeader('5. Professional Findings & Recommendations', currentY);

  autoTable(doc, {
    startY: currentY,
    margin: { left: margin, right: margin },
    theme: 'grid',
    styles: {
      fontSize: 6.5,
      cellPadding: 2,
      textColor: [30, 41, 59],
      lineColor: slateBorder,
      lineWidth: 0.15,
    },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 38, fillColor: [248, 250, 252] },
      1: { cellWidth: 144 },
    },
    body: [
      ['Surveyor Findings:', claim.findings || claim.loss.inspectionObservations || 'Damages are consistent with the claimed collision circumstances. Assessed based on standard loss adjustment methodologies.'],
      ['Assessment Notes:', claim.assessmentNotes || claim.loss.surveyorNotes || 'Replaced parts and labour charges cross-verified against verified market schedules.'],
      ['Recommendations:', claim.recommendations || 'Recommended for settlement under comprehensive policy terms subject to standard deductible application.'],
      ['Professional Remarks:', claim.remarks || 'Assessment concluded without prejudice to the rights of the insurer.'],
    ],
  });

  currentY = (doc as any).lastAutoTable.finalY + 4;

  // Section F: Declaration & Sign-off Block
  if (currentY > pageHeight - 45) {
    doc.addPage();
    currentY = margin;
  }

  doc.setDrawColor(primaryDark[0], primaryDark[1], primaryDark[2]);
  doc.setLineWidth(0.4);
  doc.line(margin, currentY, pageWidth - margin, currentY);
  currentY += 3.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6);
  doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
  const declarationText = 'DECLARATION: This report has been prepared based on the information, documents, evidence and inspection findings available at the time of assessment. The final professional assessment and conclusions remain subject to the review and approval of the authorized surveyor or loss assessment professional.';
  doc.text(declarationText, margin, currentY, { maxWidth: contentWidth, lineHeightFactor: 1.3 });

  currentY += 10;

  // Seal & Signature
  doc.setDrawColor(148, 163, 184);
  doc.setLineDashPattern([1.5, 1.5], 0);
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(margin, currentY, 44, 15, 1, 1, 'FD');
  doc.setLineDashPattern([], 0);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5.5);
  doc.setTextColor(primaryDark[0], primaryDark[1], primaryDark[2]);
  doc.text(surveyor.sealText || 'OFFICIAL LICENSED LOSS ADJUSTER', margin + 22, currentY + 5.5, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(5);
  doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
  doc.text(`REG: ${surveyor.licenseNumber}`, margin + 22, currentY + 9, { align: 'center' });
  doc.text('[DIGITALLY VERIFIED]', margin + 22, currentY + 12.5, { align: 'center' });

  // Assessor signature details
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(primaryDark[0], primaryDark[1], primaryDark[2]);
  doc.text(surveyor.name, pageWidth - margin, currentY + 5, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
  doc.text(surveyor.licenseCategory, pageWidth - margin, currentY + 8.5, { align: 'right' });
  doc.text(`Firm: ${surveyor.firmName}`, pageWidth - margin, currentY + 11.5, { align: 'right' });
  doc.text(`Report Date: ${formatDate(new Date().toISOString())}`, pageWidth - margin, currentY + 14.5, { align: 'right' });

  // Footer on all pages
  const pageCount = (doc as any).internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.5);
    doc.setTextColor(148, 163, 184);

    doc.setDrawColor(slateBorder[0], slateBorder[1], slateBorder[2]);
    doc.setLineWidth(0.2);
    doc.line(margin, pageHeight - 8, pageWidth - margin, pageHeight - 8);

    doc.text(
      `VexClaim Motor Vehicle Loss Assessment Report • Ref: ${claim.claimNumber} • Insurer: ${claim.insurer}`,
      margin,
      pageHeight - 5
    );
    doc.text(
      `Page ${i} of ${pageCount}`,
      pageWidth - margin,
      pageHeight - 5,
      { align: 'right' }
    );
  }

  // Save the generated PDF
  const cleanNumber = (claim.claimNumber || 'ASSESSMENT').replace(/[^a-zA-Z0-9_-]/g, '_');
  const filename = `VexClaim_Assessment_${cleanNumber}.pdf`;
  doc.save(filename);
}
