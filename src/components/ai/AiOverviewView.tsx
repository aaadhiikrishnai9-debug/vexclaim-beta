import React from 'react';
import { Sparkles, AlertTriangle, ShieldAlert, ArrowRight, CheckCircle2, Car, Clock } from 'lucide-react';
import { Claim } from '../../types';
import { formatCurrency } from '../../utils/calculations';

interface AiOverviewViewProps {
  claims: Claim[];
  onSelectClaim: (claim: Claim) => void;
}

export const AiOverviewView: React.FC<AiOverviewViewProps> = ({
  claims,
  onSelectClaim,
}) => {
  // Aggregate insights
  const allInsights = claims.flatMap((claim) =>
    (claim.aiInsights || []).map((ins) => ({
      ...ins,
      claimId: claim.id,
      claimNumber: claim.claimNumber,
      regNumber: claim.vehicle.registrationNumber,
      insurer: claim.insurer,
      claimRef: claim,
    }))
  );

  const pendingInsights = allInsights.filter((i) => i.status === 'pending');
  const inconsistencyCount = allInsights.filter((i) => i.type === 'inconsistency').length;
  const missingInfoCount = allInsights.filter((i) => i.type === 'missing_info').length;
  const reviewRequiredCount = allInsights.filter((i) => i.type === 'review_required').length;
  const suggestionsCount = allInsights.filter((i) => i.type === 'suggested_observation').length;

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 animate-fade-in">
      {/* Hero */}
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-slate-950 text-white p-6 rounded-xl border border-purple-900/60 shadow-md">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-purple-600/30 border border-purple-400/40 flex items-center justify-center text-purple-300">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">VexClaim AI Copilot Command Hub</h1>
            <p className="text-xs text-purple-200/80 mt-0.5">
              Portfolio-wide motor insurance loss assessment audits, tariff discrepancies, and statutory rule compliance checks.
            </p>
          </div>
        </div>
      </div>

      {/* Aggregate KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold uppercase text-slate-500">
            <span>Pending AI Flags</span>
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
          </div>
          <p className="text-2xl font-bold font-mono text-slate-900 mt-2">{pendingInsights.length}</p>
          <span className="text-[11px] text-purple-600 font-medium">Awaiting adjuster review</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold uppercase text-slate-500">
            <span>Tariff Inconsistencies</span>
            <ShieldAlert className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-bold font-mono text-amber-600 mt-2">{inconsistencyCount}</p>
          <span className="text-[11px] text-slate-500">Depreciation & price anomalies</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold uppercase text-slate-500">
            <span>Missing Tech Info</span>
            <AlertTriangle className="w-4 h-4 text-rose-500" />
          </div>
          <p className="text-2xl font-bold font-mono text-rose-600 mt-2">{missingInfoCount}</p>
          <span className="text-[11px] text-slate-500">VIN, photos, inspection data</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold uppercase text-slate-500">
            <span>Assessment Observations</span>
            <Sparkles className="w-4 h-4 text-blue-500" />
          </div>
          <p className="text-2xl font-bold font-mono text-blue-600 mt-2">{suggestionsCount}</p>
          <span className="text-[11px] text-slate-500">Auto-drafted technical paragraphs</span>
        </div>
      </div>

      {/* Actionable Claims with AI Insights */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Claims Requiring Copilot Review</h3>
            <p className="text-xs text-slate-500">Review and apply adjuster decisions on AI-identified issues.</p>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            {claims.filter((c) => (c.aiInsights || []).length > 0).length} Claims with Flags
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {claims.filter((c) => (c.aiInsights || []).length > 0).length === 0 ? (
            <div className="p-12 text-center text-slate-400">
              <Sparkles className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <h4 className="text-sm font-semibold text-slate-700">No active AI review flags</h4>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                When you create claims and run the AI Copilot audit on parts, depreciation, or loss narratives, insights and statutory alerts will appear here.
              </p>
            </div>
          ) : (
            claims
              .filter((c) => (c.aiInsights || []).length > 0)
              .map((claim) => {
                const pendingInClaim = (claim.aiInsights || []).filter((i) => i.status === 'pending');
                return (
                  <div
                    key={claim.id}
                    onClick={() => onSelectClaim(claim)}
                    className="p-4 hover:bg-purple-50/30 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono font-bold text-slate-900 text-sm">{claim.claimNumber}</span>
                        <span className="text-slate-300">&bull;</span>
                        <span className="text-xs font-semibold text-slate-700">{claim.vehicle.registrationNumber || 'Vehicle'}</span>
                        <span className="text-slate-300">&bull;</span>
                        <span className="text-xs text-slate-500">{claim.insurer || 'Insurer'}</span>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {claim.aiInsights?.map((ins) => (
                          <span
                            key={ins.id}
                            className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${
                              ins.status === 'accepted'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : ins.type === 'inconsistency'
                                ? 'bg-amber-50 text-amber-800 border-amber-200'
                                : 'bg-purple-50 text-purple-700 border-purple-200'
                            }`}
                          >
                            {ins.title}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 flex-shrink-0">
                      <div className="text-right">
                        <span className="text-xs font-bold text-purple-700 block">
                          {pendingInClaim.length} Pending
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          {formatCurrency(claim.summary?.finalRecommendedLoss || 0)}
                        </span>
                      </div>

                      <button className="flex items-center space-x-1 px-3 py-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-semibold transition cursor-pointer">
                        <span>Open Workspace</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })
          )}
        </div>
      </div>
    </div>
  );
};
