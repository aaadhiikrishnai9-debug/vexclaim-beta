import React from 'react';
import { Sparkles, AlertTriangle, ShieldAlert, ArrowRight, CheckCircle2, Car, Clock } from 'lucide-react';
import { Claim } from '../../types';
import { formatCurrency } from '../../utils/calculations';
import { useLanguage } from '../../i18n/LanguageContext';

interface AiOverviewViewProps {
  claims: Claim[];
  onSelectClaim: (claim: Claim) => void;
}

export const AiOverviewView: React.FC<AiOverviewViewProps> = ({
  claims,
  onSelectClaim,
}) => {
  const { t, language, isRTL } = useLanguage();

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
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <div className="w-10 h-10 rounded-xl bg-purple-600/30 border border-purple-400/40 flex items-center justify-center text-purple-300">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">
              {language === 'ar' ? 'مركز قيادة المساعد الذكي VexClaims' : 'VexClaim AI Copilot Command Hub'}
            </h1>
            <p className="text-xs text-purple-200/80 mt-0.5">
              {language === 'ar'
                ? 'تدقيق مطالبات تأمين المركبات على مستوى المحفظة، واكتشاف فروقات الأسعار ونسب الإهلاك القانونية.'
                : 'Portfolio-wide motor insurance loss assessment audits, tariff discrepancies, and statutory rule compliance checks.'}
            </p>
          </div>
        </div>
      </div>

      {/* Aggregate KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold uppercase text-slate-500">
            <span>{language === 'ar' ? 'تنبيهات الذكاء الاصطناعي المعلقة' : 'Pending AI Flags'}</span>
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
          </div>
          <p className="text-2xl font-bold font-mono text-slate-900 mt-2" dir="ltr">{pendingInsights.length}</p>
          <span className="text-[11px] text-purple-600 font-medium">
            {language === 'ar' ? 'بانتظار مراجعة المعاين' : 'Awaiting adjuster review'}
          </span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold uppercase text-slate-500">
            <span>{language === 'ar' ? 'فروقات الأسعار والتعرفة' : 'Tariff Inconsistencies'}</span>
            <ShieldAlert className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-bold font-mono text-amber-600 mt-2" dir="ltr">{inconsistencyCount}</p>
          <span className="text-[11px] text-slate-500">
            {language === 'ar' ? 'فروقات الإهلاك والأسعار' : 'Depreciation & price anomalies'}
          </span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold uppercase text-slate-500">
            <span>{language === 'ar' ? 'بيانات فنية ناقصة' : 'Missing Tech Info'}</span>
            <AlertTriangle className="w-4 h-4 text-rose-500" />
          </div>
          <p className="text-2xl font-bold font-mono text-rose-600 mt-2" dir="ltr">{missingInfoCount}</p>
          <span className="text-[11px] text-slate-500">
            {language === 'ar' ? 'رقم الشاصي، صور، بيانات المعاينة' : 'VIN, photos, inspection data'}
          </span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold uppercase text-slate-500">
            <span>{language === 'ar' ? 'ملاحظات التقييم المقترحة' : 'Assessment Observations'}</span>
            <Sparkles className="w-4 h-4 text-blue-500" />
          </div>
          <p className="text-2xl font-bold font-mono text-blue-600 mt-2" dir="ltr">{suggestionsCount}</p>
          <span className="text-[11px] text-slate-500">
            {language === 'ar' ? 'فقرات فنية مصاغة تلقائياً' : 'Auto-drafted technical paragraphs'}
          </span>
        </div>
      </div>

      {/* Actionable Claims with AI Insights */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              {language === 'ar' ? 'المطالبات التي تتطلب تدقيق المساعد الذكي' : 'Claims Requiring Copilot Review'}
            </h3>
            <p className="text-xs text-slate-500">
              {language === 'ar' ? 'مراجعة وتطبيق قرارات المعاين بشأن المسائل المكتشفة بالذكاء الاصطناعي.' : 'Review and apply adjuster decisions on AI-identified issues.'}
            </p>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            {language === 'ar'
              ? `${claims.filter((c) => (c.aiInsights || []).length > 0).length} مطالبات بها تنبيهات`
              : `${claims.filter((c) => (c.aiInsights || []).length > 0).length} Claims with Flags`}
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {claims.filter((c) => (c.aiInsights || []).length > 0).length === 0 ? (
            <div className="p-12 text-center text-slate-400">
              <Sparkles className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <h4 className="text-sm font-semibold text-slate-700">
                {language === 'ar' ? 'لا توجد تنبيهات نشطة من الذكاء الاصطناعي' : 'No active AI review flags'}
              </h4>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                {language === 'ar'
                  ? 'عند إنشاء مطالبات جديدة وتشغيل تدقيق المساعد الذكي على قطع الغيار أو الإهلاك أو تفاصيل الحادث، ستظهر التنبيهات هنا.'
                  : 'When you create claims and run the AI Copilot audit on parts, depreciation, or loss narratives, insights and statutory alerts will appear here.'}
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
                      <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <span className="font-mono font-bold text-slate-900 text-sm" dir="ltr">{claim.claimNumber}</span>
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

                    <div className="flex items-center space-x-3 rtl:space-x-reverse flex-shrink-0">
                      <div className="text-right rtl:text-left">
                        <span className="text-xs font-bold text-purple-700 block">
                          {pendingInClaim.length} {language === 'ar' ? 'معلق' : 'Pending'}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono" dir="ltr">
                          {formatCurrency(claim.summary?.finalRecommendedLoss || 0, claim.currency)}
                        </span>
                      </div>

                      <button className="flex items-center space-x-1 rtl:space-x-reverse px-3 py-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-semibold transition cursor-pointer">
                        <span>{language === 'ar' ? 'فتح مساحة العمل' : 'Open Workspace'}</span>
                        <ArrowRight className={`w-3 h-3 ${isRTL ? 'rotate-180' : ''}`} />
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
