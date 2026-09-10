import React, { useState } from 'react';
import { 
  FileText, 
  Car, 
  Calculator, 
  Sparkles, 
  CheckCircle, 
  ArrowLeft, 
  ArrowRight,
  Save, 
  Printer, 
  ShieldCheck,
} from 'lucide-react';
import { 
  AssessmentItem, 
  Claim, 
  FinancialAdjustments, 
  SurveyorProfile 
} from '../../types';
import { calculateFinancialSummary } from '../../utils/calculations';
import { ClaimInfoTab } from './ClaimInfoTab';
import { VehicleLossTab } from './VehicleLossTab';
import { AssessmentTable } from './AssessmentTable';
import { AiInsightsPanel } from '../ai/AiInsightsPanel';
import { ReviewTab } from './ReviewTab';
import { ProfessionalReportView } from '../report/ProfessionalReportView';
import { useLanguage } from '../../i18n/LanguageContext';

interface ClaimWorkspaceProps {
  claim: Claim;
  onUpdateClaim: (claim: Claim) => void;
  onSaveClaim: () => Promise<void>;
  onBackToList: () => void;
  surveyor: SurveyorProfile;
}

export const ClaimWorkspace: React.FC<ClaimWorkspaceProps> = ({
  claim,
  onUpdateClaim,
  onSaveClaim,
  onBackToList,
  surveyor,
}) => {
  const { t, isRTL, language } = useLanguage();
  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState<string>('assessment');
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const [isDraftingObservations, setIsDraftingObservations] = useState<boolean>(false);
  const [isDraftingReasoning, setIsDraftingReasoning] = useState<boolean>(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  // Trigger auto financial recalculation whenever assessment items or adjustments change
  const handleItemsChange = (items: AssessmentItem[]) => {
    const summary = calculateFinancialSummary(items, claim.adjustments);
    onUpdateClaim({
      ...claim,
      assessmentItems: items,
      summary,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleAdjustmentsChange = (adjustments: FinancialAdjustments) => {
    const summary = calculateFinancialSummary(claim.assessmentItems, adjustments);
    onUpdateClaim({
      ...claim,
      adjustments,
      summary,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleSave = async () => {
    setSaveStatus('saving');
    try {
      await onSaveClaim();
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2500);
    } catch (e) {
      console.error(e);
      setSaveStatus('idle');
    }
  };

  // AI Review Endpoint Integration
  const handleRunAiReview = async () => {
    setIsAiLoading(true);
    try {
      // First save current state
      await onSaveClaim();
      
      const res = await fetch(`/api/claims/${claim.id}/ai-review`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language }),
      });
      const data = await res.json();
      if (data.claim) {
        onUpdateClaim(data.claim);
      }
    } catch (err) {
      console.error('Error running AI review:', err);
    } finally {
      setIsAiLoading(false);
    }
  };

  // AI Draft Observations
  const handleDraftObservations = async () => {
    setIsDraftingObservations(true);
    try {
      const res = await fetch('/api/ai/draft-observations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          claimData: claim,
          vehicle: claim.vehicle,
          causeOfLoss: claim.causeOfLoss,
          damagedParts: claim.loss.damagedPartsIdentified || [],
          language,
        }),
      });
      const data = await res.json();
      if (data.observations) {
        onUpdateClaim({
          ...claim,
          loss: {
            ...claim.loss,
            inspectionObservations: data.observations,
          },
        });
      }
    } catch (err) {
      console.error('Error drafting observations:', err);
    } finally {
      setIsDraftingObservations(false);
    }
  };

  // AI Draft Reasoning
  const handleDraftReasoning = async () => {
    setIsDraftingReasoning(true);
    try {
      const res = await fetch('/api/ai/draft-reasoning', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          claimData: claim,
          summary: claim.summary,
          adjustments: claim.adjustments,
          language,
        }),
      });
      const data = await res.json();
      if (data.reasoning) {
        onUpdateClaim({
          ...claim,
          aiAssessmentReasoning: data.reasoning,
        });
      }
    } catch (err) {
      console.error('Error drafting reasoning:', err);
    } finally {
      setIsDraftingReasoning(false);
    }
  };

  const handleAcceptInsight = (insight: any) => {
    const updatedInsights = (claim.aiInsights || []).map((ins) =>
      ins.id === insight.id ? { ...ins, status: 'accepted' as const } : ins
    );
    onUpdateClaim({
      ...claim,
      aiInsights: updatedInsights,
    });
  };

  const handleDismissInsight = (insightId: string) => {
    const updatedInsights = (claim.aiInsights || []).map((ins) =>
      ins.id === insightId ? { ...ins, status: 'dismissed' as const } : ins
    );
    onUpdateClaim({
      ...claim,
      aiInsights: updatedInsights,
    });
  };

  const handleEditInsight = (insight: any, editedValue: string) => {
    const updatedInsights = (claim.aiInsights || []).map((ins) =>
      ins.id === insight.id ? { ...ins, description: editedValue, status: 'accepted' as const } : ins
    );
    onUpdateClaim({
      ...claim,
      aiInsights: updatedInsights,
    });
  };

  // View toggle for Print/Report
  if (activeWorkspaceTab === 'report') {
    return (
      <div className="p-6">
        <ProfessionalReportView
          claim={claim}
          surveyor={surveyor}
          onBack={() => setActiveWorkspaceTab('review')}
        />
      </div>
    );
  }

  const tabs = [
    { id: 'claim_info', label: t.workspace.stepClaimDetails, icon: FileText },
    { id: 'vehicle_loss', label: t.workspace.stepVehicleLoss, icon: Car },
    { id: 'assessment', label: t.workspace.stepLossSchedule, icon: Calculator, badge: claim.assessmentItems.length },
    { 
      id: 'ai_copilot', 
      label: t.workspace.stepAiCopilot, 
      icon: Sparkles, 
      highlight: true,
      badge: (claim.aiInsights || []).filter(i => i.status === 'pending').length 
    },
    { id: 'review', label: t.workspace.stepAdjusterAudit, icon: ShieldCheck },
  ];

  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 animate-fade-in">
      {/* Workspace Top Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <button
            onClick={onBackToList}
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition cursor-pointer"
            title={t.workspace.backToDirectory}
          >
            <BackIcon className="w-5 h-5" />
          </button>

          <div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <h2 className="text-lg font-extrabold text-slate-900 tracking-tight font-mono" dir="ltr">
                {claim.claimNumber}
              </h2>
              <span className="text-slate-300">&bull;</span>
              <span className="text-sm font-medium text-slate-700" dir="ltr">
                {claim.vehicle.registrationNumber || t.workspace.newRegistration}
              </span>
              <span className="text-slate-300">&bull;</span>
              <span className="text-xs text-slate-500 font-medium">
                {claim.vehicle.make} {claim.vehicle.model}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              {t.dashboard.policyNumber}: <span className="font-mono" dir="ltr">{claim.policyNumber}</span> &bull; {t.claimsList.insurer}: <span className="font-semibold text-slate-700">{claim.insurer}</span>
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2 rtl:space-x-reverse">
          <button
            id="btn-workspace-save"
            onClick={handleSave}
            disabled={saveStatus === 'saving'}
            className={`flex items-center space-x-1.5 rtl:space-x-reverse px-4 py-2 rounded-lg text-xs font-semibold shadow-xs transition cursor-pointer ${
              saveStatus === 'saved'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-900 hover:bg-slate-800 text-white'
            }`}
          >
            {saveStatus === 'saved' ? (
              <>
                <CheckCircle className="w-3.5 h-3.5" />
                <span>{t.workspace.changesSaved}</span>
              </>
            ) : (
              <>
                <Save className="w-3.5 h-3.5" />
                <span>{saveStatus === 'saving' ? t.workspace.saving : t.workspace.saveDraft}</span>
              </>
            )}
          </button>

          <button
            id="btn-workspace-view-report"
            onClick={() => setActiveWorkspaceTab('report')}
            className="flex items-center space-x-1.5 rtl:space-x-reverse px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-xs transition cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{t.workspace.generateReport}</span>
          </button>
        </div>
      </div>

      {/* Workspace Step Navigation Tabs */}
      <div className="flex items-center space-x-1 rtl:space-x-reverse overflow-x-auto border-b border-slate-200 pb-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeWorkspaceTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveWorkspaceTab(tab.id)}
              className={`flex items-center space-x-2 rtl:space-x-reverse px-4 py-2.5 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                isActive
                  ? tab.highlight
                    ? 'bg-purple-900 text-white shadow-xs'
                    : 'bg-slate-900 text-white shadow-xs'
                  : tab.highlight
                  ? 'text-purple-700 bg-purple-50 hover:bg-purple-100'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.badge !== undefined && tab.badge > 0 && (
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full font-bold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-800'
                  }`}
                  dir="ltr"
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Tab View Rendering */}
      <div className="pt-2">
        {activeWorkspaceTab === 'claim_info' && (
          <ClaimInfoTab
            claim={claim}
            onChangeClaim={(updates) => onUpdateClaim({ ...claim, ...updates })}
            onNext={() => setActiveWorkspaceTab('vehicle_loss')}
          />
        )}

        {activeWorkspaceTab === 'vehicle_loss' && (
          <VehicleLossTab
            claim={claim}
            onChangeVehicle={(updates) =>
              onUpdateClaim({
                ...claim,
                vehicle: { ...claim.vehicle, ...updates },
              })
            }
            onChangeLoss={(updates) =>
              onUpdateClaim({
                ...claim,
                loss: { ...claim.loss, ...updates },
              })
            }
            onNext={() => setActiveWorkspaceTab('assessment')}
            onPrev={() => setActiveWorkspaceTab('claim_info')}
          />
        )}

        {activeWorkspaceTab === 'assessment' && (
          <AssessmentTable
            items={claim.assessmentItems}
            onChangeItems={handleItemsChange}
            adjustments={claim.adjustments}
            onChangeAdjustments={handleAdjustmentsChange}
            summary={claim.summary}
            vehicleYear={claim.vehicle.year}
          />
        )}

        {activeWorkspaceTab === 'ai_copilot' && (
          <AiInsightsPanel
            claim={claim}
            onRunAiReview={handleRunAiReview}
            isLoading={isAiLoading}
            onAcceptInsight={handleAcceptInsight}
            onDismissInsight={handleDismissInsight}
            onEditInsight={handleEditInsight}
            onDraftObservations={handleDraftObservations}
            onDraftReasoning={handleDraftReasoning}
            isDraftingObservations={isDraftingObservations}
            isDraftingReasoning={isDraftingReasoning}
          />
        )}

        {activeWorkspaceTab === 'review' && (
          <ReviewTab
            claim={claim}
            onUpdateStatus={(status) => onUpdateClaim({ ...claim, status })}
            onToggleDeclaration={(signed) =>
              onUpdateClaim({ ...claim, surveyorDeclarationSigned: signed })
            }
            onNavigateTab={(tab) => setActiveWorkspaceTab(tab)}
            onOpenReport={() => setActiveWorkspaceTab('report')}
            surveyor={surveyor}
          />
        )}
      </div>
    </div>
  );
};

