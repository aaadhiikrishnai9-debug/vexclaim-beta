import React, { useState } from 'react';
import { 
  CheckCircle, 
  FileCheck2, 
  Car, 
  Calendar, 
  MapPin, 
  ShieldCheck, 
  AlertCircle, 
  Eye, 
  Printer, 
  Edit3, 
  ShieldAlert, 
  Clock,
  ArrowRight,
  Download,
  Loader2,
  CheckCircle2
} from 'lucide-react';
import { Claim, ClaimStatus, SurveyorProfile } from '../../types';
import { formatCurrency, formatDate } from '../../utils/calculations';
import { generateClaimPdf } from '../../utils/pdfGenerator';
import { useLanguage } from '../../i18n/LanguageContext';

interface ReviewTabProps {
  claim: Claim;
  onUpdateStatus: (status: ClaimStatus) => void;
  onToggleDeclaration: (signed: boolean) => void;
  onNavigateTab: (tab: string) => void;
  onOpenReport: () => void;
  surveyor: SurveyorProfile;
}

export const ReviewTab: React.FC<ReviewTabProps> = ({
  claim,
  onUpdateStatus,
  onToggleDeclaration,
  onNavigateTab,
  onOpenReport,
  surveyor,
}) => {
  const { t, language, isRTL } = useLanguage();
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfSuccess, setPdfSuccess] = useState(false);
  const isReadyForReport = claim.assessmentItems.length > 0;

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

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto">
      {/* Review Header Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 rtl:space-x-reverse text-xs font-semibold text-blue-600 uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>{t.reviewSignoff.headerTitle}</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mt-1">
            {language === 'ar' ? `مراجعة المطالبة ${claim.claimNumber}` : `Claim ${claim.claimNumber} Review`}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {t.reviewSignoff.headerSubtitle}
          </p>
        </div>

        <div className="flex items-center space-x-2.5 rtl:space-x-reverse">
          <button
            id="btn-review-download-pdf"
            onClick={handleDownloadPdf}
            disabled={isGeneratingPdf}
            className={`flex items-center space-x-2 rtl:space-x-reverse px-4 py-2.5 rounded-lg text-xs font-semibold shadow-xs transition cursor-pointer ${
              pdfSuccess
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                : 'bg-slate-900 hover:bg-slate-800 text-white'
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
                <span>{t.reviewSignoff.downloadPdfReport}</span>
              </>
            )}
          </button>

          <button
            id="btn-review-open-report"
            onClick={onOpenReport}
            className="flex items-center space-x-2 rtl:space-x-reverse bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg text-xs font-semibold shadow-xs transition cursor-pointer"
          >
            <Eye className="w-4 h-4" />
            <span>{t.reviewSignoff.viewPrintableReport}</span>
          </button>
        </div>
      </div>

      {/* Hero Recommended Loss Summary */}
      <div className="bg-gradient-to-r from-slate-900 via-[#0B1120] to-blue-950 text-white rounded-xl p-6 shadow-md border border-slate-800">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-300">
                {t.assessmentTable.finalRecommendedLossPreVat}
              </span>
              <span className="text-[10px] bg-blue-500/30 text-blue-200 px-1.5 py-0.5 rounded border border-blue-400/30 font-semibold">
                {t.assessmentTable.insurerLiability}
              </span>
            </div>
            <div className="text-3xl font-extrabold font-mono text-white tracking-tight" dir="ltr">
              {formatCurrency(claim.summary.finalRecommendedLoss, claim.currency)}
            </div>
            <p className="text-[11px] text-slate-400">
              {language === 'ar' ? 'تقييم خسائر معتمد وفقاً لمعايير وثيقة المركبات الموحدة' : 'UAE / GCC insurance standard pre-VAT loss evaluation'}
            </p>
          </div>

          <div className="space-y-2 border-y md:border-y-0 md:border-x border-slate-800 py-3 md:py-0 md:px-6 text-xs text-slate-300">
            <div className="flex justify-between">
              <span className="text-slate-400">{t.assessmentTable.totalAssessedLossPreVat}:</span>
              <span className="font-mono font-bold text-white" dir="ltr">{formatCurrency(claim.summary.grossAssessment, claim.currency)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">{language === 'ar' ? 'إجمالي الاستهلاك:' : 'Less Total Depreciation:'}</span>
              <span className="font-mono text-rose-400 font-semibold" dir="ltr">-{formatCurrency(claim.summary.totalDepreciation, claim.currency)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">{language === 'ar' ? 'أجور اليد والدهان المعتمدة:' : 'Labour & Paint Allowed:'}</span>
              <span className="font-mono font-semibold" dir="ltr">
                {formatCurrency(claim.summary.totalLabour + claim.summary.totalPaint, claim.currency)}
              </span>
            </div>
          </div>

          <div className="space-y-2 text-xs text-slate-300">
            <div className="flex justify-between">
              <span className="text-slate-400">{t.assessmentTable.policyExcessDeductible}:</span>
              <span className="font-mono text-rose-400 font-semibold" dir="ltr">
                -{formatCurrency(claim.adjustments.policyDeductible, claim.currency)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">{t.assessmentTable.vatFivePercent}:</span>
              <span className="font-mono text-amber-300 font-semibold" dir="ltr">
                {formatCurrency(claim.summary.totalVat ?? claim.summary.totalGst, claim.currency)}
              </span>
            </div>
            <div className="flex justify-between border-t border-slate-800 pt-1">
              <span className="text-slate-400">{t.assessmentTable.indicativeRepairCostWithVat}:</span>
              <span className="font-mono text-white font-bold" dir="ltr">
                {formatCurrency(claim.summary.grossAssessment + (claim.summary.totalVat ?? claim.summary.totalGst), claim.currency)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: 4 Core Review Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Policy & Claim Details */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
              {t.report.sectionA}
            </h4>
            <button
              onClick={() => onNavigateTab('claim_info')}
              className="text-xs text-blue-600 hover:underline font-semibold flex items-center space-x-1 rtl:space-x-reverse cursor-pointer"
            >
              <Edit3 className="w-3 h-3" />
              <span>{t.common.edit}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-slate-400 text-[11px]">{t.claimInfo.claimNumber}</span>
              <p className="font-mono font-bold text-slate-900" dir="ltr">{claim.claimNumber}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[11px]">{t.claimInfo.policyNumber}</span>
              <p className="font-mono text-slate-800" dir="ltr">{claim.policyNumber}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[11px]">{t.claimInfo.insurer}</span>
              <p className="font-medium text-slate-900">{claim.insurer}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[11px]">{t.claimInfo.insuredName}</span>
              <p className="font-medium text-slate-900">{claim.insuredName}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[11px]">{t.claimInfo.dateOfLoss}</span>
              <p className="text-slate-800">{formatDate(claim.dateOfLoss)} ({claim.timeOfLoss || 'N/A'})</p>
            </div>
            <div>
              <span className="text-slate-400 text-[11px]">{t.claimInfo.accidentLocation}</span>
              <p className="text-slate-800 truncate" title={claim.locationOfLoss}>{claim.locationOfLoss || 'N/A'}</p>
            </div>
          </div>
        </div>

        {/* 2. Vehicle Details */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
              {t.report.sectionB}
            </h4>
            <button
              onClick={() => onNavigateTab('vehicle_loss')}
              className="text-xs text-blue-600 hover:underline font-semibold flex items-center space-x-1 rtl:space-x-reverse cursor-pointer"
            >
              <Edit3 className="w-3 h-3" />
              <span>{t.common.edit}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-slate-400 text-[11px]">{t.vehicleLoss.registrationNumber}</span>
              <p className="font-mono font-bold text-slate-900" dir="ltr">{claim.vehicle.registrationNumber}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[11px]">{t.vehicleLoss.make} & {t.vehicleLoss.model}</span>
              <p className="font-medium text-slate-800">{claim.vehicle.make} {claim.vehicle.model}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[11px]">{t.vehicleLoss.vinChassis}</span>
              <p className="font-mono text-slate-800" dir="ltr">{claim.vehicle.vin || 'Pending'}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[11px]">{t.vehicleLoss.manufacturingYear}</span>
              <p className="text-slate-800">{claim.vehicle.year} ({new Date().getFullYear() - claim.vehicle.year} {language === 'ar' ? 'سنوات' : 'yrs'})</p>
            </div>
            <div>
              <span className="text-slate-400 text-[11px]">{t.vehicleLoss.sumInsured}</span>
              <p className="font-mono font-semibold text-slate-900" dir="ltr">{formatCurrency(claim.vehicle.vehicleValue, claim.currency)}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[11px]">{t.vehicleLoss.odometerReading}</span>
              <p className="font-mono text-slate-800" dir="ltr">{claim.vehicle.odometerReading ? `${claim.vehicle.odometerReading.toLocaleString()} km` : 'N/A'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Physical Observations & Reasoning */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-100 pb-2.5">
          {t.report.sectionC}
        </h4>

        <div className="space-y-3 text-xs">
          <div>
            <span className="font-semibold text-slate-700">
              {language === 'ar' ? 'سرد الحادث والظروف:' : 'Cause of Loss & Incident Circumstances:'}
            </span>
            <p className="text-slate-600 mt-1 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
              {claim.incidentDescription || claim.causeOfLoss || (language === 'ar' ? 'لا يوجد وصف مسجل' : 'No description provided.')}
            </p>
          </div>

          <div>
            <span className="font-semibold text-slate-700">
              {language === 'ar' ? 'نتائج المعاينة المادية للمركبة:' : 'Loss Adjuster Physical Inspection Observations:'}
            </span>
            <p className="text-slate-600 mt-1 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
              {claim.loss.inspectionObservations || (language === 'ar' ? 'لا توجد ملاحظات مسجلة' : 'No observations recorded.')}
            </p>
          </div>

          {claim.aiAssessmentReasoning && (
            <div>
              <span className="font-semibold text-purple-900 flex items-center space-x-1 rtl:space-x-reverse">
                <span>{language === 'ar' ? 'تبرير التقييم الذكي وحيثيات الخردة:' : 'Assessment Justification & Salvage Rationale:'}</span>
              </span>
              <p className="text-slate-600 mt-1 leading-relaxed bg-purple-50/50 p-3 rounded-lg border border-purple-100">
                {claim.aiAssessmentReasoning}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Section 4: Loss Adjuster Statutory Declaration & Sign-off */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-100 pb-2.5 flex items-center justify-between">
          <span>{t.reviewSignoff.declarationTitle}</span>
          <span className="text-slate-400 font-normal normal-case text-xs">UAE Insurance Authority / CBUAE Standards</span>
        </h4>

        <div className="p-4 rounded-lg bg-amber-50/60 border border-amber-200 text-xs text-slate-700 leading-relaxed space-y-2">
          <p>
            <strong>{language === 'ar' ? 'الإقرار والتصديق:' : 'DECLARATION:'}</strong> {t.reviewSignoff.declarationText}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
          <label className="flex items-center space-x-3 rtl:space-x-reverse cursor-pointer select-none">
            <input
              type="checkbox"
              checked={claim.surveyorDeclarationSigned}
              onChange={(e) => onToggleDeclaration(e.target.checked)}
              className="w-5 h-5 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
            />
            <span className="text-xs font-semibold text-slate-900">
              {language === 'ar'
                ? `أنا، ${surveyor.name} (رقم الترخيص: ${surveyor.licenseNumber})، أوقع رقمياً وأعتمد هذا التقرير الفني لتقييم أضرار المركبة.`
                : `I, ${surveyor.name} (${surveyor.licenseNumber}), digitally sign and certify this Loss Assessment Report.`}
            </span>
          </label>

          {/* Status Changer */}
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <span className="text-xs font-semibold text-slate-600">{t.claimsList.status}:</span>
            <select
              value={claim.status}
              onChange={(e) => onUpdateStatus(e.target.value as ClaimStatus)}
              className="bg-slate-50 border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-bold text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="draft">{t.claimsList.statusDraft}</option>
              <option value="in_assessment">{t.claimsList.statusInAssessment}</option>
              <option value="ai_review">{t.claimsList.statusAiReview}</option>
              <option value="under_review">{t.claimsList.statusUnderReview}</option>
              <option value="approved">{t.claimsList.statusApproved}</option>
              <option value="completed">{t.claimsList.statusCompleted}</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

