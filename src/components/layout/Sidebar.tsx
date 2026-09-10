import React from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  PlusCircle, 
  Sparkles, 
  ShieldCheck, 
  Sliders, 
  CheckCircle2,
  UserCheck
} from 'lucide-react';
import { SurveyorProfile } from '../../types';
import { useLanguage } from '../../i18n/LanguageContext';
import { LanguageSwitcher } from '../common/LanguageSwitcher';

interface SidebarProps {
  activeTab: string;
  onNavigate?: (tab: string) => void;
  setActiveTab?: (tab: string) => void;
  onNewClaim?: () => void;
  onResetDemo?: () => void;
  claimsCount?: number;
  totalClaimsCount?: number;
  currentClaimId?: string;
  pendingAiCount?: number;
  surveyor: SurveyorProfile;
  onOpenProfile?: () => void;
  onSignOut?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onNavigate,
  setActiveTab,
  onNewClaim,
  claimsCount,
  totalClaimsCount,
  surveyor,
  onOpenProfile,
}) => {
  const { t, isRTL } = useLanguage();

  const handleNav = (tab: string) => {
    if (onNavigate) {
      onNavigate(tab);
    } else if (setActiveTab) {
      setActiveTab(tab);
    }
  };

  const count = claimsCount ?? totalClaimsCount ?? 0;
  return (
    <aside id="vexclaim-sidebar" className={`w-64 bg-[#0B1120] text-slate-300 flex flex-col flex-shrink-0 select-none no-print ${
      isRTL ? 'border-l border-slate-800' : 'border-r border-slate-800'
    }`}>
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center space-x-3 rtl:space-x-reverse cursor-pointer" onClick={() => handleNav('dashboard')}>
          <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-600/30 font-bold text-lg">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
              <span className="font-extrabold text-white tracking-wider text-base">{t.common.appName}</span>
              <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
                {t.common.proBadge}
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium tracking-tight">{t.common.tagline}</p>
          </div>
        </div>
      </div>

      {/* Primary Action */}
      <div className="p-4">
        <button
          id="btn-new-assessment-sidebar"
          onClick={() => {
            if (onNewClaim) {
              onNewClaim();
            } else {
              handleNav('new_claim');
            }
          }}
          className="w-full flex items-center justify-center space-x-2 rtl:space-x-reverse bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white py-2.5 px-4 rounded-lg font-semibold text-xs shadow-sm transition-all duration-150 cursor-pointer group"
        >
          <PlusCircle className="w-4 h-4 transition-transform group-hover:rotate-90 duration-200" />
          <span>{t.nav.newAssessment}</span>
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        <div className="px-3 pb-1.5 pt-2 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
          {t.nav.workspaces}
        </div>

        <button
          id="nav-dashboard"
          onClick={() => handleNav('dashboard')}
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
            activeTab === 'dashboard'
              ? 'bg-slate-800/90 text-white shadow-xs font-semibold'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <LayoutDashboard className={`w-4 h-4 ${activeTab === 'dashboard' ? 'text-blue-400' : 'text-slate-400'}`} />
            <span>{t.nav.dashboard}</span>
          </div>
        </button>

        <button
          id="nav-assessments"
          onClick={() => handleNav('claims')}
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
            activeTab === 'claims' || activeTab === 'claim_detail'
              ? 'bg-slate-800/90 text-white shadow-xs font-semibold'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <FileText className={`w-4 h-4 ${activeTab === 'claims' ? 'text-blue-400' : 'text-slate-400'}`} />
            <span>{t.nav.assessments}</span>
          </div>
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono font-medium" dir="ltr">
            {count}
          </span>
        </button>

        <div className="pt-4 px-3 pb-1.5 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
          {t.nav.aiCopilot}
        </div>

        <button
          id="nav-ai-copilot"
          onClick={() => handleNav('ai_overview')}
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
            activeTab === 'ai_overview'
              ? 'bg-slate-800/90 text-white shadow-xs font-semibold'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>{t.nav.aiCopilot}</span>
          </div>
          <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
            {t.nav.aiAssistantBadge}
          </span>
        </button>

        <button
          id="nav-profile-settings"
          onClick={() => {
            if (onOpenProfile) {
              onOpenProfile();
            } else {
              handleNav('profile');
            }
          }}
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
            activeTab === 'profile'
              ? 'bg-slate-800/90 text-white shadow-xs font-semibold'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <Sliders className="w-4 h-4 text-slate-400" />
            <span>{t.nav.firmProfile}</span>
          </div>
        </button>

        {/* Language selector in sidebar */}
        <div className="pt-4 px-1">
          <LanguageSwitcher variant="sidebar" />
        </div>
      </div>

      {/* Core Philosophy Badge */}
      <div className="mx-3 my-2 p-3 rounded-lg bg-slate-900/90 border border-slate-800 text-[11px] text-slate-400">
        <div className="flex items-center space-x-1.5 rtl:space-x-reverse text-slate-300 font-semibold mb-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span>{t.nav.professionalControl}</span>
        </div>
        <p className="leading-relaxed text-slate-400 text-[10px]">
          {t.nav.philosophyQuote}
        </p>
      </div>

      {/* Surveyor Footer Card */}
      <div className="p-3 border-t border-slate-800/90 bg-slate-950/60">
        <div className="flex items-center justify-between">
          <div
            className="flex items-center space-x-2.5 rtl:space-x-reverse min-w-0 cursor-pointer flex-1"
            onClick={() => {
              if (onOpenProfile) {
                onOpenProfile();
              } else {
                handleNav('profile');
              }
            }}
          >
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 font-bold text-xs flex-shrink-0">
              <UserCheck className="w-4 h-4 text-blue-400" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">{surveyor.name || surveyor.email || 'Surveyor'}</p>
              <p className="text-[10px] text-slate-400 truncate font-mono" dir="ltr">{surveyor.firmName || surveyor.licenseNumber || t.nav.licensedProfile}</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

