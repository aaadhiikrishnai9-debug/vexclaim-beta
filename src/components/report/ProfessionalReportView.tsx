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
import { useLanguage } from '../../i18n/LanguageContext';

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
  const { t, language, isRTL } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfSuccess, setPdfSuccess] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    try {
      setIsGeneratingPdf(true);
      await generateClaimPdf(claim, surveyor, language);
      setPdfSuccess(true);
      setTimeout(() => setPdfSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to generate PDF:', err);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleCopySummary = () => {
    const text = language === 'ar'
      ? `تقرير تقدير أضرار المركبة - VexClaims
مرجع التقرير: ${claim.claimNumber}
رقم الوثيقة: ${claim.policyNumber}
شركة التأمين: ${claim.insurer}
المؤمّن له: ${claim.insuredName}
المركبة: ${claim.vehicle.make} ${claim.vehicle.model} (${claim.vehicle.registrationNumber})
إجمالي التقييم (قبل الضريبة): ${formatCurrency(claim.summary.grossAssessment, claim.currency)}
تحمل الوثيقة: ${formatCurrency(claim.adjustments.policyDeductible, claim.currency)}
قيمة الحطام/الخردة: ${formatCurrency(claim.adjustments.salvageValue, claim.currency)}
صافي الخسارة الموصى بها: ${formatCurrency(claim.summary.finalRecommendedLoss, claim.currency)}
معاين وخبير الخسائر: ${surveyor.name} (${surveyor.licenseNumber})`
      : `MOTOR LOSS ASSESSMENT REPORT - VexClaims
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
          className="flex items-center space-x-2 rtl:space-x-reverse text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-lg transition cursor-pointer"
        >
          <ArrowLeft className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
          <span>{t.report.backToWorkspace}</span>
        </button>

        <div className="flex items-center space-x-2 rtl:space-x-reverse">
          <button
            onClick={handleCopySummary}
            className="flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
            <span>{copied ? t.report.copiedSummary : t.report.copySummary}</span>
          </button>

          <button
            id="btn-print-report"
            onClick={handlePrint}
            className="flex items-center space-x-1.5 rtl:space-x-reverse px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>{t.report.printReport}</span>
          </button>

          <button
            id="btn-download-pdf-report"
            onClick={handleDownloadPdf}
            disabled={isGeneratingPdf}
            className={`flex items-center space-x-1.5 rtl:space-x-reverse px-5 py-2 text-xs font-semibold rounded-lg shadow-sm transition cursor-pointer ${
              pdfSuccess
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                : 'bg-blue-600 hover:bg-blue-500 text-white'
            }`}
          >
            {isGeneratingPdf ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{t.reviewSignoff.generatingPdf}</span>
              </>
            ) : pdfSuccess ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>{t.reviewSignoff.pdfDownloaded}</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>{t.report.downloadPdf}</span>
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
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <div className="w-7 h-7 rounded bg-blue-900 text-white flex items-center justify-center font-bold text-xs">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h1 className="text-xl font-extrabold tracking-tight text-slate-900 uppercase">
                  {t.report.documentTitle}
                </h1>
              </div>
              <p className="text-xs font-bold text-slate-600 mt-1 uppercase tracking-wider">
                {t.report.confidentialNotice}
              </p>
            </div>

            <div className="text-right rtl:text-left text-xs font-mono">
              <div className="font-bold text-sm text-slate-900" dir="ltr">{t.report.reportRef} {claim.claimNumber}</div>
              <div className="text-slate-500">{t.report.dateOfReport} {formatDate(new Date().toISOString())}</div>
              <div className="text-slate-500">{t.report.surveyType} {claim.loss.surveyType || (language === 'ar' ? 'معاينة نهائية' : 'Final Survey')}</div>
            </div>
          </div>

          {/* Surveyor Agency Details */}
          <div className="mt-4 pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
            <div>
              <span className="font-bold text-slate-900">{surveyor.firmName}</span>
              <p className="text-[11px] text-slate-500">{surveyor.address}</p>
            </div>
            <div className="sm:text-right rtl:sm:text-left">
              <p className="font-semibold text-slate-900">{t.report.adjusterName}: {surveyor.name}</p>
              <p className="text-[11px] font-mono text-slate-500">{t.report.license} {surveyor.licenseNumber} ({surveyor.licenseCategory})</p>
            </div>
          </div>
        </div>

        {/* Section A: Policy & Incident Particulars */}
        <div className="mb-6">
          <h2 className="text-xs font-bold text-white bg-slate-900 px-3 py-1 uppercase tracking-wider mb-2">
            {t.report.sectionA}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs border border-slate-200 p-3 rounded-lg bg-slate-50/50">
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">{t.claimInfo.insurer}</span>
              <p className="font-bold text-slate-900">{claim.insurer}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">{t.claimInfo.policyNumber}</span>
              <p className="font-mono font-semibold text-slate-800" dir="ltr">{claim.policyNumber}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">{t.claimInfo.claimNumber}</span>
              <p className="font-mono font-bold text-slate-900" dir="ltr">{claim.claimNumber}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">{t.claimInfo.insuredName}</span>
              <p className="font-bold text-slate-900">{claim.insuredName}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">{t.claimInfo.dateOfLoss}</span>
              <p className="text-slate-800 font-mono">{formatDate(claim.dateOfLoss)} ({claim.timeOfLoss || 'N/A'})</p>
            </div>
            <div className="col-span-2">
              <span className="text-slate-400 text-[10px] uppercase font-bold">{t.claimInfo.accidentLocation}</span>
              <p className="text-slate-800">{claim.locationOfLoss || 'N/A'}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">{language === 'ar' ? 'موقع المعاينة' : 'Survey Location'}</span>
              <p className="text-slate-800 truncate" title={claim.loss.surveyLocation}>{claim.loss.surveyLocation || (language === 'ar' ? 'الورشة المعتمدة' : 'Designated Workshop')}</p>
            </div>
          </div>
        </div>

        {/* Section B: Vehicle Technical Specifications */}
        <div className="mb-6">
          <h2 className="text-xs font-bold text-white bg-slate-900 px-3 py-1 uppercase tracking-wider mb-2">
            {t.report.sectionB}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs border border-slate-200 p-3 rounded-lg bg-slate-50/50">
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">{t.vehicleLoss.registrationNumber}</span>
              <p className="font-mono font-bold text-slate-900 text-sm" dir="ltr">{claim.vehicle.registrationNumber}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">{t.vehicleLoss.make} & {t.vehicleLoss.model}</span>
              <p className="font-semibold text-slate-800">{claim.vehicle.make} {claim.vehicle.model}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">{t.vehicleLoss.vinChassis}</span>
              <p className="font-mono text-slate-800" dir="ltr">{claim.vehicle.vin || 'MALC381CLNM084920'}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">{t.vehicleLoss.engineNumber}</span>
              <p className="font-mono text-slate-800" dir="ltr">{claim.vehicle.engineNumber || 'D4FAKU882910'}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">{t.vehicleLoss.manufacturingYear} & {t.vehicleLoss.fuelType}</span>
              <p className="text-slate-800">{claim.vehicle.year} &bull; {claim.vehicle.fuelType || 'Petrol'}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">{t.vehicleLoss.odometerReading}</span>
              <p className="font-mono text-slate-800" dir="ltr">{claim.vehicle.odometerReading ? `${claim.vehicle.odometerReading.toLocaleString()} km` : 'N/A'}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">{t.vehicleLoss.sumInsured}</span>
              <p className="font-mono font-bold text-slate-900" dir="ltr">{formatCurrency(claim.vehicle.vehicleValue, claim.currency)}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold">{t.vehicleLoss.vehicleClass}</span>
              <p className="text-slate-800">{claim.vehicle.vehicleClass || (language === 'ar' ? 'سيارة ركاب خاصة' : 'Private Passenger Car')}</p>
            </div>
          </div>
        </div>

        {/* Section C: Cause of Loss & Inspection Observations */}
        <div className="mb-6">
          <h2 className="text-xs font-bold text-white bg-slate-900 px-3 py-1 uppercase tracking-wider mb-2">
            {t.report.sectionC}
          </h2>
          <div className="border border-slate-200 p-3 rounded-lg bg-slate-50/50 space-y-2 text-xs text-slate-800 leading-relaxed">
            <div>
              <strong className="text-slate-900 font-semibold">{language === 'ar' ? 'سرد تفاصيل الحادث:' : 'Incident Narrative:'}</strong> {claim.incidentDescription || claim.causeOfLoss}
            </div>
            <div>
              <strong className="text-slate-900 font-semibold">{language === 'ar' ? 'نتائج المعاينة المادية:' : 'Physical Inspection Findings:'}</strong> {claim.loss.inspectionObservations || (language === 'ar' ? 'تمت معاينة الأضرار ومطابقتها مع أسباب الحادث المصرح عنها.' : 'Damages inspected and verified against claimed cause of loss.')}
            </div>
            {claim.loss.surveyorNotes && (
              <div>
                <strong className="text-slate-900 font-semibold">{language === 'ar' ? 'ملاحظات المعاين الفنية:' : 'Loss Adjuster Technical Remarks:'}</strong> {claim.loss.surveyorNotes}
              </div>
            )}
          </div>
        </div>

        {/* Section D: Itemized Loss Assessment Schedule */}
        <div className="mb-6">
          <div className="flex items-center justify-between bg-slate-900 px-3 py-1.5 mb-2 rounded-t-sm">
            <h2 className="text-xs font-bold text-white uppercase tracking-wider">
              {t.report.sectionD}
            </h2>
            <span className="text-[10px] text-blue-200 font-semibold uppercase">
              {t.report.preVatBasis}
            </span>
          </div>
          <div className="border border-slate-300 rounded-lg overflow-x-auto">
            <table className="w-full text-left rtl:text-right text-xs border-collapse">
              <thead className="bg-slate-100 font-bold text-slate-800 text-[10px] uppercase tracking-wider border-b border-slate-300">
                <tr>
                  <th className="py-2 px-2 text-center w-6 border-r rtl:border-l rtl:border-r-0 border-slate-200">#</th>
                  <th className="py-2 px-2 border-r rtl:border-l rtl:border-r-0 border-slate-200">{t.assessmentTable.partDescription}</th>
                  <th className="py-2 px-2 border-r rtl:border-l rtl:border-r-0 border-slate-200">{t.assessmentTable.material}</th>
                  <th className="py-2 px-2 border-r rtl:border-l rtl:border-r-0 border-slate-200">{t.assessmentTable.decision}</th>
                  <th className="py-2 px-1 text-center w-8 border-r rtl:border-l rtl:border-r-0 border-slate-200">{t.assessmentTable.qty}</th>
                  <th className="py-2 px-2 text-right rtl:text-left border-r rtl:border-l rtl:border-r-0 border-slate-200">{t.assessmentTable.claimed} ({claim.currency || 'AED'})</th>
                  <th className="py-2 px-2 text-right rtl:text-left border-r rtl:border-l rtl:border-r-0 border-slate-200">{t.assessmentTable.assessed} ({claim.currency || 'AED'})</th>
                  <th className="py-2 px-1 text-center border-r rtl:border-l rtl:border-r-0 border-slate-200">{t.assessmentTable.deprPercent}</th>
                  <th className="py-2 px-2 text-right rtl:text-left border-r rtl:border-l rtl:border-r-0 border-slate-200">{t.assessmentTable.netParts}</th>
                  <th className="py-2 px-2 text-right rtl:text-left border-r rtl:border-l rtl:border-r-0 border-slate-200">{t.assessmentTable.labour}</th>
                  <th className="py-2 px-2 text-right rtl:text-left border-r rtl:border-l rtl:border-r-0 border-slate-200">{t.assessmentTable.paint}</th>
                  <th className="py-2 px-2 text-right rtl:text-left border-r rtl:border-l rtl:border-r-0 border-slate-200">{t.assessmentTable.otherCharges}</th>
                  <th className="py-2 px-2 text-right rtl:text-left border-r rtl:border-l rtl:border-r-0 border-slate-200 text-slate-600">{t.assessmentTable.vatFivePercent}</th>
                  <th className="py-2 px-2 text-right rtl:text-left bg-slate-100 font-bold">{t.assessmentTable.assessedLossPreVat}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-mono text-[11px]">
                {claim.assessmentItems.map((item, idx) => (
                  <tr key={item.id} className={idx % 2 === 1 ? 'bg-slate-50/50' : 'bg-white'}>
                    <td className="py-1.5 px-2 text-center text-slate-500 border-r rtl:border-l rtl:border-r-0 border-slate-200">{idx + 1}</td>
                    <td className="py-1.5 px-2 font-sans font-medium text-slate-900 border-r rtl:border-l rtl:border-r-0 border-slate-200">{item.partName}</td>
                    <td className="py-1.5 px-2 font-sans text-slate-600 border-r rtl:border-l rtl:border-r-0 border-slate-200">{item.material}</td>
                    <td className="py-1.5 px-2 font-sans font-semibold border-r rtl:border-l rtl:border-r-0 border-slate-200">
                      <span className={item.decision === 'Replace' ? 'text-rose-700' : 'text-amber-700'}>
                        {item.decision === 'Replace' ? t.assessmentTable.replace : t.assessmentTable.repair}
                      </span>
                    </td>
                    <td className="py-1.5 px-1 text-center text-slate-700 border-r rtl:border-l rtl:border-r-0 border-slate-200">{item.quantity}</td>
                    <td className="py-1.5 px-2 text-right rtl:text-left text-slate-500 border-r rtl:border-l rtl:border-r-0 border-slate-200" dir="ltr">{item.claimedAmount.toLocaleString()}</td>
                    <td className="py-1.5 px-2 text-right rtl:text-left text-slate-800 border-r rtl:border-l rtl:border-r-0 border-slate-200" dir="ltr">{item.assessedAmount.toLocaleString()}</td>
                    <td className="py-1.5 px-1 text-center text-slate-600 border-r rtl:border-l rtl:border-r-0 border-slate-200" dir="ltr">{item.depreciationPercentage}%</td>
                    <td className="py-1.5 px-2 text-right rtl:text-left font-bold text-slate-900 border-r rtl:border-l rtl:border-r-0 border-slate-200" dir="ltr">{item.netPartsCost.toLocaleString()}</td>
                    <td className="py-1.5 px-2 text-right rtl:text-left text-slate-700 border-r rtl:border-l rtl:border-r-0 border-slate-200" dir="ltr">{item.labourCost.toLocaleString()}</td>
                    <td className="py-1.5 px-2 text-right rtl:text-left text-slate-700 border-r rtl:border-l rtl:border-r-0 border-slate-200" dir="ltr">{item.paintCost.toLocaleString()}</td>
                    <td className="py-1.5 px-2 text-right rtl:text-left text-slate-700 border-r rtl:border-l rtl:border-r-0 border-slate-200" dir="ltr">{(item.otherCharges || 0).toLocaleString()}</td>
                    <td className="py-1.5 px-2 text-right rtl:text-left text-slate-600 border-r rtl:border-l rtl:border-r-0 border-slate-200" dir="ltr">{(item.vatAmount || 0).toLocaleString()}</td>
                    <td className="py-1.5 px-2 text-right rtl:text-left font-bold text-slate-950 bg-slate-50/80" dir="ltr">{item.finalAssessedAmount.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-slate-100 font-bold text-slate-900 text-xs border-t-2 border-slate-300">
                <tr>
                  <td colSpan={5} className="py-2 px-3 text-left rtl:text-right uppercase text-[10px] tracking-wider">
                    {language === 'ar' ? 'إجماليات جدول التقييم' : 'Total Schedule Subtotals'}
                  </td>
                  <td className="py-2 px-2 text-right rtl:text-left font-mono" dir="ltr">{formatCurrency(claim.summary.totalClaimedAmount, claim.currency)}</td>
                  <td className="py-2 px-2 text-right rtl:text-left font-mono" dir="ltr">{formatCurrency(claim.summary.totalAssessedPartsGross, claim.currency)}</td>
                  <td className="py-2 px-1 text-center font-mono text-rose-600" dir="ltr">-{formatCurrency(claim.summary.totalDepreciation, claim.currency)}</td>
                  <td className="py-2 px-2 text-right rtl:text-left font-mono text-blue-700" dir="ltr">{formatCurrency(claim.summary.totalNetParts, claim.currency)}</td>
                  <td className="py-2 px-2 text-right rtl:text-left font-mono" dir="ltr">{formatCurrency(claim.summary.totalLabour, claim.currency)}</td>
                  <td className="py-2 px-2 text-right rtl:text-left font-mono" dir="ltr">{formatCurrency(claim.summary.totalPaint, claim.currency)}</td>
                  <td className="py-2 px-2 text-right rtl:text-left font-mono" dir="ltr">{formatCurrency(claim.summary.totalOtherCharges, claim.currency)}</td>
                  <td className="py-2 px-2 text-right rtl:text-left font-mono text-slate-700" dir="ltr">{formatCurrency(claim.summary.totalVat ?? claim.summary.totalGst, claim.currency)}</td>
                  <td className="py-2 px-2 text-right rtl:text-left font-mono font-extrabold bg-slate-200/80" dir="ltr">{formatCurrency(claim.summary.grossAssessment, claim.currency)}</td>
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
                {t.report.sectionE}
              </h3>
              <span className="text-[10px] font-semibold text-slate-500 uppercase">{t.report.preVatBasis}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">{t.assessmentTable.totalNetParts}:</span>
              <span className="font-mono font-semibold" dir="ltr">{formatCurrency(claim.summary.totalNetParts, claim.currency)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">{t.assessmentTable.totalLabour}:</span>
              <span className="font-mono font-semibold" dir="ltr">{formatCurrency(claim.summary.totalLabour, claim.currency)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">{t.assessmentTable.totalPainting}:</span>
              <span className="font-mono font-semibold" dir="ltr">{formatCurrency(claim.summary.totalPaint, claim.currency)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">{t.assessmentTable.consumablesCharges}:</span>
              <span className="font-mono font-semibold" dir="ltr">{formatCurrency(claim.summary.totalOtherCharges, claim.currency)}</span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-200 font-bold text-slate-900">
              <span>{t.assessmentTable.totalAssessedLossPreVat}:</span>
              <span className="font-mono" dir="ltr">{formatCurrency(claim.summary.grossAssessment, claim.currency)}</span>
            </div>
            <div className="flex justify-between text-amber-900 pt-1 border-t border-dashed border-amber-200">
              <span>{t.assessmentTable.vatFivePercent}:</span>
              <span className="font-mono font-semibold" dir="ltr">{formatCurrency(claim.summary.totalVat ?? claim.summary.totalGst, claim.currency)}</span>
            </div>
            <div className="flex justify-between text-slate-700">
              <span>{t.assessmentTable.indicativeRepairCostWithVat}:</span>
              <span className="font-mono font-semibold" dir="ltr">{formatCurrency(claim.summary.grossAssessment + (claim.summary.totalVat ?? claim.summary.totalGst), claim.currency)}</span>
            </div>
          </div>

          <div className="border-2 border-slate-900 p-4 rounded-lg bg-slate-900 text-white space-y-2 text-xs flex flex-col justify-between">
            <div>
              <h3 className="font-bold uppercase text-[11px] text-blue-300 border-b border-slate-800 pb-1 mb-2">
                {t.report.sectionF}
              </h3>
              <div className="space-y-1 text-slate-300">
                <div className="flex justify-between">
                  <span>{t.assessmentTable.totalAssessedLossPreVat}:</span>
                  <span className="font-mono font-semibold text-white" dir="ltr">{formatCurrency(claim.summary.grossAssessment, claim.currency)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.assessmentTable.policyExcessDeductible}:</span>
                  <span className="font-mono text-rose-300" dir="ltr">-{formatCurrency(claim.adjustments.policyDeductible, claim.currency)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.assessmentTable.salvageDeduction}:</span>
                  <span className="font-mono text-rose-300" dir="ltr">-{formatCurrency(claim.adjustments.salvageValue, claim.currency)}</span>
                </div>
                {claim.adjustments.otherAddition > 0 && (
                  <div className="flex justify-between">
                    <span>{t.assessmentTable.towingAllowance}:</span>
                    <span className="font-mono text-emerald-300" dir="ltr">+{formatCurrency(claim.adjustments.otherAddition, claim.currency)}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-700">
              <div className="text-[10px] uppercase font-bold text-blue-300 tracking-wider flex justify-between items-center">
                <span>{t.report.finalLossRecommendation}</span>
                <span className="text-[9px] bg-blue-500/20 text-blue-200 px-1 py-0.5 rounded">{t.assessmentTable.insurerLiability}</span>
              </div>
              <div className="text-2xl font-black font-mono text-white tracking-tight mt-0.5" dir="ltr">
                {formatCurrency(claim.summary.finalRecommendedLoss, claim.currency)}
              </div>
              <div className="text-[10px] text-slate-300 mt-1 flex justify-between items-center">
                <span>{t.report.indicativeSettlementVat}</span>
                <span className="font-mono font-semibold text-white" dir="ltr">
                  {formatCurrency(claim.summary.finalRecommendedLoss + (claim.summary.totalVat ?? claim.summary.totalGst), claim.currency)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Section G: Loss Adjuster Declaration & Signature Block */}
        <div className="border-t-2 border-slate-900 pt-6 mt-6">
          <div className="text-xs text-slate-700 leading-relaxed mb-6">
            <strong>{language === 'ar' ? 'التصديق والإقرار:' : 'CERTIFICATION:'}</strong> {t.report.certificationText}
          </div>

          <div className="grid grid-cols-2 gap-8 items-end pt-4">
            <div>
              <div className="w-40 h-16 border-2 border-dashed border-slate-300 rounded-lg p-2 flex flex-col items-center justify-center text-[10px] text-slate-400 font-mono text-center">
                <span className="font-bold text-slate-700">{surveyor.sealText}</span>
                <span>[{language === 'ar' ? 'الختم الرقمي للمعاينة' : 'DIGITAL ADJUSTER SEAL'}]</span>
              </div>
              <p className="text-[10px] text-slate-400 mt-1">{t.report.officialSeal}</p>
            </div>

            <div className="text-right rtl:text-left">
              <div className="font-mono font-bold text-slate-900 text-sm underline decoration-slate-400 decoration-1 underline-offset-4">
                {surveyor.name}
              </div>
              <p className="text-xs font-semibold text-slate-800">{surveyor.licenseCategory}</p>
              <p className="text-[11px] font-mono text-slate-500">{t.report.license} {surveyor.licenseNumber}</p>
              <p className="text-[10px] text-slate-400">{t.report.dateOfReport} {formatDate(new Date().toISOString())}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
