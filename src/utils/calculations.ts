import { AssessmentItem, CurrencyCode, FinancialAdjustments, FinancialSummary, PartMaterial } from '../types';

export function getRecommendedDepreciation(material: PartMaterial, vehicleYear?: number): number {
  const currentYear = new Date().getFullYear();
  const age = vehicleYear ? Math.max(0, currentYear - vehicleYear) : 2;

  switch (material) {
    case 'Rubber':
    case 'Plastic':
      // GCC industry standard: 20% for recent vehicles up to 40-50% for older models
      if (age <= 1) return 20;
      if (age <= 2) return 30;
      if (age <= 3) return 40;
      return 50;
    case 'Fibre Glass':
    case 'Composite':
      if (age <= 1) return 10;
      if (age <= 2) return 20;
      return 30;
    case 'Glass':
      return 0; // 0% depreciation on safety glass/windshields under standard comprehensive policies
    case 'Electronic':
    case 'Mechanical':
      if (age <= 1) return 0;
      if (age <= 2) return 10;
      if (age <= 3) return 15;
      return 20;
    case 'Metal':
      if (age < 0.5) return 0;
      if (age <= 1) return 5;
      if (age <= 2) return 10;
      if (age <= 3) return 15;
      if (age <= 4) return 20;
      if (age <= 5) return 25;
      if (age <= 10) return 35;
      return 40;
    case 'None':
    default:
      return 0;
  }
}

export const VAT_RATE = 0.05; // Standard 5% statutory VAT

export function calculateItemRow(item: Partial<AssessmentItem>): AssessmentItem {
  const qty = Number(item.quantity) || 1;
  const unitPrice = Number(item.assessedUnitPrice) || 0;
  const assessedAmount = qty * unitPrice;
  const deprPct = Math.min(100, Math.max(0, Number(item.depreciationPercentage) || 0));
  const depreciationAmount = (assessedAmount * deprPct) / 100;
  const netPartsCost = Math.max(0, assessedAmount - depreciationAmount);
  
  const labourCost = Number(item.labourCost) || 0;
  const paintCost = Number(item.paintCost) || 0;
  const otherCharges = Number(item.otherCharges) || 0;
  
  // Assessed line cost (Pre-VAT): Net Parts + Labour + Paint + Other Charges
  const assessedLineCost = netPartsCost + labourCost + paintCost + otherCharges;
  
  // VAT is strictly 5% of the assessed pre-VAT line cost
  const vatRate = 5;
  const vatAmount = Math.round(assessedLineCost * VAT_RATE * 100) / 100;
  
  // Assessed Loss is PRE-VAT
  const finalAssessedAmount = assessedLineCost;

  return {
    id: item.id || `item-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
    partName: item.partName || '',
    material: item.material || 'Metal',
    damage: item.damage || '',
    decision: item.decision || 'Replace',
    quantity: qty,
    claimedAmount: Number(item.claimedAmount) || 0,
    assessedUnitPrice: unitPrice,
    assessedAmount: Math.round(assessedAmount * 100) / 100,
    depreciationPercentage: deprPct,
    depreciationAmount: Math.round(depreciationAmount * 100) / 100,
    netPartsCost: Math.round(netPartsCost * 100) / 100,
    labourCost: Math.round(labourCost * 100) / 100,
    paintCost: Math.round(paintCost * 100) / 100,
    otherCharges: Math.round(otherCharges * 100) / 100,
    isTaxable: true,
    vatRate: 5,
    gstRate: 5,
    vatAmount: vatAmount,
    gstAmount: vatAmount,
    finalAssessedAmount: Math.round(finalAssessedAmount * 100) / 100,
  };
}

export function calculateSummary(
  items: AssessmentItem[],
  adjustments: FinancialAdjustments
): FinancialSummary {
  let totalClaimedAmount = 0;
  let totalAssessedPartsGross = 0;
  let totalDepreciation = 0;
  let totalNetParts = 0;
  let totalLabour = 0;
  let totalPaint = 0;
  let totalOtherCharges = 0;

  for (const item of items) {
    totalClaimedAmount += Number(item.claimedAmount) || 0;
    totalAssessedPartsGross += Number(item.assessedAmount) || 0;
    totalDepreciation += Number(item.depreciationAmount) || 0;
    totalNetParts += Number(item.netPartsCost) || 0;
    totalLabour += Number(item.labourCost) || 0;
    totalPaint += Number(item.paintCost) || 0;
    totalOtherCharges += Number(item.otherCharges) || 0;
  }

  // OFFICIAL ASSESSED LOSS (PRE-VAT): Sum of Net Parts + Labour + Paint + Other Charges
  const grossAssessment = Math.round((totalNetParts + totalLabour + totalPaint + totalOtherCharges) * 100) / 100;
  const preVatAssessedLoss = grossAssessment;

  // GLOBAL VAT FORMULA: VAT = Total Assessed Loss (Pre-VAT) × 0.05
  const totalVat = Math.round(preVatAssessedLoss * VAT_RATE * 100) / 100;

  // Total Repair Cost Including Tax = Pre-VAT Assessed Loss + VAT
  const totalRepairCostIncludingTax = Math.round((grossAssessment + totalVat) * 100) / 100;
  const indicativeTotalWithVat = totalRepairCostIncludingTax;

  const deductible = Number(adjustments.policyDeductible) || 0;
  const salvage = Number(adjustments.salvageValue) || 0;
  const betterment = Number(adjustments.betterment) || 0;
  const otherDeduction = Number(adjustments.otherDeduction) || 0;
  const otherAddition = Number(adjustments.otherAddition) || 0;

  // OFFICIAL NET RECOMMENDED LOSS (PRE-VAT)
  const finalRecommendedLoss = Math.round(
    Math.max(0, grossAssessment - deductible - salvage - betterment - otherDeduction + otherAddition) * 100
  ) / 100;

  const finalRecommendedLossWithVat = Math.round((finalRecommendedLoss + totalVat) * 100) / 100;

  return {
    totalClaimedAmount: Math.round(totalClaimedAmount * 100) / 100,
    totalAssessedPartsGross: Math.round(totalAssessedPartsGross * 100) / 100,
    totalDepreciation: Math.round(totalDepreciation * 100) / 100,
    totalNetParts: Math.round(totalNetParts * 100) / 100,
    totalLabour: Math.round(totalLabour * 100) / 100,
    totalPaint: Math.round(totalPaint * 100) / 100,
    totalOtherCharges: Math.round(totalOtherCharges * 100) / 100,
    totalTaxableAmount: grossAssessment,
    vatRate: 5,
    vatAmount: totalVat,
    vatEnabled: true,
    totalVat: totalVat,
    totalGst: totalVat,
    grossAssessment: grossAssessment,
    preVatAssessedLoss: preVatAssessedLoss,
    totalRepairCostIncludingTax: totalRepairCostIncludingTax,
    indicativeTotalWithVat: indicativeTotalWithVat,
    finalRecommendedLoss: finalRecommendedLoss,
    finalRecommendedLossWithVat: finalRecommendedLossWithVat,
  };
}

export const calculateFinancialSummary = calculateSummary;

export function formatCurrency(
  amount: number | undefined | null,
  currency: CurrencyCode | string = 'AED'
): string {
  if (amount === undefined || amount === null || isNaN(amount)) {
    return `${currency} 0.00`;
  }
  
  const num = Number(amount);
  const formatted = num.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return `${currency} ${formatted}`;
}

export function formatDate(dateString: string | undefined): string {
  if (!dateString) return '—';
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return dateString;
    return d.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return dateString;
  }
}
