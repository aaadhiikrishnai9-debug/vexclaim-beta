import React from 'react';
import { 
  Search, 
  Sparkles, 
  ChevronRight, 
  ChevronLeft,
  Save, 
  LogOut,
  Car
} from 'lucide-react';
import { Claim } from '../../types';
import { useLanguage } from '../../i18n/LanguageContext';
import { LanguageSwitcher } from '../common/LanguageSwitcher';

interface HeaderProps {
  currentClaim?: Claim | null;
  activeTab: string;
  onNavigate: (tab: string) => void;
  onSaveClaim?: () => void;
  onRunAi?: () => void;
  onPrintReport?: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSignOut: () => void;
  isAiLoading?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentClaim,
  activeTab,
  onNavigate,
  onSaveClaim,
  onRunAi,
  searchQuery,
  setSearchQuery,
  onSignOut,
  isAiLoading,
}) => {
  const { t, isRTL } = useLanguage();
  const ChevronIcon = isRTL ? ChevronLeft : ChevronRight;

  return (
    <header id="vexclaim-header" className="h-16 bg-white border-b border-slate-200/80 px-6 flex items-center justify-between flex-shrink-0 z-10 no-print">
      {/* Left: Breadcrumb Navigation */}
      <div className="flex items-center space-x-2 rtl:space-x-reverse text-xs text-slate-500">
        <button 
          onClick={() => onNavigate('dashboard')} 
          className="font-bold text-slate-900 hover:text-blue-600 transition-colors cursor-pointer"
        >
          {t.common.appName}
        </button>
        <ChevronIcon className="w-3.5 h-3.5 text-slate-400" />
        
        {activeTab === 'dashboard' && (
          <span className="font-medium text-slate-700">{t.nav.dashboard}</span>
        )}
        
        {activeTab === 'claims' && (
          <span className="font-medium text-slate-700">{t.nav.assessments}</span>
        )}
        
        {activeTab === 'ai_overview' && (
          <span className="font-medium text-purple-700 flex items-center space-x-1.5 rtl:space-x-reverse">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.nav.aiCopilot}</span>
          </span>
        )}
        
        {activeTab === 'profile' && (
          <span className="font-medium text-slate-700">{t.nav.firmProfile}</span>
        )}

        {(activeTab === 'claim_detail' || activeTab === 'new_claim') && currentClaim && (
          <>
            <button 
              onClick={() => onNavigate('claims')} 
              className="font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
            >
              {t.nav.assessments}
            </button>
            <ChevronIcon className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-mono font-semibold text-slate-900 bg-slate-100 px-2 py-0.5 rounded text-xs" dir="ltr">
              {currentClaim.claimNumber}
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-600 font-medium text-xs flex items-center space-x-1 rtl:space-x-reverse">
              <Car className="w-3.5 h-3.5 text-slate-400" />
              <span>{currentClaim.vehicle?.registrationNumber || t.dashboard.vehicleDetails}</span>
            </span>
          </>
        )}
      </div>

      {/* Center/Right: Actions, Language Switcher & Search */}
      <div className="flex items-center space-x-3 rtl:space-x-reverse">
        {/* Global Search Bar (when on dashboard/assessments list) */}
        {(activeTab === 'dashboard' || activeTab === 'claims') && (
          <div className="relative w-60 md:w-72">
            <Search className={`w-4 h-4 absolute top-1/2 -translate-y-1/2 text-slate-400 ${isRTL ? 'right-3' : 'left-3'}`} />
            <input
              id="header-search-input"
              type="text"
              placeholder={t.claimsList.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all ${
                isRTL ? 'pr-9 pl-3 text-right' : 'pl-9 pr-3 text-left'
              }`}
            />
          </div>
        )}

        {/* Cloud Sync Indicator */}
        <div className="hidden lg:flex items-center space-x-1.5 rtl:space-x-reverse px-2.5 py-1 bg-emerald-50 border border-emerald-200/80 rounded-full text-[10px] font-medium text-emerald-700">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>{t.common.connected}</span>
        </div>

        {/* Assessment-Specific Action Buttons */}
        {currentClaim && (activeTab === 'claim_detail' || activeTab === 'new_claim') && (
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            {onRunAi && (
              <button
                id="btn-header-ai-review"
                onClick={onRunAi}
                disabled={isAiLoading}
                className="flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200 hover:bg-purple-100 transition-colors cursor-pointer disabled:opacity-50"
              >
                <Sparkles className={`w-3.5 h-3.5 text-purple-600 ${isAiLoading ? 'animate-spin' : ''}`} />
                <span>{isAiLoading ? t.nav.analyzing : t.nav.aiAssistance}</span>
              </button>
            )}

            {onSaveClaim && (
              <button
                id="btn-header-save-claim"
                onClick={onSaveClaim}
                className="flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors shadow-xs cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{t.nav.saveAssessment}</span>
              </button>
            )}
          </div>
        )}

        {/* Language Switcher */}
        <LanguageSwitcher variant="header" />

        <button
          id="btn-header-signout"
          onClick={onSignOut}
          title={t.common.signOut}
          className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};

