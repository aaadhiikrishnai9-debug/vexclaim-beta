import React, { useState } from 'react';
import { 
  FileText, 
  Search, 
  Plus, 
  Filter, 
  Car, 
  ArrowRight, 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  Trash2, 
  Copy,
  ChevronDown,
  Building,
  Calendar,
  Download,
  Check
} from 'lucide-react';
import { Claim, ClaimStatus, SurveyorProfile } from '../../types';
import { formatCurrency, formatDate } from '../../utils/calculations';
import { generateClaimPdf } from '../../utils/pdfGenerator';

interface ClaimsListProps {
  claims: Claim[];
  onSelectClaim: (claim: Claim) => void;
  onNewClaim: () => void;
  onDeleteClaim: (claimId: string) => void;
  onDuplicateClaim: (claim: Claim) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  surveyor?: SurveyorProfile;
}

export const ClaimsList: React.FC<ClaimsListProps> = ({
  claims,
  onSelectClaim,
  onNewClaim,
  onDeleteClaim,
  onDuplicateClaim,
  searchQuery,
  setSearchQuery,
  surveyor,
}) => {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'amount' | 'claimNumber'>('date');

  // Filter & Sort
  const filteredClaims = claims
    .filter((claim) => {
      const matchesStatus =
        statusFilter === 'all' || claim.status === statusFilter;

      const matchesSearch =
        !searchQuery ||
        claim.claimNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        claim.policyNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        claim.insuredName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        claim.insurer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        claim.vehicle.registrationNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        claim.vehicle.make.toLowerCase().includes(searchQuery.toLowerCase()) ||
        claim.vehicle.model.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesStatus && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'amount') {
        return (b.summary?.finalRecommendedLoss || 0) - (a.summary?.finalRecommendedLoss || 0);
      }
      if (sortBy === 'claimNumber') {
        return b.claimNumber.localeCompare(a.claimNumber);
      }
      // default: dateOfLoss desc
      return new Date(b.dateOfLoss).getTime() - new Date(a.dateOfLoss).getTime();
    });

  const getStatusBadge = (status: ClaimStatus) => {
    switch (status) {
      case 'completed':
      case 'approved':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-600" />
            Report Ready
          </span>
        );
      case 'ai_review':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
            <Sparkles className="w-3 h-3 mr-1 text-purple-600" />
            AI Review
          </span>
        );
      case 'under_review':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            <Clock className="w-3 h-3 mr-1 text-amber-600" />
            Surveyor Review
          </span>
        );
      case 'in_assessment':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
            <Clock className="w-3 h-3 mr-1 text-blue-600" />
            In Assessment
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
    <div className="p-8 max-w-7xl mx-auto space-y-6 animate-fade-in">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Claims Directory</h1>
          <p className="text-sm text-slate-500 mt-1">
            Browse, manage, and perform motor vehicle loss assessments ({filteredClaims.length} active files)
          </p>
        </div>

        <button
          id="btn-claims-new-claim"
          onClick={onNewClaim}
          className="flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold text-sm shadow-sm transition cursor-pointer flex-shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ Create New Claim</span>
        </button>
      </div>

      {/* Filter and Control Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by claim number, vehicle reg, policy, insurer, insured..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
          />
        </div>

        {/* Filters and Sort */}
        <div className="flex items-center space-x-3 flex-wrap gap-y-2">
          <div className="flex items-center space-x-1.5 text-xs">
            <span className="text-slate-500 font-medium">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="all">All Statuses</option>
              <option value="draft">Draft</option>
              <option value="in_assessment">In Assessment</option>
              <option value="ai_review">AI Review</option>
              <option value="under_review">Under Review</option>
              <option value="approved">Approved</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className="flex items-center space-x-1.5 text-xs">
            <span className="text-slate-500 font-medium">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="date">Date of Loss (Newest)</option>
              <option value="amount">Assessed Loss (Highest)</option>
              <option value="claimNumber">Claim Number</option>
            </select>
          </div>
        </div>
      </div>

      {/* Claims List Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4">Claim & Policy Details</th>
                <th className="py-3.5 px-4">Insured & Vehicle</th>
                <th className="py-3.5 px-4">Insurance Company</th>
                <th className="py-3.5 px-4">Date of Loss</th>
                <th className="py-3.5 px-4 text-right">Assessed Loss (AED)</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {claims.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-20 text-center">
                    <div className="max-w-md mx-auto space-y-4">
                      <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto shadow-xs border border-blue-100">
                        <FileText className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">No claims yet</h3>
                        <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">
                          Create your first claim to begin your loss assessment workflow.
                        </p>
                      </div>
                      <div>
                        <button
                          onClick={onNewClaim}
                          className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold text-sm shadow-sm transition-all cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                          <span>+ New Claim</span>
                        </button>
                      </div>
                    </div>
                  </td>
                </tr>
              ) : filteredClaims.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    <FileText className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="text-sm font-medium text-slate-600">No claims match the search filter</p>
                    <button
                      onClick={() => {
                        setStatusFilter('all');
                        setSearchQuery('');
                      }}
                      className="mt-2 text-xs text-blue-600 hover:underline font-semibold cursor-pointer"
                    >
                      Reset filters
                    </button>
                  </td>
                </tr>
              ) : (
                filteredClaims.map((claim) => (
                  <tr
                    key={claim.id}
                    onClick={() => onSelectClaim(claim)}
                    className="hover:bg-blue-50/40 transition-colors cursor-pointer group"
                  >
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900 font-mono text-xs group-hover:text-blue-600 transition-colors">
                        {claim.claimNumber}
                      </div>
                      <div className="text-[11px] text-slate-400 font-mono">{claim.policyNumber}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-900">{claim.insuredName}</div>
                      <div className="text-xs text-slate-500 flex items-center space-x-1 mt-0.5">
                        <Car className="w-3.5 h-3.5 text-slate-400" />
                        <span>
                          {claim.vehicle.registrationNumber} &bull; {claim.vehicle.make} {claim.vehicle.model}
                        </span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="text-xs font-medium text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                        {claim.insurer}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-xs text-slate-600 font-mono">
                      {formatDate(claim.dateOfLoss)}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="font-bold text-slate-900 font-mono text-sm">
                        {formatCurrency(claim.summary?.finalRecommendedLoss || 0)}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {claim.assessmentItems?.length || 0} Parts Assessed
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      {getStatusBadge(claim.status)}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            const prof = surveyor || {
                              id: 'default',
                              name: 'Eng. Tariq Al-Mansoor',
                              email: 'tariq.almansoor@gulfadjusters.ae',
                              licenseNumber: 'UAE-CBL-84920',
                              licenseCategory: 'Senior Chartered Loss Adjuster (Motor & Marine)',
                              firmName: 'Gulf Marine & Motor Loss Adjusters LLC',
                              address: 'Level 18, Al Saada Commercial Tower, Business Bay, Dubai, UAE',
                              phone: '+971 4 398 4210',
                              sealText: 'LICENSED MOTOR LOSS ADJUSTER • DUBAI & NORTHERN EMIRATES',
                              currency: 'AED',
                            };
                            generateClaimPdf(claim, prof);
                          }}
                          title="Download Official PDF Report"
                          className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-md transition cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDuplicateClaim(claim);
                          }}
                          title="Duplicate Claim"
                          className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-md transition cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (confirm(`Are you sure you want to delete claim ${claim.claimNumber}?`)) {
                              onDeleteClaim(claim.id);
                            }
                          }}
                          title="Delete Claim"
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectClaim(claim);
                          }}
                          className="inline-flex items-center space-x-1 text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition cursor-pointer"
                        >
                          <span>Open</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
