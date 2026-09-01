import React, { useState, useEffect, useCallback } from 'react';
import { Claim, SurveyorProfile } from './types';
import { calculateFinancialSummary, calculateItemRow } from './utils/calculations';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { DashboardView } from './components/dashboard/DashboardView';
import { ClaimsList } from './components/claims/ClaimsList';
import { ClaimWorkspace } from './components/claims/ClaimWorkspace';
import { AiOverviewView } from './components/ai/AiOverviewView';
import { SurveyorProfileView } from './components/profile/SurveyorProfileView';
import { AuthModal } from './components/auth/AuthModal';
import {
  auth,
  onAuthStateChanged,
  firebaseSignOut,
  testFirestoreConnection,
} from './firebase/firebase';
import {
  ensureUserAndOrganization,
  fetchUserClaimsFromFirestore,
  saveClaimToFirestore,
  deleteClaimFromFirestore,
  saveUserProfile,
} from './firebase/claimsService';
import { Loader2, AlertCircle } from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState<SurveyorProfile | null>(null);
  const [authChecking, setAuthChecking] = useState<boolean>(true);
  const [claims, setClaims] = useState<Claim[]>([]);
  const [currentClaim, setCurrentClaim] = useState<Claim | null>(null);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLoadingClaims, setIsLoadingClaims] = useState<boolean>(false);
  const [isSavingClaim, setIsSavingClaim] = useState<boolean>(false);
  const [globalError, setGlobalError] = useState<string | null>(null);

  // Test Firestore connection on boot
  useEffect(() => {
    testFirestoreConnection();
  }, []);

  // Fetch claims strictly from Cloud Firestore
  const loadClaimsFromFirestore = useCallback(async (userId: string) => {
    setIsLoadingClaims(true);
    setGlobalError(null);
    try {
      const liveClaims = await fetchUserClaimsFromFirestore(userId);
      const normalizedClaims = liveClaims.map((c) => {
        const items = (c.assessmentItems || []).map((item) => calculateItemRow(item));
        const adjustments = c.adjustments || {
          policyDeductible: 0,
          salvageValue: 0,
          betterment: 0,
          otherDeduction: 0,
          otherAddition: 0,
        };
        return {
          ...c,
          assessmentItems: items,
          summary: calculateFinancialSummary(items, adjustments),
        };
      });
      setClaims(normalizedClaims);
    } catch (err: any) {
      console.error('Error fetching claims from Firestore:', err);
      setGlobalError('Failed to synchronize claims with Cloud Firestore. Please refresh.');
      setClaims([]);
    } finally {
      setIsLoadingClaims(false);
    }
  }, []);

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setAuthChecking(true);
      if (firebaseUser) {
        try {
          // Automatically verifies/creates Firestore Organization & User profile document
          const profile = await ensureUserAndOrganization(firebaseUser);
          setCurrentUser(profile);
          // Reload claims from Firestore on login
          await loadClaimsFromFirestore(firebaseUser.uid);
        } catch (err: any) {
          console.error('Failed to initialize user or organization in Firestore:', err);
          setGlobalError('Failed to initialize user profile in Firestore. ' + (err.message || ''));
        }
      } else {
        setCurrentUser(null);
        setClaims([]);
        setCurrentClaim(null);
      }
      setAuthChecking(false);
    });

    return () => unsubscribe();
  }, [loadClaimsFromFirestore]);

  // Save current user profile to Firestore
  const handleSaveProfile = async (profile: SurveyorProfile) => {
    if (!currentUser?.id) return;
    try {
      await saveUserProfile(currentUser.id, profile);
      setCurrentUser(profile);
    } catch (err: any) {
      console.error('Firestore profile save warning:', err);
      setGlobalError('Failed to save profile changes to Cloud Firestore.');
    }
  };

  const handleSignOut = async () => {
    try {
      await firebaseSignOut(auth);
    } catch (err) {
      console.error('Sign-out error:', err);
    }
    setCurrentUser(null);
    setClaims([]);
    setCurrentClaim(null);
  };

  // Claim operations
  const handleSelectClaim = (claim: Claim) => {
    setCurrentClaim(claim);
    setActiveTab('claim_detail');
  };

  const handleCreateNewClaim = async () => {
    if (!currentUser) return;
    const now = new Date();
    const claimDocId = `clm_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    const claimNumberStr = `CLM-${now.getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;

    const newClaim: Claim = {
      id: claimDocId,
      claimNumber: claimNumberStr,
      policyNumber: '',
      insurer: '',
      insuredName: '',
      insuredPhone: '',
      insuredEmail: '',
      dateOfLoss: now.toISOString().split('T')[0],
      timeOfLoss: '',
      locationOfLoss: '',
      causeOfLoss: '',
      incidentDescription: '',
      status: 'draft',
      currency: currentUser.currency || 'AED',
      userId: currentUser.id,
      organizationId: currentUser.organizationId || `org_${currentUser.id}`,
      vehicle: {
        registrationNumber: '',
        make: '',
        model: '',
        variant: '',
        year: now.getFullYear(),
        vin: '',
        engineNumber: '',
        vehicleValue: 0,
        odometerReading: 0,
        fuelType: 'Petrol',
        color: '',
        vehicleClass: 'Private Vehicle (Saloon/SUV)',
      },
      loss: {
        inspectionDate: now.toISOString().split('T')[0],
        surveyLocation: '',
        surveyType: 'Final Inspection',
        damagedPartsIdentified: [],
        inspectionObservations: '',
        surveyorNotes: '',
      },
      assessmentItems: [],
      adjustments: {
        policyDeductible: 0,
        salvageValue: 0,
        betterment: 0,
        otherDeduction: 0,
        otherAddition: 0,
      },
      summary: {
        totalClaimedAmount: 0,
        totalAssessedPartsGross: 0,
        totalDepreciation: 0,
        totalNetParts: 0,
        totalLabour: 0,
        totalPaint: 0,
        totalOtherCharges: 0,
        totalGst: 0,
        totalVat: 0,
        grossAssessment: 0,
        finalRecommendedLoss: 0,
      },
      aiInsights: [],
      aiCompletenessScore: 0,
      surveyorDeclarationSigned: false,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    };

    // Calculate initial summary
    newClaim.summary = calculateFinancialSummary(newClaim.assessmentItems, newClaim.adjustments);

    setIsSavingClaim(true);
    try {
      // Real document write to Cloud Firestore
      await saveClaimToFirestore(newClaim, currentUser.id, currentUser.organizationId);
      setClaims((prev) => [newClaim, ...prev.filter((c) => c.id !== newClaim.id)]);
      setCurrentClaim(newClaim);
      setActiveTab('claim_detail');
    } catch (err: any) {
      console.error('Failed to create claim in Firestore:', err);
      setGlobalError('Failed to initialize new claim in Cloud Firestore: ' + (err.message || ''));
    } finally {
      setIsSavingClaim(false);
    }
  };

  const handleUpdateCurrentClaim = (updated: Claim) => {
    setCurrentClaim(updated);
    setClaims((prev) => {
      const idx = prev.findIndex((c) => c.id === updated.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = updated;
        return next;
      }
      return [updated, ...prev];
    });
  };

  const handleSaveClaim = async () => {
    if (!currentClaim || !currentUser) return;
    setIsSavingClaim(true);
    setGlobalError(null);

    try {
      // Real document save to Cloud Firestore
      const savedClaim = await saveClaimToFirestore(
        currentClaim,
        currentUser.id,
        currentUser.organizationId
      );
      handleUpdateCurrentClaim(savedClaim);
    } catch (err: any) {
      console.error('Failed to persist claim to Firestore:', err);
      setGlobalError('Error saving claim to Cloud Firestore: ' + (err.message || ''));
    } finally {
      setIsSavingClaim(false);
    }
  };

  const handleDeleteClaim = async (claimId: string) => {
    if (!currentUser) return;
    try {
      // Real document deletion from Cloud Firestore
      await deleteClaimFromFirestore(claimId);
      setClaims((prev) => prev.filter((c) => c.id !== claimId));
      if (currentClaim?.id === claimId) {
        setCurrentClaim(null);
        setActiveTab('claims');
      }
    } catch (err: any) {
      console.error('Firestore delete error:', err);
      setGlobalError('Failed to delete claim from Cloud Firestore: ' + (err.message || ''));
    }
  };

  const handleDuplicateClaim = async (claim: Claim) => {
    if (!currentUser) return;
    const now = new Date();
    const duplicateId = `clm_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    const duplicate: Claim = {
      ...claim,
      id: duplicateId,
      claimNumber: `${claim.claimNumber}-COPY`,
      status: 'draft',
      userId: currentUser.id,
      organizationId: currentUser.organizationId || `org_${currentUser.id}`,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    };

    setIsSavingClaim(true);
    try {
      await saveClaimToFirestore(duplicate, currentUser.id, currentUser.organizationId);
      setClaims((prev) => [duplicate, ...prev]);
      setCurrentClaim(duplicate);
      setActiveTab('claim_detail');
    } catch (err: any) {
      console.error('Failed to duplicate claim in Firestore:', err);
      setGlobalError('Failed to duplicate claim in Cloud Firestore.');
    } finally {
      setIsSavingClaim(false);
    }
  };

  // Auth checking loading screen
  if (authChecking) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white space-y-4">
        <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
        <p className="text-sm font-medium text-slate-400">Connecting to VexClaim Cloud & Firebase...</p>
      </div>
    );
  }

  // Not signed in -> Show Auth Modal
  if (!currentUser) {
    return (
      <AuthModal
        onLogin={(surveyor) => {
          setCurrentUser(surveyor);
          loadClaimsFromFirestore(surveyor.id);
        }}
      />
    );
  }

  return (
    <div className="flex h-screen bg-slate-100 font-sans text-slate-900 antialiased overflow-hidden">
      {/* Dark Navy Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onNavigate={(tab) => {
          setActiveTab(tab);
          if (tab === 'new_claim') {
            handleCreateNewClaim();
          }
        }}
        onNewClaim={handleCreateNewClaim}
        onOpenProfile={() => setActiveTab('profile')}
        onSignOut={handleSignOut}
        currentClaimId={currentClaim?.id}
        totalClaimsCount={claims.length}
        pendingAiCount={claims.reduce(
          (acc, curr) => acc + (curr.aiInsights?.filter((i) => i.status === 'pending').length || 0),
          0
        )}
        surveyor={currentUser}
      />

      {/* Main Content Workspace */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header
          currentClaim={currentClaim}
          activeTab={activeTab}
          onNavigate={(tab) => setActiveTab(tab)}
          onSaveClaim={currentClaim ? handleSaveClaim : undefined}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSignOut={handleSignOut}
        />

        {/* Global Error Banner */}
        {globalError && (
          <div className="bg-rose-50 border-b border-rose-200 px-4 py-2 flex items-center justify-between text-xs text-rose-700">
            <div className="flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
              <span>{globalError}</span>
            </div>
            <button
              onClick={() => setGlobalError(null)}
              className="text-rose-500 hover:text-rose-800 font-bold px-2 cursor-pointer"
            >
              &times;
            </button>
          </div>
        )}

        {/* Saving State Banner */}
        {isSavingClaim && (
          <div className="bg-blue-50 border-b border-blue-200 px-4 py-1.5 flex items-center space-x-2 text-xs text-blue-700">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600" />
            <span>Persisting changes to Cloud Firestore...</span>
          </div>
        )}

        <main className="flex-1 overflow-y-auto bg-slate-100/70">
          {isLoadingClaims ? (
            <div className="h-64 flex flex-col items-center justify-center text-slate-400 space-y-3">
              <Loader2 className="w-7 h-7 text-blue-600 animate-spin" />
              <p className="text-xs font-semibold">Synchronizing with Cloud Firestore...</p>
            </div>
          ) : (
            <>
              {activeTab === 'dashboard' && (
                <DashboardView
                  claims={claims}
                  onSelectClaim={handleSelectClaim}
                  onNewClaim={handleCreateNewClaim}
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                />
              )}

              {activeTab === 'claims' && (
                <ClaimsList
                  claims={claims}
                  onSelectClaim={handleSelectClaim}
                  onNewClaim={handleCreateNewClaim}
                  onDeleteClaim={handleDeleteClaim}
                  onDuplicateClaim={handleDuplicateClaim}
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  surveyor={currentUser}
                />
              )}

              {(activeTab === 'claim_detail' || activeTab === 'new_claim') && currentClaim && (
                <ClaimWorkspace
                  claim={currentClaim}
                  onUpdateClaim={handleUpdateCurrentClaim}
                  onSaveClaim={handleSaveClaim}
                  onBackToList={() => setActiveTab('claims')}
                  surveyor={currentUser}
                />
              )}

              {activeTab === 'ai_overview' && (
                <AiOverviewView claims={claims} onSelectClaim={handleSelectClaim} />
              )}

              {activeTab === 'profile' && (
                <SurveyorProfileView
                  profile={currentUser}
                  onSaveProfile={handleSaveProfile}
                />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
