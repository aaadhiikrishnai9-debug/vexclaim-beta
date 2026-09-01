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
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfSuccess, setPdfSuccess] = useState(false);
  const isReadyForReport = claim.assessmentItems.length > 0;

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

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto">
      {/* Review Header Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-semibold text-blue-600 uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Loss Adjuster Final Loss Evaluation & Audit</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mt-1">Claim {claim.claimNumber} Review</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Verify all technical vehicle parameters, physical damage observations, parts schedules, and statutory deductions.
          </p>
        </div>

        <div className="flex items-center space-x-2.5">
          <button
            id="btn-review-download-pdf"
            onClick={handleDownloadPdf}
            disabled={isGeneratingPdf}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs font-semibold shadow-xs transition cursor-pointer ${
              pdfSuccess
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                : 'bg-slate-900 hover:bg-slate-800 text-white'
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
                <span>Download PDF Report</span>
              </>
            )}
          </button>

          <button
            id="btn-review-open-report"
            onClick={onOpenReport}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg text-xs font-semibold shadow-xs transition cursor-pointer"
          >
            <Eye className="w-4 h-4" />
            <span>View Full Report</span>
          </button>
        </div>
      </div>

      {/* Hero Recommended Loss Summary */}
      <div className="bg-gradient-to-r from-slate-900 via-[#0B1120] to-blue-950 text-white rounded-xl p-6 shadow-md border border-slate-800">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-300">
                Assessed Net Liability (Pre-VAT)
              </span>
              <span className="text-[10px] bg-blue-500/30 text-blue-200 px-1.5 py-0.5 rounded border border-blue-400/30 font-semibold">
                Statutory
              </span>
            </div>
            <div className="text-3xl font-extrabold font-mono text-white tracking-tight">
              {formatCurrency(claim.summary.finalRecommendedLoss, claim.currency)}
            </div>
            <p className="text-[11px] text-slate-400">
              UAE / GCC insurance standard pre-VAT loss evaluation
            </p>
          </div>

          <div className="space-y-2 border-y md:border-y-0 md:border-x border-slate-800 py-3 md:py-0 md:px-6 text-xs text-slate-300">
            <div className="flex justify-between">
              <span className="text-slate-400">Total Assessed Loss (Pre-VAT):</span>
              <span className="font-mono font-bold text-white">{formatCurrency(claim.summary.grossAssessment, claim.currency)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Less Total Depreciation:</span>
              <span className="font-mono text-rose-400 font-semibold">-{formatCurrency(claim.summary.totalDepreciation, claim.currency)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Labour & Paint Allowed:</span>
              <span className="font-mono font-semibold">
                {formatCurrency(claim.summary.totalLabour + claim.summary.totalPaint, claim.currency)}
              </span>
            </div>
          </div>

          <div className="space-y-2 text-xs text-slate-300">
            <div className="flex justify-between">
              <span className="text-slate-400">Policy Deductible:</span>
              <span className="font-mono text-rose-400 font-semibold">
                -{formatCurrency(claim.adjustments.policyDeductible, claim.currency)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">VAT (5% Reference):</span>
              <span className="font-mono text-amber-300 font-semibold">
                {formatCurrency(claim.summary.totalVat ?? claim.summary.totalGst, claim.currency)}
              </span>
            </div>
            <div className="flex justify-between border-t border-slate-800 pt-1">
              <span className="text-slate-400">Indicative Repair (Incl. VAT):</span>
              <span className="font-mono text-white font-bold">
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
              1. Policy & Claim Particulars
            </h4>
            <button
              onClick={() => onNavigateTab('claim_info')}
              className="text-xs text-blue-600 hover:underline font-semibold flex items-center space-x-1 cursor-pointer"
            >
              <Edit3 className="w-3 h-3" />
              <span>Edit</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-slate-400 text-[11px]">Claim Number</span>
              <p className="font-mono font-bold text-slate-900">{claim.claimNumber}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[11px]">Policy Number</span>
              <p className="font-mono text-slate-800">{claim.policyNumber}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[11px]">Insurer Name</span>
              <p className="font-medium text-slate-900">{claim.insurer}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[11px]">Insured Name</span>
              <p className="font-medium text-slate-900">{claim.insuredName}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[11px]">Date & Time of Loss</span>
              <p className="text-slate-800">{formatDate(claim.dateOfLoss)} ({claim.timeOfLoss || 'N/A'})</p>
            </div>
            <div>
              <span className="text-slate-400 text-[11px]">Location of Accident</span>
              <p className="text-slate-800 truncate" title={claim.locationOfLoss}>{claim.locationOfLoss || 'N/A'}</p>
            </div>
          </div>
        </div>

        {/* 2. Vehicle Details */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
              2. Vehicle Technical Data
            </h4>
            <button
              onClick={() => onNavigateTab('vehicle_loss')}
              className="text-xs text-blue-600 hover:underline font-semibold flex items-center space-x-1 cursor-pointer"
            >
              <Edit3 className="w-3 h-3" />
              <span>Edit</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-slate-400 text-[11px]">Registration No.</span>
              <p className="font-mono font-bold text-slate-900">{claim.vehicle.registrationNumber}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[11px]">Make & Model</span>
              <p className="font-medium text-slate-800">{claim.vehicle.make} {claim.vehicle.model}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[11px]">Chassis / VIN</span>
              <p className="font-mono text-slate-800">{claim.vehicle.vin || 'Pending'}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[11px]">Mfg. Year / Age</span>
              <p className="text-slate-800">{claim.vehicle.year} ({new Date().getFullYear() - claim.vehicle.year} yrs)</p>
            </div>
            <div>
              <span className="text-slate-400 text-[11px]">Sum Insured / Valuation</span>
              <p className="font-mono font-semibold text-slate-900">{formatCurrency(claim.vehicle.vehicleValue, claim.currency)}</p>
            </div>
            <div>
              <span className="text-slate-400 text-[11px]">Odometer Reading</span>
              <p className="font-mono text-slate-800">{claim.vehicle.odometerReading ? `${claim.vehicle.odometerReading.toLocaleString()} km` : 'N/A'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Physical Observations & Reasoning */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-100 pb-2.5">
          3. Loss Adjuster Physical Inspection Findings & Technical Reasoning
        </h4>

        <div className="space-y-3 text-xs">
          <div>
            <span className="font-semibold text-slate-700">Cause of Loss & Incident Circumstances:</span>
            <p className="text-slate-600 mt-1 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
              {claim.incidentDescription || claim.causeOfLoss || 'No description provided.'}
            </p>
          </div>

          <div>
            <span className="font-semibold text-slate-700">Loss Adjuster Physical Inspection Observations:</span>
            <p className="text-slate-600 mt-1 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
              {claim.loss.inspectionObservations || 'No observations recorded.'}
            </p>
          </div>

          {claim.aiAssessmentReasoning && (
            <div>
              <span className="font-semibold text-purple-900 flex items-center space-x-1">
                <span>Assessment Justification & Salvage Rationale:</span>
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
          <span>4. Loss Adjuster Statutory Declaration & Certification</span>
          <span className="text-slate-400 font-normal normal-case text-xs">UAE Insurance Authority / CBUAE Standards</span>
        </h4>

        <div className="p-4 rounded-lg bg-amber-50/60 border border-amber-200 text-xs text-slate-700 leading-relaxed space-y-2">
          <p>
            <strong>DECLARATION:</strong> I hereby certify that the physical inspection of the vehicle was carried out by me personally at the place and date mentioned in the assessment report. The damages assessed have been cross-verified with genuine OEM part catalogues and GCC unified motor policy depreciation schedules. I have no direct or indirect interest in the subject matter of this claim.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
          <label className="flex items-center space-x-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={claim.surveyorDeclarationSigned}
              onChange={(e) => onToggleDeclaration(e.target.checked)}
              className="w-5 h-5 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
            />
            <span className="text-xs font-semibold text-slate-900">
              I, {surveyor.name} ({surveyor.licenseNumber}), digitally sign and certify this Loss Assessment Report.
            </span>
          </label>

          {/* Status Changer */}
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-slate-600">Claim Status:</span>
            <select
              value={claim.status}
              onChange={(e) => onUpdateStatus(e.target.value as ClaimStatus)}
              className="bg-slate-50 border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-bold text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="draft">Draft</option>
              <option value="in_assessment">In Assessment</option>
              <option value="ai_review">AI Review</option>
              <option value="under_review">Under Adjuster Review</option>
              <option value="approved">Approved</option>
              <option value="completed">Completed Report</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
