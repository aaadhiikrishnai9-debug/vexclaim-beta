import React, { useState } from 'react';
import { 
  Sparkles, 
  AlertTriangle, 
  HelpCircle, 
  FileEdit, 
  CheckCircle2, 
  X, 
  ShieldAlert, 
  RefreshCw, 
  PenTool, 
  BookOpen,
  ArrowRight,
  ThumbsUp,
  AlertCircle
} from 'lucide-react';
import { AiInsight, AiInsightType, Claim } from '../../types';
import { useLanguage } from '../../i18n/LanguageContext';

interface AiInsightsPanelProps {
  claim: Claim;
  onRunAiReview: () => void;
  isLoading: boolean;
  onAcceptInsight: (insight: AiInsight) => void;
  onDismissInsight: (insightId: string) => void;
  onEditInsight: (insight: AiInsight, editedValue: string) => void;
  onDraftObservations: () => void;
  onDraftReasoning: () => void;
  isDraftingObservations?: boolean;
  isDraftingReasoning?: boolean;
}

export const AiInsightsPanel: React.FC<AiInsightsPanelProps> = ({
  claim,
  onRunAiReview,
  isLoading,
  onAcceptInsight,
  onDismissInsight,
  onEditInsight,
  onDraftObservations,
  onDraftReasoning,
  isDraftingObservations,
  isDraftingReasoning,
}) => {
  const { t, language, isRTL } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [editingInsightId, setEditingInsightId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState<string>('');

  const insights = claim.aiInsights || [];

  const filteredInsights = insights.filter((ins) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'pending') return ins.status === 'pending';
    return ins.type === activeFilter;
  });

  const pendingCount = insights.filter((i) => i.status === 'pending').length;
  const completeness = claim.aiCompletenessScore ?? 80;

  const getTypeBadge = (type: AiInsightType) => {
    switch (type) {
      case 'review_required':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
            <AlertTriangle className="w-3 h-3 mr-1 rtl:ml-1 rtl:mr-0 text-amber-700" />
            {t.aiCopilot.typeReviewRequired}
          </span>
        );
      case 'missing_info':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-rose-100 text-rose-800 border border-rose-200">
            <AlertCircle className="w-3 h-3 mr-1 rtl:ml-1 rtl:mr-0 text-rose-700" />
            {t.aiCopilot.typeMissingInfo}
          </span>
        );
      case 'inconsistency':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-indigo-100 text-indigo-800 border border-indigo-200">
            <ShieldAlert className="w-3 h-3 mr-1 rtl:ml-1 rtl:mr-0 text-indigo-700" />
            {t.aiCopilot.typeInconsistency}
          </span>
        );
      case 'duplicate_item':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-red-100 text-red-800 border border-red-200">
            <AlertCircle className="w-3 h-3 mr-1 rtl:ml-1 rtl:mr-0 text-red-700" />
            {t.aiCopilot.typeDuplicateItem}
          </span>
        );
      case 'suggested_observation':
      case 'reasoning':
      default:
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-purple-100 text-purple-800 border border-purple-200">
            <Sparkles className="w-3 h-3 mr-1 rtl:ml-1 rtl:mr-0 text-purple-700" />
            {t.aiCopilot.typeSuggestedObservation}
          </span>
        );
    }
  };

  const handleStartEdit = (insight: AiInsight) => {
    setEditingInsightId(insight.id);
    setEditValue(insight.description);
  };

  const handleSaveEdit = (insight: AiInsight) => {
    onEditInsight(insight, editValue);
    setEditingInsightId(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-[#0B1120] text-white p-6 rounded-xl border border-purple-900/60 shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start space-x-3.5 rtl:space-x-reverse">
            <div className="w-10 h-10 rounded-xl bg-purple-600/30 border border-purple-400/40 flex items-center justify-center text-purple-300 shadow-sm flex-shrink-0 mt-0.5">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <h3 className="text-lg font-bold text-white tracking-tight">{t.aiCopilot.headerTitle}</h3>
                <span className="bg-purple-500/30 text-purple-200 border border-purple-400/40 text-[10px] uppercase font-bold px-2 py-0.5 rounded">
                  Gemini 3.7 Flash
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                {t.aiCopilot.headerSubtitle}
              </p>
            </div>
          </div>

          <button
            id="btn-run-ai-copilot"
            onClick={onRunAiReview}
            disabled={isLoading}
            className="flex items-center justify-center space-x-2 rtl:space-x-reverse bg-purple-600 hover:bg-purple-500 active:bg-purple-700 text-white px-5 py-2.5 rounded-lg font-semibold text-xs shadow-md transition-all cursor-pointer flex-shrink-0 disabled:opacity-60"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>{isLoading ? t.aiCopilot.runningReviewBtn : t.aiCopilot.runReviewBtn}</span>
          </button>
        </div>

        {/* Regulatory Governance Disclaimer */}
        <div className="mt-4 pt-4 border-t border-slate-800/80 flex items-center space-x-2 rtl:space-x-reverse text-[11px] text-amber-300/90 font-medium">
          <ShieldAlert className="w-4 h-4 text-amber-400 flex-shrink-0" />
          <span>
            {t.aiCopilot.ruleNotice}
          </span>
        </div>
      </div>

      {/* Readiness & Smart AI Drafting Tools */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Left: Completeness Gauge (4 cols) */}
        <div className="md:col-span-4 bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {t.aiCopilot.completenessScore}
            </span>
            <span className="font-mono font-bold text-sm text-slate-900" dir="ltr">{completeness}%</span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                completeness >= 90
                  ? 'bg-emerald-500'
                  : completeness >= 70
                  ? 'bg-amber-500'
                  : 'bg-rose-500'
              }`}
              style={{ width: `${completeness}%` }}
            />
          </div>

          <div className="text-xs text-slate-500 space-y-2 pt-1">
            <div className="flex items-center justify-between">
              <span>{language === 'ar' ? 'البنود المعلقة بحاجة لإجراء:' : 'Pending Action Items:'}</span>
              <span className="font-bold text-slate-800 font-mono" dir="ltr">{pendingCount}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>{language === 'ar' ? 'بنود التقييم المدققة:' : 'Assessment Items Verified:'}</span>
              <span className="font-bold text-slate-800 font-mono" dir="ltr">{claim.assessmentItems?.length || 0}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>{language === 'ar' ? 'إقرار وتوقيع المعاين:' : 'Adjuster Declaration:'}</span>
              <span className={`font-semibold ${claim.surveyorDeclarationSigned ? 'text-emerald-600' : 'text-amber-600'}`}>
                {claim.surveyorDeclarationSigned
                  ? (language === 'ar' ? 'موقع ومعتمد' : 'Signed & Certified')
                  : (language === 'ar' ? 'بانتظار التوقيع' : 'Pending Signature')}
              </span>
            </div>
          </div>
        </div>

        {/* Right: AI Observation & Reasoning Generators (8 cols) */}
        <div className="md:col-span-8 bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between space-y-3">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              {language === 'ar' ? 'المساعدات الذكية لصياغة الملاحظات الفنية' : 'Gemini Automated Drafting Assistants'}
            </h4>
            <p className="text-xs text-slate-600">
              {language === 'ar'
                ? 'صياغة ملاحظات المعاينة الفنية الميدانية وفق معايير شركات وهيئة التأمين في دولة الإمارات ودول الخليج.'
                : 'Generate standardized technical inspection notes and loss justification paragraphs customized to the current claim\'s physical findings.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              id="btn-draft-observations"
              onClick={onDraftObservations}
              disabled={isDraftingObservations}
              className="flex items-center justify-center space-x-2 rtl:space-x-reverse bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 text-slate-800 px-4 py-2.5 rounded-lg text-xs font-semibold transition cursor-pointer disabled:opacity-50"
            >
              <PenTool className={`w-3.5 h-3.5 text-blue-600 ${isDraftingObservations ? 'animate-spin' : ''}`} />
              <span>{isDraftingObservations ? t.aiCopilot.draftingObservations : t.aiCopilot.draftObservationsBtn}</span>
            </button>

            <button
              id="btn-draft-reasoning"
              onClick={onDraftReasoning}
              disabled={isDraftingReasoning}
              className="flex items-center justify-center space-x-2 rtl:space-x-reverse bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 text-slate-800 px-4 py-2.5 rounded-lg text-xs font-semibold transition cursor-pointer disabled:opacity-50"
            >
              <BookOpen className={`w-3.5 h-3.5 text-purple-600 ${isDraftingReasoning ? 'animate-spin' : ''}`} />
              <span>{isDraftingReasoning ? t.aiCopilot.draftingReasoning : t.aiCopilot.draftReasoningBtn}</span>
            </button>
          </div>
        </div>
      </div>

      {/* AI Insights Card Feed */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        {/* Filter bar */}
        <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/70">
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <span className="text-xs font-bold text-slate-700">{language === 'ar' ? 'تصفية التنبيهات:' : 'Filter Insights:'}</span>
            <div className="flex flex-wrap gap-1">
              {[
                { id: 'all', label: t.aiCopilot.filterAll },
                { id: 'pending', label: t.aiCopilot.filterPending },
                { id: 'review_required', label: t.aiCopilot.filterReviewRequired },
                { id: 'missing_info', label: t.aiCopilot.filterMissingInfo },
                { id: 'inconsistency', label: t.aiCopilot.filterInconsistency },
                { id: 'suggested_observation', label: t.aiCopilot.filterSuggestions },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setActiveFilter(f.id)}
                  className={`px-2.5 py-1 rounded text-xs font-medium transition cursor-pointer ${
                    activeFilter === f.id
                      ? 'bg-slate-900 text-white font-semibold shadow-xs'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <span className="text-xs text-slate-500">
            {language === 'ar'
              ? `عرض ${filteredInsights.length} من أصل ${insights.length} توصية`
              : `Showing ${filteredInsights.length} of ${insights.length} recommendations`}
          </span>
        </div>

        {/* Insight List */}
        <div className="divide-y divide-slate-100 p-2">
          {filteredInsights.length === 0 ? (
            <div className="py-12 text-center text-slate-400 space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
              <p className="text-sm font-semibold text-slate-700">{t.aiCopilot.allInsightsResolved}</p>
              <p className="text-xs text-slate-500">
                {language === 'ar'
                  ? 'جميع بنود التقييم متوافقة تماماً مع معايير تسوية خسائر المركبات المعتمدة.'
                  : 'All assessed items appear consistent with current GCC motor assessment standards.'}
              </p>
            </div>
          ) : (
            filteredInsights.map((insight) => (
              <div
                key={insight.id}
                className={`p-4 rounded-lg m-2 transition-all border ${
                  insight.status === 'accepted'
                    ? 'bg-emerald-50/40 border-emerald-200'
                    : insight.status === 'dismissed'
                    ? 'bg-slate-50/50 border-slate-200 opacity-60'
                    : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                      {getTypeBadge(insight.type)}
                      <h5 className="font-bold text-slate-900 text-sm">{insight.title}</h5>
                    </div>

                    {editingInsightId === insight.id ? (
                      <div className="space-y-2 pt-2">
                        <textarea
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          rows={3}
                          className="w-full text-xs p-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                        <div className="flex items-center space-x-2 rtl:space-x-reverse">
                          <button
                            onClick={() => handleSaveEdit(insight)}
                            className="px-3 py-1 bg-blue-600 text-white rounded text-xs font-semibold hover:bg-blue-500 cursor-pointer"
                          >
                            {t.aiCopilot.saveEdit}
                          </button>
                          <button
                            onClick={() => setEditingInsightId(null)}
                            className="px-3 py-1 bg-slate-200 text-slate-700 rounded text-xs font-semibold hover:bg-slate-300 cursor-pointer"
                          >
                            {t.common.cancel}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-xs text-slate-600 leading-relaxed">{insight.description}</p>
                    )}

                    {insight.suggestedValue !== undefined && (
                      <div className="text-xs font-mono text-purple-700 bg-purple-50 inline-block px-2 py-0.5 rounded mt-1 border border-purple-100" dir="ltr">
                        {language === 'ar' ? 'التوصية المقترحة:' : 'Suggested Recommendation:'} {String(insight.suggestedValue)}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-1.5 rtl:space-x-reverse flex-shrink-0">
                    {insight.status === 'pending' ? (
                      <>
                        <button
                          onClick={() => onAcceptInsight(insight)}
                          className="flex items-center space-x-1 rtl:space-x-reverse px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-xs transition cursor-pointer"
                        >
                          <ThumbsUp className="w-3 h-3" />
                          <span>{t.aiCopilot.acceptInsight}</span>
                        </button>

                        <button
                          onClick={() => handleStartEdit(insight)}
                          className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
                          title={t.aiCopilot.editInsight}
                        >
                          <FileEdit className="w-3 h-3" />
                        </button>

                        <button
                          onClick={() => onDismissInsight(insight.id)}
                          className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer"
                          title={t.aiCopilot.dismissInsight}
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </>
                    ) : (
                      <span className="text-xs font-semibold capitalize text-slate-400 bg-slate-100 px-2 py-1 rounded">
                        {insight.status === 'accepted'
                          ? (language === 'ar' ? 'تم القبول' : 'Accepted')
                          : (language === 'ar' ? 'تم التجاهل' : 'Dismissed')}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
