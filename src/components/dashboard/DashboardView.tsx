import React, { useState } from 'react';
import { 
  FileText, 
  Clock, 
  CheckCircle2, 
  Plus, 
  ArrowRight, 
  Car,
  AlertCircle,
  FileCheck,
  Building,
  Check
} from 'lucide-react';
import { Claim, AssessmentStatus } from '../../types';
import { formatCurrency, formatDate } from '../../utils/calculations';

interface DashboardViewProps {
  claims: Claim[];
  onSelectClaim: (claim: Claim) => void;
  onNewClaim: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  claims,
  onSelectClaim,
  onNewClaim,
  searchQuery,
  setSearchQuery,
}) => {
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  // Real Firestore KPI Calculations
  const totalAssessments = claims.length;
  
  const draftCount = claims.filter(
    (c) => c.status === 'draft'
  ).length;

  const underReviewCount = claims.filter(
    (c) => c.status === 'under_review' || c.status === 'in_assessment' || c.status === 'ai_review'
  ).length;

  const assessmentCompleteCount = claims.filter(
    (c) => c.status === 'assessment_complete' || c.status === 'approved' || c.status === 'completed'
  ).length;

  const reportsGeneratedCount = claims.filter(
    (c) => c.status === 'report_generated' || c.surveyorDeclarationSigned === true
  ).length;

  // Filter assessments
  const filteredClaims = claims.filter((claim) => {
    const matchesStatus =
      selectedStatus === 'all' ||
      (selectedStatus === 'draft' && claim.status === 'draft') ||
      (selectedStatus === 'under_review' && (claim.status === 'under_review' || claim.status === 'in_assessment' || claim.status === 'ai_review')) ||
      (selectedStatus === 'assessment_complete' && (claim.status === 'assessment_complete' || claim.status === 'approved' || claim.status === 'completed')) ||
      (selectedStatus === 'report_generated' && (claim.status === 'report_generated' || claim.surveyorDeclarationSigned)) ||
      claim.status === selectedStatus;

    const matchesSearch =
      !searchQuery ||
      (claim.claimNumber && claim.claimNumber.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (claim.policyNumber && claim.policyNumber.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (claim.insuredName && claim.insuredName.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (claim.insurer && claim.insurer.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (claim.vehicle?.registrationNumber && claim.vehicle.registrationNumber.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (claim.vehicle?.make && claim.vehicle.make.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (claim.vehicle?.model && claim.vehicle.model.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: AssessmentStatus) => {
    switch (status) {
      case 'report_generated':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <FileCheck className="w-3 h-3 mr-1 text-emerald-600" />
            Report Generated
          </span>
        );
      case 'assessment_complete':
      case 'completed':
      case 'approved':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
            <CheckCircle2 className="w-3 h-3 mr-1 text-blue-600" />
            Assessment Complete
          </span>
        );
      case 'under_review':
      case 'in_assessment':
      case 'ai_review':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            <Clock className="w-3 h-3 mr-1 text-amber-600" />
            Under Review
          </span>
        );
      case 'closed':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
            Closed
          </span>
        );
      case 'draft':
      default:
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
            Draft
          </span>
        );
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">VexClaim Assessment Workspace</h1>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-900 text-white">
              Enterprise
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Loss assessment intelligence for survey firms & independent surveyors • Real-time Cloud Firestore sync
          </p>
        </div>

        <button
          id="btn-dashboard-new-assessment"
          onClick={onNewClaim}
          className="flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold text-xs shadow-sm transition-all cursor-pointer flex-shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ New Assessment</span>
        </button>
      </div>

      {/* 5 Real Firestore KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {/* Total Assessments */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Total Assessments</span>
            <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700">
              <FileText className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-slate-900 font-mono">{totalAssessments}</span>
            <span className="text-[10px] text-slate-400 font-medium">All Records</span>
          </div>
        </div>

        {/* Draft */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Draft</span>
            <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
              <Clock className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-slate-900 font-mono">{draftCount}</span>
            <span className="text-[10px] text-slate-500 font-medium">In Prep</span>
          </div>
        </div>

        {/* Under Review */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Under Review</span>
            <div className="w-7 h-7 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600">
              <Clock className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-slate-900 font-mono">{underReviewCount}</span>
            <span className="text-[10px] text-amber-600 font-semibold">Reviewing</span>
          </div>
        </div>

        {/* Assessment Complete */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Assessment Complete</span>
            <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-slate-900 font-mono">{assessmentCompleteCount}</span>
            <span className="text-[10px] text-blue-600 font-semibold">Ready</span>
          </div>
        </div>

        {/* Reports Generated */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Reports Generated</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
              <FileCheck className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-slate-900 font-mono">{reportsGeneratedCount}</span>
            <span className="text-[10px] text-emerald-600 font-semibold">PDF Ready</span>
          </div>
        </div>
      </div>

      {/* Main Assessments Workspace Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        {/* Table Header Controls */}
        <div className="p-5 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Assessment Directory</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Select an assessment to input vehicle data, calculate itemized loss, and export official reports.
            </p>
          </div>

          <div className="flex items-center space-x-2 flex-wrap gap-y-2">
            {/* Status Pills Filter */}
            <div className="flex items-center bg-slate-100 p-1 rounded-lg text-xs font-medium text-slate-600">
              <button
                onClick={() => setSelectedStatus('all')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  selectedStatus === 'all' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'hover:text-slate-900'
                }`}
              >
                All ({totalAssessments})
              </button>
              <button
                onClick={() => setSelectedStatus('draft')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  selectedStatus === 'draft' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'hover:text-slate-900'
                }`}
              >
                Draft ({draftCount})
              </button>
              <button
                onClick={() => setSelectedStatus('under_review')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  selectedStatus === 'under_review' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'hover:text-slate-900'
                }`}
              >
                Review ({underReviewCount})
              </button>
              <button
                onClick={() => setSelectedStatus('assessment_complete')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  selectedStatus === 'assessment_complete' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'hover:text-slate-900'
                }`}
              >
                Complete ({assessmentCompleteCount})
              </button>
              <button
                onClick={() => setSelectedStatus('report_generated')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  selectedStatus === 'report_generated' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'hover:text-slate-900'
                }`}
              >
                Reports ({reportsGeneratedCount})
              </button>
            </div>
          </div>
        </div>

        {/* Assessments Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 text-[11px] uppercase tracking-wider text-slate-500 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Assessment Ref / Policy</th>
                <th className="py-3 px-4">Insured / Vehicle</th>
                <th className="py-3 px-4">Insurance Company</th>
                <th className="py-3 px-4">Date of Loss</th>
                <th className="py-3 px-4 text-right">Assessed Loss (AED)</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {claims.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-20 text-center">
                    <div className="max-w-md mx-auto space-y-4">
                      <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto shadow-xs border border-blue-100">
                        <FileText className="w-7 h-7" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-slate-900">No assessments yet. Create your first assessment to get started.</h3>
                        <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto leading-relaxed">
                          Your organization workspace is connected to Cloud Firestore. All data is privately isolated to your firm.
                        </p>
                      </div>
                      <button
                        id="btn-empty-new-assessment"
                        onClick={onNewClaim}
                        className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg font-semibold text-xs shadow-sm transition-all cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>+ New Assessment</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ) : filteredClaims.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    <div className="max-w-xs mx-auto space-y-3">
                      <AlertCircle className="w-8 h-8 text-slate-300 mx-auto" />
                      <p className="text-xs font-medium text-slate-600">No assessments match the filter criteria</p>
                      <button
                        onClick={() => {
                          setSelectedStatus('all');
                          setSearchQuery('');
                        }}
                        className="text-xs text-blue-600 hover:underline font-semibold cursor-pointer"
                      >
                        Reset filters
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredClaims.map((claim) => (
                  <tr
                    key={claim.id}
                    onClick={() => onSelectClaim(claim)}
                    className="hover:bg-blue-50/40 transition-colors cursor-pointer group"
                  >
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-900 font-mono text-xs group-hover:text-blue-600 transition-colors">
                        {claim.claimNumber}
                      </div>
                      <div className="text-[11px] text-slate-400 font-mono">{claim.policyNumber || 'No Policy #'}</div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-medium text-slate-900">{claim.insuredName || 'Unnamed Insured'}</div>
                      <div className="text-[11px] text-slate-500 flex items-center space-x-1 mt-0.5">
                        <Car className="w-3 h-3 text-slate-400" />
                        <span>
                          {claim.vehicle?.make || ''} {claim.vehicle?.model || ''} {claim.vehicle?.registrationNumber ? `(${claim.vehicle.registrationNumber})` : ''}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <span className="text-[11px] font-medium text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                        {claim.insurer || 'Unassigned'}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-xs text-slate-600 font-mono">
                      {formatDate(claim.dateOfLoss)}
                    </td>

                    <td className="py-3 px-4 text-right">
                      <div className="font-bold text-slate-900 font-mono text-xs">
                        {formatCurrency(claim.summary?.finalRecommendedLoss || claim.summary?.grossAssessment || 0, claim.currency || 'AED')}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        Claimed: {formatCurrency(claim.summary?.totalClaimedAmount || 0, claim.currency || 'AED')}
                      </div>
                    </td>

                    <td className="py-3 px-4 text-center">
                      {getStatusBadge(claim.status)}
                    </td>

                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectClaim(claim);
                        }}
                        className="inline-flex items-center space-x-1 text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                      >
                        <span>Open</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer Summary */}
        {claims.length > 0 && (
          <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
            <span>Showing {filteredClaims.length} of {totalAssessments} assessments</span>
            <div className="flex items-center space-x-4">
              <span>
                Total Assessed Value:{' '}
                <strong className="text-slate-900 font-mono">
                  {formatCurrency(
                    claims.reduce((acc, curr) => acc + (curr.summary?.finalRecommendedLoss || curr.summary?.grossAssessment || 0), 0)
                  )}
                </strong>
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
