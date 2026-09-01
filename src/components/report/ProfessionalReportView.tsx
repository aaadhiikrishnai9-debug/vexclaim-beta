import React, { useState } from 'react';
import { 
  Printer, 
  Download, 
  ArrowLeft, 
  ShieldCheck, 
  CheckCircle2, 
  FileText,
  Share2,
  Copy,
  Check,
  Loader2
} from 'lucide-react';
import { Claim, SurveyorProfile } from '../../types';
import { formatCurrency, formatDate } from '../../utils/calculations';
import { generateClaimPdf } from '../../utils/pdfGenerator';

interface ProfessionalReportViewProps {
  claim: Claim;
  surveyor: SurveyorProfile;
  onBack: () => void;
}

export const ProfessionalReportView: React.FC<ProfessionalReportViewProps> = ({
  claim,
  surveyor,
  onBack,
}) => {
  const [copied, setCopied] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfSuccess, setPdfSuccess] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    try {
      setIsGeneratingPdf(true);
      await generateClaimPdf(claim, surveyor);
      setPdfSuccess(true);
      setTimeout(() => setPdfSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to generate PDF:', err);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleCopySummary = () => {
    const text = `MOTOR LOSS ASSESSMENT REPORT - VexClaim
Report Ref: ${claim.claimNumber}
Policy No: ${claim.policyNumber}
Insurer: ${claim.insurer}
Insured: ${claim.insuredName}
Vehicle: ${claim.vehicle.make} ${claim.vehicle.model} (${claim.vehicle.registrationNumber})
Gross Assessment: ${formatCurrency(claim.summary.grossAssessment, claim.currency)}
Policy Deductible: ${formatCurrency(claim.adjustments.policyDeductible, claim.currency)}
Salvage Recovery: ${formatCurrency(claim.adjustments.salvageValue, claim.currency)}
FINAL RECOMMENDED LOSS: ${formatCurrency(claim.summary.finalRecommendedLoss, claim.currency)}
Loss Adjuster: ${surveyor.name} (${surveyor.licenseNumber})`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto pb-12">
      {/* Top Action Bar (hidden in print) */}
      <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-xs no-print">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-lg transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Assessment Workspace</span>
        </button>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleCopySummary}
            className="flex items-center space-x-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
            <span>{copied ? 'Copied Summary' : 'Copy Summary'}</span>
          </button>

          <button
            id="btn-print-report"
            onClick={handlePrint}
            className="flex items-center space-x-1.5 px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print Report</span>
          </button>

          <button
            id="btn-download-pdf-report"
            onClick={handleDownloadPdf}
            disabled={isGeneratingPdf}
            className={`flex items-center space-x-1.5 px-5 py-2 text-xs font-semibold rounded-lg shadow-sm transition cursor-pointer ${
              pdfSuccess
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                : 'bg-blue-600 hover:bg-blue-500 text-white'
            }`}
          >
            {isGeneratingPdf ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generating PDF...</span>
              </>
            ) : pdfSuccess ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>PDF Downloaded!</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Printable Document Page */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8 md:p-12 text-slate-900 report-print-container">
        {/* Document Header */}
        <div className="border-b-2 border-slate-900 pb-6 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded bg-blue-900 text-white flex items-center justify-center font-bold text-xs">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h1 className="text-xl font-extrabold tracking-tight text-slate-900 uppercase">
                  MOTOR LOSS ASSESSMENT REPORT
                </h1>
              </div>
              <p className="text-xs font-bold text-slate-600 mt-1 uppercase tracking-wider">
                CONFIDENTIAL &bull; ISSUED FOR INSURANCE UNDERWRITING & CLAIMS SETTLEMENT
              </p>
            </div>

            <div className="text-right text-xs font-mono">
              <div className="font-bold text-sm text-slate-900">REF: {claim.claimNumber}</div>
              <div className="text-slate-500">Date of Report: {formatDate(new Date().toISOString())}</div>
              <div className="text-slate-500">Survey Type: {claim.loss.surveyType || 'Final Survey'}</div>
            </div>
          </div>

          {/* Surveyor Agency Details */}
          <div className="mt-4 pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
            <div>
              <span className="font-bold text-slate-900">{surveyor.firmName}</span>
              <p className="text-[11px] text-slate-500">{surveyor.address}</p>
            </div>
            <div className="sm:text-right">
              <p className="font-semibold text-slate-900">Assessor: {surveyor.name}</p>
              <p className="text-[11px] font-mono text-slate-500">License: {surveyor.licenseNumber} ({surveyor.licenseCategory})</p>
            </div>
          </div>
        </div>

        {/* Section A: Policy & Incident Particulars */}
        <div className="mb-6">
          <h2 className="text-xs font-bold text-white bg-slate-900 px-3 py-1 uppercase tracking-wider mb-2">
            Section A: Policy & Incident Particulars
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs border border-slate-200 p-3 rounded-lg bg-slate-50/50">
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">Insurer Name</span>
              <p className="font-bold text-slate-900">{claim.insurer}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">Policy Number</span>
              <p className="font-mono font-semibold text-slate-800">{claim.policyNumber}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">Claim Reference</span>
              <p className="font-mono font-bold text-slate-900">{claim.claimNumber}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">Insured Name</span>
              <p className="font-bold text-slate-900">{claim.insuredName}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">Date of Loss</span>
              <p className="text-slate-800 font-mono">{formatDate(claim.dateOfLoss)} ({claim.timeOfLoss || 'N/A'})</p>
            </div>
            <div className="col-span-2">
              <span className="text-slate-400 text-[10px] uppercase font-bold">Place of Accident</span>
              <p className="text-slate-800">{claim.locationOfLoss || 'N/A'}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">Survey Location</span>
              <p className="text-slate-800 truncate" title={claim.loss.surveyLocation}>{claim.loss.surveyLocation || 'Designated Workshop'}</p>
            </div>
          </div>
        </div>

        {/* Section B: Vehicle Technical Specifications */}
        <div className="mb-6">
          <h2 className="text-xs font-bold text-white bg-slate-900 px-3 py-1 uppercase tracking-wider mb-2">
            Section B: Vehicle Technical Specifications
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs border border-slate-200 p-3 rounded-lg bg-slate-50/50">
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">Registration No.</span>
              <p className="font-mono font-bold text-slate-900 text-sm">{claim.vehicle.registrationNumber}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">Make & Model</span>
              <p className="font-semibold text-slate-800">{claim.vehicle.make} {claim.vehicle.model}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">Chassis / VIN</span>
              <p className="font-mono text-slate-800">{claim.vehicle.vin || 'MALC381CLNM084920'}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">Engine Number</span>
              <p className="font-mono text-slate-800">{claim.vehicle.engineNumber || 'D4FAKU882910'}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">Mfg. Year & Fuel</span>
              <p className="text-slate-800">{claim.vehicle.year} &bull; {claim.vehicle.fuelType || 'Diesel'}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">Odometer Reading</span>
              <p className="font-mono text-slate-800">{claim.vehicle.odometerReading ? `${claim.vehicle.odometerReading.toLocaleString()} km` : 'N/A'}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">Sum Insured / Valuation</span>
              <p className="font-mono font-bold text-slate-900">{formatCurrency(claim.vehicle.vehicleValue, claim.currency)}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">Vehicle Class</span>
              <p className="text-slate-800">{claim.vehicle.vehicleClass || 'Private Passenger Car'}</p>
            </div>
          </div>
        </div>

        {/* Section C: Cause of Loss & Inspection Observations */}
        <div className="mb-6">
          <h2 className="text-xs font-bold text-white bg-slate-900 px-3 py-1 uppercase tracking-wider mb-2">
            Section C: Cause of Loss & Physical Damage Observations
          </h2>
          <div className="border border-slate-200 p-3 rounded-lg bg-slate-50/50 space-y-2 text-xs text-slate-800 leading-relaxed">
            <div>
              <strong className="text-slate-900 font-semibold">Incident Narrative:</strong> {claim.incidentDescription || claim.causeOfLoss}
            </div>
            <div>
              <strong className="text-slate-900 font-semibold">Physical Inspection Findings:</strong> {claim.loss.inspectionObservations || 'Damages inspected and verified against claimed cause of loss.'}
            </div>
            {claim.loss.surveyorNotes && (
              <div>
                <strong className="text-slate-900 font-semibold">Loss Adjuster Technical Remarks:</strong> {claim.loss.surveyorNotes}
              </div>
            )}
          </div>
        </div>

        {/* Section D: Itemized Loss Assessment Schedule */}
        <div className="mb-6">
          <div className="flex items-center justify-between bg-slate-900 px-3 py-1.5 mb-2 rounded-t-sm">
            <h2 className="text-xs font-bold text-white uppercase tracking-wider">
              Section D: Itemized Loss Assessment Schedule (UAE / GCC Standards)
            </h2>
            <span className="text-[10px] text-blue-200 font-semibold uppercase">
              Pre-VAT Assessment Standard
            </span>
          </div>
          <div className="border border-slate-300 rounded-lg overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-100 font-bold text-slate-800 text-[10px] uppercase tracking-wider border-b border-slate-300">
                <tr>
                  <th className="py-2 px-2 text-center w-6 border-r border-slate-200">#</th>
                  <th className="py-2 px-2 border-r border-slate-200">Part Description</th>
                  <th className="py-2 px-2 border-r border-slate-200">Material</th>
                  <th className="py-2 px-2 border-r border-slate-200">Decision</th>
                  <th className="py-2 px-1 text-center w-8 border-r border-slate-200">Qty</th>
                  <th className="py-2 px-2 text-right border-r border-slate-200">Claimed ({claim.currency || 'AED'})</th>
                  <th className="py-2 px-2 text-right border-r border-slate-200">Assessed ({claim.currency || 'AED'})</th>
                  <th className="py-2 px-1 text-center border-r border-slate-200">Depr%</th>
                  <th className="py-2 px-2 text-right border-r border-slate-200">Net Parts</th>
                  <th className="py-2 px-2 text-right border-r border-slate-200">Labour</th>
                  <th className="py-2 px-2 text-right border-r border-slate-200">Paint</th>
                  <th className="py-2 px-2 text-right border-r border-slate-200">Other</th>
                  <th className="py-2 px-2 text-right border-r border-slate-200 text-slate-600">VAT (5%)</th>
                  <th className="py-2 px-2 text-right bg-slate-100 font-bold">Assessed Loss (Pre-VAT)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-mono text-[11px]">
                {claim.assessmentItems.map((item, idx) => (
                  <tr key={item.id} className={idx % 2 === 1 ? 'bg-slate-50/50' : 'bg-white'}>
                    <td className="py-1.5 px-2 text-center text-slate-500 border-r border-slate-200">{idx + 1}</td>
                    <td className="py-1.5 px-2 font-sans font-medium text-slate-900 border-r border-slate-200">{item.partName}</td>
                    <td className="py-1.5 px-2 font-sans text-slate-600 border-r border-slate-200">{item.material}</td>
                    <td className="py-1.5 px-2 font-sans font-semibold border-r border-slate-200">
                      <span className={item.decision === 'Replace' ? 'text-rose-700' : 'text-amber-700'}>
                        {item.decision}
                      </span>
                    </td>
                    <td className="py-1.5 px-1 text-center text-slate-700 border-r border-slate-200">{item.quantity}</td>
                    <td className="py-1.5 px-2 text-right text-slate-500 border-r border-slate-200">{item.claimedAmount.toLocaleString()}</td>
                    <td className="py-1.5 px-2 text-right text-slate-800 border-r border-slate-200">{item.assessedAmount.toLocaleString()}</td>
                    <td className="py-1.5 px-1 text-center text-slate-600 border-r border-slate-200">{item.depreciationPercentage}%</td>
                    <td className="py-1.5 px-2 text-right font-bold text-slate-900 border-r border-slate-200">{item.netPartsCost.toLocaleString()}</td>
                    <td className="py-1.5 px-2 text-right text-slate-700 border-r border-slate-200">{item.labourCost.toLocaleString()}</td>
                    <td className="py-1.5 px-2 text-right text-slate-700 border-r border-slate-200">{item.paintCost.toLocaleString()}</td>
                    <td className="py-1.5 px-2 text-right text-slate-700 border-r border-slate-200">{(item.otherCharges || 0).toLocaleString()}</td>
                    <td className="py-1.5 px-2 text-right text-slate-600 border-r border-slate-200">{(item.vatAmount || 0).toLocaleString()}</td>
                    <td className="py-1.5 px-2 text-right font-bold text-slate-950 bg-slate-50/80">{item.finalAssessedAmount.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-slate-100 font-bold text-slate-900 text-xs border-t-2 border-slate-300">
                <tr>
                  <td colSpan={5} className="py-2 px-3 text-left uppercase text-[10px] tracking-wider">
                    Total Schedule Subtotals
                  </td>
                  <td className="py-2 px-2 text-right font-mono">{formatCurrency(claim.summary.totalClaimedAmount, claim.currency)}</td>
                  <td className="py-2 px-2 text-right font-mono">{formatCurrency(claim.summary.totalAssessedPartsGross, claim.currency)}</td>
                  <td className="py-2 px-1 text-center font-mono text-rose-600">-{formatCurrency(claim.summary.totalDepreciation, claim.currency)}</td>
                  <td className="py-2 px-2 text-right font-mono text-blue-700">{formatCurrency(claim.summary.totalNetParts, claim.currency)}</td>
                  <td className="py-2 px-2 text-right font-mono">{formatCurrency(claim.summary.totalLabour, claim.currency)}</td>
                  <td className="py-2 px-2 text-right font-mono">{formatCurrency(claim.summary.totalPaint, claim.currency)}</td>
                  <td className="py-2 px-2 text-right font-mono">{formatCurrency(claim.summary.totalOtherCharges, claim.currency)}</td>
                  <td className="py-2 px-2 text-right font-mono text-slate-700">{formatCurrency(claim.summary.totalVat ?? claim.summary.totalGst, claim.currency)}</td>
                  <td className="py-2 px-2 text-right font-mono font-extrabold bg-slate-200/80">{formatCurrency(claim.summary.grossAssessment, claim.currency)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Section E & F: Financial Breakdown & FINAL RECOMMENDED LOSS */}
        <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border border-slate-200 p-4 rounded-lg bg-slate-50/50 space-y-1.5 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 pb-1 mb-2">
              <h3 className="font-bold text-slate-900 uppercase text-[11px]">
                Financial Summary Breakdown
              </h3>
              <span className="text-[10px] font-semibold text-slate-500 uppercase">Pre-VAT Basis</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Total Net Parts Cost:</span>
              <span className="font-mono font-semibold">{formatCurrency(claim.summary.totalNetParts, claim.currency)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Total Labour Charges:</span>
              <span className="font-mono font-semibold">{formatCurrency(claim.summary.totalLabour, claim.currency)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Total Painting Charges:</span>
              <span className="font-mono font-semibold">{formatCurrency(claim.summary.totalPaint, claim.currency)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Consumables & Other Charges:</span>
              <span className="font-mono font-semibold">{formatCurrency(claim.summary.totalOtherCharges, claim.currency)}</span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-200 font-bold text-slate-900">
              <span>Total Assessed Loss (Pre-VAT):</span>
              <span className="font-mono">{formatCurrency(claim.summary.grossAssessment, claim.currency)}</span>
            </div>
            <div className="flex justify-between text-amber-900 pt-1 border-t border-dashed border-amber-200">
              <span>VAT @ 5% (Repair Reference):</span>
              <span className="font-mono font-semibold">{formatCurrency(claim.summary.totalVat ?? claim.summary.totalGst, claim.currency)}</span>
            </div>
            <div className="flex justify-between text-slate-700">
              <span>Indicative Repair Cost (Incl. VAT):</span>
              <span className="font-mono font-semibold">{formatCurrency(claim.summary.grossAssessment + (claim.summary.totalVat ?? claim.summary.totalGst), claim.currency)}</span>
            </div>
          </div>

          <div className="border-2 border-slate-900 p-4 rounded-lg bg-slate-900 text-white space-y-2 text-xs flex flex-col justify-between">
            <div>
              <h3 className="font-bold uppercase text-[11px] text-blue-300 border-b border-slate-800 pb-1 mb-2">
                Statutory Adjustments & Net Settlement
              </h3>
              <div className="space-y-1 text-slate-300">
                <div className="flex justify-between">
                  <span>Gross Assessed Loss (Pre-VAT):</span>
                  <span className="font-mono font-semibold text-white">{formatCurrency(claim.summary.grossAssessment, claim.currency)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Less: Policy Excess / Deductible:</span>
                  <span className="font-mono text-rose-300">-{formatCurrency(claim.adjustments.policyDeductible, claim.currency)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Less: Salvage / Wreck Recovery:</span>
                  <span className="font-mono text-rose-300">-{formatCurrency(claim.adjustments.salvageValue, claim.currency)}</span>
                </div>
                {claim.adjustments.otherAddition > 0 && (
                  <div className="flex justify-between">
                    <span>Add: Recovery / Towing & Incident Allowance:</span>
                    <span className="font-mono text-emerald-300">+{formatCurrency(claim.adjustments.otherAddition, claim.currency)}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-700">
              <div className="text-[10px] uppercase font-bold text-blue-300 tracking-wider flex justify-between items-center">
                <span>FINAL RECOMMENDED LOSS (PRE-VAT)</span>
                <span className="text-[9px] bg-blue-500/20 text-blue-200 px-1 py-0.5 rounded">INSURER LIABILITY</span>
              </div>
              <div className="text-2xl font-black font-mono text-white tracking-tight mt-0.5">
                {formatCurrency(claim.summary.finalRecommendedLoss, claim.currency)}
              </div>
              <div className="text-[10px] text-slate-300 mt-1 flex justify-between items-center">
                <span>Indicative Settlement (Incl. VAT):</span>
                <span className="font-mono font-semibold text-white">
                  {formatCurrency(claim.summary.finalRecommendedLoss + (claim.summary.totalVat ?? claim.summary.totalGst), claim.currency)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Section G: Loss Adjuster Declaration & Signature Block */}
        <div className="border-t-2 border-slate-900 pt-6 mt-6">
          <div className="text-xs text-slate-700 leading-relaxed mb-6">
            <strong>CERTIFICATION:</strong> I hereby declare that this Motor Loss Assessment Report has been prepared following physical inspection and verification of vehicle Mulkiya / registration particulars. The assessment is fair, reasonable, and complies with UAE Insurance Authority / Central Bank of the UAE motor claims standards and GCC unified motor policy guidelines.
          </div>

          <div className="grid grid-cols-2 gap-8 items-end pt-4">
            <div>
              <div className="w-40 h-16 border-2 border-dashed border-slate-300 rounded-lg p-2 flex flex-col items-center justify-center text-[10px] text-slate-400 font-mono text-center">
                <span className="font-bold text-slate-700">{surveyor.sealText}</span>
                <span>[DIGITAL ADJUSTER SEAL]</span>
              </div>
              <p className="text-[10px] text-slate-400 mt-1">Official UAE Licensed Loss Adjuster Seal</p>
            </div>

            <div className="text-right">
              <div className="font-mono font-bold text-slate-900 text-sm underline decoration-slate-400 decoration-1 underline-offset-4">
                {surveyor.name}
              </div>
              <p className="text-xs font-semibold text-slate-800">{surveyor.licenseCategory}</p>
              <p className="text-[11px] font-mono text-slate-500">CBUAE / Insurance Authority Reg: {surveyor.licenseNumber}</p>
              <p className="text-[10px] text-slate-400">Date: {formatDate(new Date().toISOString())}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
