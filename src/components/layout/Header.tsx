import React from 'react';
import { 
  Search, 
  Sparkles, 
  ChevronRight, 
  Save, 
  LogOut,
  Car
} from 'lucide-react';
import { Claim } from '../../types';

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
  return (
    <header id="vexclaim-header" className="h-16 bg-white border-b border-slate-200/80 px-6 flex items-center justify-between flex-shrink-0 z-10 no-print">
      {/* Left: Breadcrumb Navigation */}
      <div className="flex items-center space-x-2 text-xs text-slate-500">
        <button 
          onClick={() => onNavigate('dashboard')} 
          className="font-bold text-slate-900 hover:text-blue-600 transition-colors cursor-pointer"
        >
          VexClaim
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        
        {activeTab === 'dashboard' && (
          <span className="font-medium text-slate-700">Dashboard</span>
        )}
        
        {activeTab === 'claims' && (
          <span className="font-medium text-slate-700">Assessments</span>
        )}
        
        {activeTab === 'ai_overview' && (
          <span className="font-medium text-purple-700 flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Copilot</span>
          </span>
        )}
        
        {activeTab === 'profile' && (
          <span className="font-medium text-slate-700">Firm Profile & Credentials</span>
        )}

        {(activeTab === 'claim_detail' || activeTab === 'new_claim') && currentClaim && (
          <>
            <button 
              onClick={() => onNavigate('claims')} 
              className="font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
            >
              Assessments
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-mono font-semibold text-slate-900 bg-slate-100 px-2 py-0.5 rounded text-xs">
              {currentClaim.claimNumber}
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-600 font-medium text-xs flex items-center space-x-1">
              <Car className="w-3.5 h-3.5 text-slate-400" />
              <span>{currentClaim.vehicle?.registrationNumber || 'Vehicle Assessment'}</span>
            </span>
          </>
        )}
      </div>

      {/* Center/Right: Actions & Search */}
      <div className="flex items-center space-x-3">
        {/* Global Search Bar (when on dashboard/assessments list) */}
        {(activeTab === 'dashboard' || activeTab === 'claims') && (
          <div className="relative w-64 md:w-80">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              id="header-search-input"
              type="text"
              placeholder="Search assessment, policy, reg number, insured..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>
        )}

        {/* Cloud Sync Indicator */}
        <div className="hidden sm:flex items-center space-x-1.5 px-2.5 py-1 bg-emerald-50 border border-emerald-200/80 rounded-full text-[10px] font-medium text-emerald-700">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Firestore Connected</span>
        </div>

        {/* Assessment-Specific Action Buttons */}
        {currentClaim && (activeTab === 'claim_detail' || activeTab === 'new_claim') && (
          <div className="flex items-center space-x-2">
            {onRunAi && (
              <button
                id="btn-header-ai-review"
                onClick={onRunAi}
                disabled={isAiLoading}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200 hover:bg-purple-100 transition-colors cursor-pointer disabled:opacity-50"
              >
                <Sparkles className={`w-3.5 h-3.5 text-purple-600 ${isAiLoading ? 'animate-spin' : ''}`} />
                <span>{isAiLoading ? 'Analyzing...' : 'AI Assistance'}</span>
              </button>
            )}

            {onSaveClaim && (
              <button
                id="btn-header-save-claim"
                onClick={onSaveClaim}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors shadow-xs cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Assessment</span>
              </button>
            )}
          </div>
        )}

        <button
          id="btn-header-signout"
          onClick={onSignOut}
          title="Sign Out"
          className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
