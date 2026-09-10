export type Language = 'en' | 'ar';

export interface Translations {
  // Common / General
  common: {
    appName: string;
    tagline: string;
    proBadge: string;
    loading: string;
    saving: string;
    saved: string;
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    back: string;
    next: string;
    previous: string;
    search: string;
    filter: string;
    all: string;
    export: string;
    print: string;
    downloadPdf: string;
    copy: string;
    copied: string;
    confirm: string;
    yes: string;
    no: string;
    status: string;
    actions: string;
    date: string;
    currency: string;
    reference: string;
    notes: string;
    details: string;
    optional: string;
    required: string;
    success: string;
    error: string;
    notAvailable: string;
    signOut: string;
    view: string;
    refresh: string;
    connected: string;
    language: string;
    english: string;
    arabic: string;
  };

  // Navigation & Layout
  nav: {
    workspaces: string;
    dashboard: string;
    assessments: string;
    newAssessment: string;
    aiCopilot: string;
    aiAssistantBadge: string;
    firmProfile: string;
    professionalControl: string;
    philosophyQuote: string;
    licensedProfile: string;
    saveAssessment: string;
    aiAssistance: string;
    analyzing: string;
  };

  // Dashboard View
  dashboard: {
    title: string;
    subtitle: string;
    totalAssessments: string;
    draftAssessments: string;
    underReview: string;
    assessmentComplete: string;
    reportsGenerated: string;
    recentAssessments: string;
    activeLossAdjustments: string;
    filterAll: string;
    filterDraft: string;
    filterReview: string;
    filterCompleted: string;
    filterReports: string;
    claimNumber: string;
    policyNumber: string;
    insuredName: string;
    vehicleDetails: string;
    lossDate: string;
    preVatAssessed: string;
    netPayableLoss: string;
    noClaimsFound: string;
    noClaimsSubtitle: string;
    createNewAssessment: string;
    averageAssessmentValue: string;
    readyForSettlement: string;
  };

  // Claims List View
  claimsList: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    sortBy: string;
    sortByDate: string;
    sortByAmount: string;
    sortByClaimNo: string;
    filterStatus: string;
    duplicate: string;
    deleteConfirm: string;
    claimReference: string;
    insurer: string;
    insured: string;
    vehiclePlate: string;
    finalAssessedLoss: string;
    statusReportReady: string;
    statusAiReview: string;
    statusSurveyorReview: string;
    statusDraft: string;
    statusAssessmentComplete: string;
    totalItems: string;
  };

  // Claim Workspace / Breadcrumb / Tabs
  workspace: {
    backToDirectory: string;
    tabClaimInfo: string;
    tabVehicleLoss: string;
    tabAssessmentSchedule: string;
    tabAiCopilot: string;
    tabReviewSignoff: string;
    tabReport: string;
    itemsCount: string;
    pendingFlags: string;
    autoSaved: string;
    saveChanges: string;
  };

  // Tab 1: Claim Information
  claimInfo: {
    sectionTitle: string;
    sectionSubtitle: string;
    claimNumberLabel: string;
    claimNumberPlaceholder: string;
    policyNumberLabel: string;
    policyNumberPlaceholder: string;
    insurerLabel: string;
    insuredSectionTitle: string;
    insuredSectionSubtitle: string;
    insuredNameLabel: string;
    insuredNamePlaceholder: string;
    insuredPhoneLabel: string;
    insuredPhonePlaceholder: string;
    insuredEmailLabel: string;
    insuredEmailPlaceholder: string;
    incidentSectionTitle: string;
    incidentSectionSubtitle: string;
    dateOfLossLabel: string;
    timeOfLossLabel: string;
    locationOfLossLabel: string;
    locationOfLossPlaceholder: string;
    causeOfLossLabel: string;
    incidentDescriptionLabel: string;
    incidentDescriptionPlaceholder: string;
  };

  // Tab 2: Vehicle Technical Specs & Loss Details
  vehicleLoss: {
    vehicleSectionTitle: string;
    vehicleSectionSubtitle: string;
    plateNumberLabel: string;
    plateNumberPlaceholder: string;
    makeLabel: string;
    makePlaceholder: string;
    modelLabel: string;
    modelPlaceholder: string;
    yearLabel: string;
    vinLabel: string;
    vinPlaceholder: string;
    engineNumberLabel: string;
    engineNumberPlaceholder: string;
    odometerLabel: string;
    odometerPlaceholder: string;
    valuationLabel: string;
    valuationPlaceholder: string;
    fuelTypeLabel: string;
    vehicleClassLabel: string;
    lossSectionTitle: string;
    lossSectionSubtitle: string;
    policeReportRefLabel: string;
    policeReportRefPlaceholder: string;
    surveyLocationLabel: string;
    surveyLocationPlaceholder: string;
    surveyTypeLabel: string;
    damagedPartsSectionTitle: string;
    damagedPartsSectionSubtitle: string;
    customPartPlaceholder: string;
    addPartTag: string;
    observationsSectionTitle: string;
    observationsSectionSubtitle: string;
    aiDraftObservations: string;
    draftingObservations: string;
    inspectionObservationsLabel: string;
    inspectionObservationsPlaceholder: string;
    surveyorNotesLabel: string;
    surveyorNotesPlaceholder: string;
  };

  // Tab 3: Loss Assessment Table
  assessmentTable: {
    sectionTitle: string;
    sectionSubtitle: string;
    preVatBanner: string;
    addItem: string;
    addPreset: string;
    loadBenchmark: string;
    presetsTitle: string;
    colIndex: string;
    colPartName: string;
    colMaterial: string;
    colDamage: string;
    colDecision: string;
    colQty: string;
    colClaimed: string;
    colAssessedUnit: string;
    colDeprRate: string;
    colNetParts: string;
    colLabour: string;
    colPaint: string;
    colOther: string;
    colVatRate: string;
    colVatAmount: string;
    colAssessedLossPreVat: string;
    colActions: string;
    replace: string;
    repair: string;
    polishAlign: string;
    materialMetal: string;
    materialPlastic: string;
    materialGlass: string;
    materialFibreGlass: string;
    materialRubber: string;
    materialElectronic: string;
    materialMechanical: string;
    materialComposite: string;
    subtotalsLabel: string;
    financialSummaryTitle: string;
    financialSummarySubtitle: string;
    totalNetParts: string;
    totalLabour: string;
    totalPaint: string;
    totalOtherCharges: string;
    totalAssessedLossPreVat: string;
    vatFivePercent: string;
    indicativeRepairCostWithVat: string;
    adjustmentsTitle: string;
    adjustmentsSubtitle: string;
    policyExcessDeductible: string;
    salvageRecovery: string;
    bettermentDeduction: string;
    otherDeductions: string;
    additionalAllowances: string;
    finalRecommendedLossPreVat: string;
    insurerLiability: string;
    indicativeSettlementWithVat: string;
    noItemsMessage: string;
  };

  // Tab 4: AI Copilot & Insights
  aiCopilot: {
    headerTitle: string;
    headerSubtitle: string;
    ruleNotice: string;
    runReviewBtn: string;
    runningReviewBtn: string;
    completenessScore: string;
    scoreSubtitle: string;
    filterAll: string;
    filterPending: string;
    filterReviewRequired: string;
    filterMissingInfo: string;
    filterInconsistency: string;
    filterSuggestions: string;
    acceptInsight: string;
    dismissInsight: string;
    editInsight: string;
    saveEdit: string;
    draftObservationsBtn: string;
    draftReasoningBtn: string;
    draftingObservations: string;
    draftingReasoning: string;
    aiObservationsTitle: string;
    aiReasoningTitle: string;
    applyToReport: string;
    noInsights: string;
    allInsightsResolved: string;
    typeReviewRequired: string;
    typeMissingInfo: string;
    typeInconsistency: string;
    typeDuplicateItem: string;
    typeSuggestedObservation: string;
    severityHigh: string;
    severityMedium: string;
    severityLow: string;
  };

  // Tab 5: Review & Adjuster Sign-Off
  reviewSignoff: {
    headerTitle: string;
    headerSubtitle: string;
    downloadPdfReport: string;
    generatingPdf: string;
    pdfDownloaded: string;
    viewPrintableReport: string;
    openReportView: string;
    auditChecklistTitle: string;
    checklistPartsScheduled: string;
    checklistObservationsRecorded: string;
    checklistVinCaptured: string;
    checklistDepreciationApplied: string;
    declarationTitle: string;
    declarationText: string;
    signedDeclarationNotice: string;
    signDeclarationBtn: string;
    revokeSignatureBtn: string;
    sealBlockTitle: string;
    digitalSealText: string;
    adjusterSignature: string;
    surveyorLicense: string;
    dateOfSignoff: string;
    finalLossSummaryTitle: string;
    statusChangeTitle: string;
    markUnderReview: string;
    markAssessmentComplete: string;
    markReportGenerated: string;
  };

  // Professional Report & PDF View
  report: {
    backToWorkspace: string;
    copySummary: string;
    copiedSummary: string;
    printReport: string;
    downloadPdf: string;
    reportLanguage: string;
    documentTitle: string;
    confidentialNotice: string;
    reportRef: string;
    dateOfReport: string;
    surveyType: string;
    adjusterFirm: string;
    adjusterName: string;
    license: string;
    sectionA: string;
    sectionB: string;
    sectionC: string;
    sectionD: string;
    sectionE: string;
    sectionF: string;
    sectionG: string;
    certificationText: string;
    officialSeal: string;
    preVatBasis: string;
    finalLossRecommendation: string;
    indicativeSettlementVat: string;
  };

  // Surveyor Profile & Settings
  profile: {
    title: string;
    subtitle: string;
    profileSaved: string;
    licenseSectionTitle: string;
    licenseSectionSubtitle: string;
    fullName: string;
    licenseNumber: string;
    adjusterCategory: string;
    firmSectionTitle: string;
    firmSectionSubtitle: string;
    firmName: string;
    address: string;
    email: string;
    phone: string;
    sealSectionTitle: string;
    sealSectionSubtitle: string;
    digitalSealText: string;
    currencyTaxSectionTitle: string;
    currencyTaxSectionSubtitle: string;
    defaultCurrency: string;
    taxName: string;
    taxRate: string;
    saveProfileBtn: string;
  };

  // Authentication Modal
  auth: {
    title: string;
    subtitle: string;
    signInTab: string;
    signUpTab: string;
    googleSignIn: string;
    emailLabel: string;
    passwordLabel: string;
    fullNameLabel: string;
    licenseLabel: string;
    firmNameLabel: string;
    submitSignIn: string;
    submitSignUp: string;
    switchPromptToSignUp: string;
    switchLinkToSignUp: string;
    switchPromptToSignIn: string;
    switchLinkToSignIn: string;
    gccAssessorNotice: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    common: {
      appName: 'VexClaim',
      tagline: 'Intelligence for Every Assessment',
      proBadge: 'PRO',
      loading: 'Loading...',
      saving: 'Saving...',
      saved: 'Saved successfully',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      back: 'Back',
      next: 'Next',
      previous: 'Previous',
      search: 'Search...',
      filter: 'Filter',
      all: 'All',
      export: 'Export',
      print: 'Print',
      downloadPdf: 'Download PDF',
      copy: 'Copy',
      copied: 'Copied',
      confirm: 'Confirm',
      yes: 'Yes',
      no: 'No',
      status: 'Status',
      actions: 'Actions',
      date: 'Date',
      currency: 'Currency',
      reference: 'Ref.',
      notes: 'Notes',
      details: 'Details',
      optional: 'Optional',
      required: 'Required',
      success: 'Success',
      error: 'Error',
      notAvailable: 'N/A',
      signOut: 'Sign Out',
      view: 'View',
      refresh: 'Refresh',
      connected: 'Connected',
      language: 'Language',
      english: 'English',
      arabic: 'العربية',
    },
    nav: {
      workspaces: 'Workspaces',
      dashboard: 'Dashboard',
      assessments: 'Assessments',
      newAssessment: '+ New Assessment',
      aiCopilot: 'AI Copilot',
      aiAssistantBadge: 'Assistant',
      firmProfile: 'Firm Profile & Settings',
      professionalControl: 'Professional Control',
      philosophyQuote: 'AI assists. Professionals decide. All assessments remain under full surveyor authority.',
      licensedProfile: 'Licensed Profile',
      saveAssessment: 'Save Assessment',
      aiAssistance: 'AI Assistance',
      analyzing: 'Analyzing...',
    },
    dashboard: {
      title: 'Motor Loss Assessment Workspace',
      subtitle: 'Licensed UAE & GCC motor insurance claim surveys, itemized loss assessments, and statutory reports.',
      totalAssessments: 'Total Assessments',
      draftAssessments: 'Draft Claims',
      underReview: 'Under Review',
      assessmentComplete: 'Assessment Complete',
      reportsGenerated: 'Reports Signed',
      recentAssessments: 'Recent Assessments & Surveys',
      activeLossAdjustments: 'Active Motor Loss Adjustment Registry',
      filterAll: 'All Assessments',
      filterDraft: 'Drafts',
      filterReview: 'Under Review',
      filterCompleted: 'Completed',
      filterReports: 'Reports Signed',
      claimNumber: 'Claim Reference',
      policyNumber: 'Policy Number',
      insuredName: 'Insured / Claimant',
      vehicleDetails: 'Vehicle Particulars',
      lossDate: 'Date of Loss',
      preVatAssessed: 'Gross Assessed (Pre-VAT)',
      netPayableLoss: 'Final Recommended Loss',
      noClaimsFound: 'No assessments found matching your search.',
      noClaimsSubtitle: 'Create a new assessment or adjust your search filter.',
      createNewAssessment: 'Create New Assessment',
      averageAssessmentValue: 'Average Assessment',
      readyForSettlement: 'Ready for Settlement',
    },
    claimsList: {
      title: 'Motor Claim Assessments Directory',
      subtitle: 'Comprehensive register of all motor insurance surveys, parts assessment schedules, and audit statuses.',
      searchPlaceholder: 'Search by claim #, policy, reg plate, make, or insured...',
      sortBy: 'Sort By',
      sortByDate: 'Date of Loss',
      sortByAmount: 'Assessed Loss (High to Low)',
      sortByClaimNo: 'Claim Reference',
      filterStatus: 'Status Filter',
      duplicate: 'Duplicate',
      deleteConfirm: 'Are you sure you want to delete this assessment? This action cannot be undone.',
      claimReference: 'Claim Ref.',
      insurer: 'Insurer',
      insured: 'Insured',
      vehiclePlate: 'Plate / Reg',
      finalAssessedLoss: 'Final Assessed Loss',
      statusReportReady: 'Report Ready',
      statusAiReview: 'AI Review',
      statusSurveyorReview: 'Surveyor Review',
      statusDraft: 'Draft',
      statusAssessmentComplete: 'Assessment Complete',
      totalItems: 'Items Assessed',
    },
    workspace: {
      backToDirectory: 'Back to claims directory',
      tabClaimInfo: '1. Claim Details',
      tabVehicleLoss: '2. Vehicle & Loss Details',
      tabAssessmentSchedule: '3. Loss Assessment Schedule',
      tabAiCopilot: '4. AI Copilot Review',
      tabReviewSignoff: '5. Adjuster Audit & Sign-off',
      tabReport: 'Loss Assessment Report',
      itemsCount: 'items',
      pendingFlags: 'flags',
      autoSaved: 'Saved',
      saveChanges: 'Save Assessment',
    },
    claimInfo: {
      sectionTitle: 'Policy & Insurance Identification',
      sectionSubtitle: 'Record insurer, policy contract number, and claim reference identifier.',
      claimNumberLabel: 'Claim Number',
      claimNumberPlaceholder: 'e.g. CLM-2026-08491',
      policyNumberLabel: 'Policy Number',
      policyNumberPlaceholder: 'e.g. POL-9821034-01',
      insurerLabel: 'Insurance Company',
      insuredSectionTitle: 'Insured & Claimant Particulars',
      insuredSectionSubtitle: 'Contact details of the vehicle owner / policyholder.',
      insuredNameLabel: 'Insured / Claimant Name',
      insuredNamePlaceholder: 'e.g. Tariq Al-Mansoor',
      insuredPhoneLabel: 'Contact Phone Number',
      insuredPhonePlaceholder: 'e.g. +971 50 123 4567',
      insuredEmailLabel: 'Email Address',
      insuredEmailPlaceholder: 'e.g. claimant@example.ae',
      incidentSectionTitle: 'Incident & Loss Timeline',
      incidentSectionSubtitle: 'Date, time, location, and narrative of the road accident.',
      dateOfLossLabel: 'Date of Loss',
      timeOfLossLabel: 'Time of Accident',
      locationOfLossLabel: 'Location of Accident',
      locationOfLossPlaceholder: 'e.g. Sheikh Zayed Road, Exit 39, Dubai',
      causeOfLossLabel: 'Cause of Loss',
      incidentDescriptionLabel: 'Incident Narrative / Accident Circumstances',
      incidentDescriptionPlaceholder: 'Describe the sequence of events leading to the collision...',
    },
    vehicleLoss: {
      vehicleSectionTitle: 'Vehicle Technical Specifications & Mulkiya Particulars',
      vehicleSectionSubtitle: 'UAE registration plate, chassis number (VIN), manufacturing year, and insured vehicle valuation.',
      plateNumberLabel: 'Plate / Reg Number',
      plateNumberPlaceholder: 'e.g. Dubai A 84920',
      makeLabel: 'Make / Manufacturer',
      makePlaceholder: 'e.g. Toyota, Nissan, BMW',
      modelLabel: 'Model & Variant',
      modelPlaceholder: 'e.g. Land Cruiser VXR, Patrol Safari',
      yearLabel: 'Manufacturing Year',
      vinLabel: 'Chassis Number (VIN)',
      vinPlaceholder: 'e.g. MALC381CLNM084920',
      engineNumberLabel: 'Engine Number',
      engineNumberPlaceholder: 'e.g. D4FAKU882910',
      odometerLabel: 'Odometer Reading (km)',
      odometerPlaceholder: 'e.g. 45,200',
      valuationLabel: 'Sum Insured / Market Valuation',
      valuationPlaceholder: 'e.g. 185,000',
      fuelTypeLabel: 'Fuel Type',
      vehicleClassLabel: 'Vehicle Class',
      lossSectionTitle: 'Survey & Inspection Parameters',
      lossSectionSubtitle: 'Police report reference, survey facility, and date of physical inspection.',
      policeReportRefLabel: 'Police Report Reference No.',
      policeReportRefPlaceholder: 'e.g. DXB-POL-2026-98124',
      surveyLocationLabel: 'Survey Location / Workshop Facility',
      surveyLocationPlaceholder: 'e.g. Al Futtaim Body Centre, Al Quoz, Dubai',
      surveyTypeLabel: 'Survey Type',
      damagedPartsSectionTitle: 'Identified Damaged Assemblies',
      damagedPartsSectionSubtitle: 'Select or add damaged components identified during initial walkaround inspection.',
      customPartPlaceholder: 'Add custom damaged part...',
      addPartTag: 'Add Part',
      observationsSectionTitle: 'Physical Inspection Findings & Engineering Remarks',
      observationsSectionSubtitle: 'Technical observations on damage freshness, impact trajectory, and alignment with accident narrative.',
      aiDraftObservations: 'Draft Observations with AI',
      draftingObservations: 'Generating Findings...',
      inspectionObservationsLabel: 'Physical Inspection Findings',
      inspectionObservationsPlaceholder: 'Detail visible structural damage, panel deformation, paint scratches...',
      surveyorNotesLabel: 'Loss Adjuster Internal Remarks',
      surveyorNotesPlaceholder: 'Internal notes regarding workshop negotiation, parts availability...',
    },
    assessmentTable: {
      sectionTitle: 'Itemized Loss Assessment Schedule (UAE / GCC Standards)',
      sectionSubtitle: 'Assess individual parts replacement vs repair, statutory depreciation, labour hours, and painting costs.',
      preVatBanner: 'Pre-VAT Assessment Standard • 5% VAT calculated on Pre-VAT total for repair cost reference',
      addItem: '+ Add Line Item',
      addPreset: 'Standard GCC Part Presets',
      loadBenchmark: 'Load GCC Total Loss Benchmark',
      presetsTitle: 'Select Pre-Configured Part',
      colIndex: '#',
      colPartName: 'Part Description',
      colMaterial: 'Material',
      colDamage: 'Damage & Nature of Loss',
      colDecision: 'Decision',
      colQty: 'Qty',
      colClaimed: 'Claimed',
      colAssessedUnit: 'Assessed Unit',
      colDeprRate: 'Depr %',
      colNetParts: 'Net Parts',
      colLabour: 'Labour',
      colPaint: 'Paint',
      colOther: 'Other',
      colVatRate: 'VAT Rate',
      colVatAmount: 'VAT (5%)',
      colAssessedLossPreVat: 'Assessed Loss (Pre-VAT)',
      colActions: 'Actions',
      replace: 'Replace',
      repair: 'Repair',
      polishAlign: 'Polish / Align',
      materialMetal: 'Metal',
      materialPlastic: 'Plastic',
      materialGlass: 'Glass',
      materialFibreGlass: 'Fibre Glass',
      materialRubber: 'Rubber',
      materialElectronic: 'Electronic',
      materialMechanical: 'Mechanical',
      materialComposite: 'Composite',
      subtotalsLabel: 'Total Schedule Subtotals',
      financialSummaryTitle: 'Financial Summary Breakdown',
      financialSummarySubtitle: 'Pre-VAT Basis',
      totalNetParts: 'Total Net Parts Cost:',
      totalLabour: 'Total Labour Charges:',
      totalPaint: 'Total Painting Charges:',
      totalOtherCharges: 'Consumables & Other Charges:',
      totalAssessedLossPreVat: 'Total Assessed Loss (Pre-VAT):',
      vatFivePercent: 'VAT @ 5% (Repair Reference):',
      indicativeRepairCostWithVat: 'Indicative Repair Cost (Incl. VAT):',
      adjustmentsTitle: 'Statutory Adjustments & Net Settlement',
      adjustmentsSubtitle: 'Policy Terms & Deductions',
      policyExcessDeductible: 'Less: Policy Excess / Deductible:',
      salvageRecovery: 'Less: Salvage / Wreck Recovery:',
      bettermentDeduction: 'Less: Betterment Deduction:',
      otherDeductions: 'Less: Other Deductions:',
      additionalAllowances: 'Add: Towing & Incident Allowance:',
      finalRecommendedLossPreVat: 'FINAL RECOMMENDED LOSS (PRE-VAT)',
      insurerLiability: 'INSURER LIABILITY',
      indicativeSettlementWithVat: 'Indicative Settlement (Incl. VAT):',
      noItemsMessage: 'No assessment items added yet. Click "+ Add Line Item" or choose from presets to begin.',
    },
    aiCopilot: {
      headerTitle: 'VexClaim AI Assessment Copilot',
      headerSubtitle: 'Continuous loss adjustment intelligence, tariff inconsistency detection, and regulatory rule auditing.',
      ruleNotice: 'Professional Control: AI insights are recommendations only. The licensed loss adjuster retains ultimate assessment authority.',
      runReviewBtn: 'Run AI Audit Review',
      runningReviewBtn: 'Auditing Assessment...',
      completenessScore: 'Documentation Readiness',
      scoreSubtitle: 'Based on GCC survey documentation benchmarks',
      filterAll: 'All Flags',
      filterPending: 'Pending Review',
      filterReviewRequired: 'Review Required',
      filterMissingInfo: 'Missing Info',
      filterInconsistency: 'Inconsistencies',
      filterSuggestions: 'Observations',
      acceptInsight: 'Accept',
      dismissInsight: 'Dismiss',
      editInsight: 'Edit',
      saveEdit: 'Apply Edited Note',
      draftObservationsBtn: 'Draft Survey Observations',
      draftReasoningBtn: 'Draft Assessment Reasoning',
      draftingObservations: 'Drafting Observations...',
      draftingReasoning: 'Drafting Reasoning...',
      aiObservationsTitle: 'Drafted Technical Observations',
      aiReasoningTitle: 'Drafted Assessment Justification',
      applyToReport: 'Apply to Assessment',
      noInsights: 'No AI flags generated. Run AI Audit Review to inspect this assessment.',
      allInsightsResolved: 'All AI review flags have been reviewed and resolved.',
      typeReviewRequired: 'Review Required',
      typeMissingInfo: 'Missing Information',
      typeInconsistency: 'Potential Inconsistency',
      typeDuplicateItem: 'Duplicate Item',
      typeSuggestedObservation: 'Suggested Observation',
      severityHigh: 'High Severity',
      severityMedium: 'Medium Severity',
      severityLow: 'Low Severity',
    },
    reviewSignoff: {
      headerTitle: 'Loss Adjuster Final Loss Evaluation & Audit',
      headerSubtitle: 'Verify all technical vehicle parameters, physical damage observations, parts schedules, and statutory deductions.',
      downloadPdfReport: 'Download PDF Report',
      generatingPdf: 'Generating PDF...',
      pdfDownloaded: 'PDF Downloaded!',
      viewPrintableReport: 'View Full Printable Report',
      openReportView: 'Open Formal Report View',
      auditChecklistTitle: 'Technical Audit Checklist',
      checklistPartsScheduled: 'All damaged parts itemized with replacement vs repair decisions',
      checklistObservationsRecorded: 'Physical inspection findings and cause correlation documented',
      checklistVinCaptured: 'Vehicle registration Mulkiya and chassis VIN verified',
      checklistDepreciationApplied: 'Statutory depreciation applied in accordance with vehicle age',
      declarationTitle: 'Adjuster Certification & Declaration',
      declarationText: 'I hereby certify that this Motor Loss Assessment Report has been prepared following physical inspection and verification of vehicle Mulkiya / registration particulars. The assessment is fair, reasonable, and complies with UAE Insurance Authority / Central Bank of the UAE motor claims standards and GCC unified motor policy guidelines.',
      signedDeclarationNotice: 'Declaration signed and certified by licensed loss adjuster.',
      signDeclarationBtn: 'Sign & Certify Assessment',
      revokeSignatureBtn: 'Revoke Signature',
      sealBlockTitle: 'Official Digital Seal',
      digitalSealText: 'UAE LICENSED LOSS ADJUSTER',
      adjusterSignature: 'Assessor Signature',
      surveyorLicense: 'License Ref',
      dateOfSignoff: 'Sign-off Date',
      finalLossSummaryTitle: 'Final Recommended Loss Summary',
      statusChangeTitle: 'Update Assessment Workflow Status',
      markUnderReview: 'Mark Under Review',
      markAssessmentComplete: 'Mark Assessment Complete',
      markReportGenerated: 'Mark Report Generated',
    },
    report: {
      backToWorkspace: 'Back to Assessment Workspace',
      copySummary: 'Copy Summary',
      copiedSummary: 'Copied Summary',
      printReport: 'Print Report',
      downloadPdf: 'Download PDF',
      reportLanguage: 'Report Language',
      documentTitle: 'MOTOR VEHICLE LOSS ASSESSMENT REPORT',
      confidentialNotice: 'CONFIDENTIAL • ISSUED FOR INSURANCE UNDERWRITING & CLAIMS SETTLEMENT',
      reportRef: 'REF:',
      dateOfReport: 'Date of Report:',
      surveyType: 'Survey Type:',
      adjusterFirm: 'Loss Adjusting Firm',
      adjusterName: 'Loss Adjuster',
      license: 'License:',
      sectionA: 'Section A: Policy & Incident Particulars',
      sectionB: 'Section B: Vehicle Technical Specifications',
      sectionC: 'Section C: Cause of Loss & Physical Damage Observations',
      sectionD: 'Section D: Itemized Loss Assessment Schedule (UAE / GCC Standards)',
      sectionE: 'Section E: Financial Breakdown & Statutory Deductions',
      sectionF: 'Section F: Final Recommended Loss Settlement',
      sectionG: 'Section G: Loss Adjuster Declaration & Signature Block',
      certificationText: 'CERTIFICATION: I hereby declare that this Motor Loss Assessment Report has been prepared following physical inspection and verification of vehicle Mulkiya / registration particulars. The assessment is fair, reasonable, and complies with UAE Insurance Authority / Central Bank of the UAE motor claims standards and GCC unified motor policy guidelines.',
      officialSeal: 'Official UAE Licensed Loss Adjuster Seal',
      preVatBasis: 'Pre-VAT Assessment Standard',
      finalLossRecommendation: 'FINAL RECOMMENDED LOSS (PRE-VAT)',
      indicativeSettlementVat: 'Indicative Settlement (Incl. VAT):',
    },
    profile: {
      title: 'Loss Adjuster Credentials & GCC Practice Profile',
      subtitle: 'Configure your professional Loss Adjuster credentials, UAE/GCC license ref, digital seal, and contact info appearing on official Motor Loss Assessment Reports.',
      profileSaved: 'Profile Saved',
      licenseSectionTitle: 'Loss Adjuster License Particulars',
      licenseSectionSubtitle: 'UAE / GCC Insurance Authority & Central Bank registered motor loss adjuster credentials.',
      fullName: 'Adjuster Full Name',
      licenseNumber: 'License / Registration Number',
      adjusterCategory: 'Adjuster Category',
      firmSectionTitle: 'Firm & Corporate Details',
      firmSectionSubtitle: 'Survey & loss adjusting firm trading name, official corporate address, and contacts.',
      firmName: 'Surveying Firm / Practice Name',
      address: 'Office Address',
      email: 'Official Contact Email',
      phone: 'Contact Phone Number',
      sealSectionTitle: 'Digital Seal & Stamp Customization',
      sealSectionSubtitle: 'Official seal text stamped onto verified assessment reports and sign-offs.',
      digitalSealText: 'Seal Header / Badge Text',
      currencyTaxSectionTitle: 'Default Currency & Statutory Tax',
      currencyTaxSectionSubtitle: 'Regional currency format and standard VAT applied to loss assessments.',
      defaultCurrency: 'Default Practice Currency',
      taxName: 'Tax Regime Name',
      taxRate: 'Standard VAT Rate (%)',
      saveProfileBtn: 'Save Adjuster Profile',
    },
    auth: {
      title: 'VexClaim Assessment Workspace',
      subtitle: 'Licensed motor insurance loss adjustment, AI copilot auditing, and unified GCC reports.',
      signInTab: 'Sign In',
      signUpTab: 'Register Practice',
      googleSignIn: 'Sign in with Google',
      emailLabel: 'Email Address',
      passwordLabel: 'Password',
      fullNameLabel: 'Adjuster Full Name',
      licenseLabel: 'License / Registration Number',
      firmNameLabel: 'Survey / Loss Adjusting Firm Name',
      submitSignIn: 'Sign In to Workspace',
      submitSignUp: 'Register Adjuster Profile',
      switchPromptToSignUp: "Don't have an adjuster profile?",
      switchLinkToSignUp: 'Register now',
      switchPromptToSignIn: 'Already registered?',
      switchLinkToSignIn: 'Sign in',
      gccAssessorNotice: 'GCC licensed motor survey workspace. Authenticated access ensures compliance with insurance authority data security requirements.',
    },
  },

  ar: {
    common: {
      appName: 'فيكس كليم',
      tagline: 'الذكاء الاصطناعي لتقييم ومعاينة الأضرار التأمينية',
      proBadge: 'النسخة المهنية',
      loading: 'جاري التحميل...',
      saving: 'جاري الحفظ...',
      saved: 'تم الحفظ بنجاح',
      save: 'حفظ',
      cancel: 'إلغاء',
      delete: 'حذف',
      edit: 'تعديل',
      back: 'رجوع',
      next: 'التالي',
      previous: 'السابق',
      search: 'بحث...',
      filter: 'تصفية',
      all: 'الكل',
      export: 'تصدير',
      print: 'طباعة',
      downloadPdf: 'تحميل التقرير (PDF)',
      copy: 'نسخ',
      copied: 'تم النسخ',
      confirm: 'تأكيد',
      yes: 'نعم',
      no: 'لا',
      status: 'الحالة',
      actions: 'الإجراءات',
      date: 'التاريخ',
      currency: 'العملة',
      reference: 'المرجع',
      notes: 'ملاحظات',
      details: 'التفاصيل',
      optional: 'اختياري',
      required: 'إلزامي',
      success: 'تم بنجاح',
      error: 'خطأ',
      notAvailable: 'غير متوفر',
      signOut: 'تسجيل الخروج',
      view: 'عرض',
      refresh: 'تحديث',
      connected: 'متصل',
      language: 'اللغة',
      english: 'English',
      arabic: 'العربية',
    },
    nav: {
      workspaces: 'مساحات العمل',
      dashboard: 'لوحة التحكم',
      assessments: 'المطالبات والتقييمات',
      newAssessment: '+ مطالبة جديدة',
      aiCopilot: 'المساعد الذكي للمعاين',
      aiAssistantBadge: 'المساعد',
      firmProfile: 'بيانات خبير المعاينة والإعدادات',
      professionalControl: 'التحكم المهني الكامل',
      philosophyQuote: 'الذكاء الاصطناعي يقدم التوصيات، والمعاين المهني يقرر ويعتمد كافة التقديرات.',
      licensedProfile: 'الملف المهني المعتمد',
      saveAssessment: 'حفظ التقييم',
      aiAssistance: 'فحص الذكاء الاصطناعي',
      analyzing: 'جاري الفحص والتحليل...',
    },
    dashboard: {
      title: 'منظومة معاينة وتقدير أضرار المركبات',
      subtitle: 'إدارة وتدقيق مطالبات تأمين المركبات وفق معايير هيئة التأمين ومصرف الإمارات المركزي ولوائح دول الخليج.',
      totalAssessments: 'إجمالي المطالبات',
      draftAssessments: 'مطالبات قيد الإنشاء',
      underReview: 'قيد المراجعة والمعاينة',
      assessmentComplete: 'اكتمل التقدير الفني',
      reportsGenerated: 'تقارير معتمدة وموقعة',
      recentAssessments: 'أحدث المعاينات والمطالبات',
      activeLossAdjustments: 'سجل معاينات وتقييم الخسائر النشطة',
      filterAll: 'كافة المطالبات',
      filterDraft: 'المسودات',
      filterReview: 'قيد المعاينة والمراجعة',
      filterCompleted: 'المكتملة',
      filterReports: 'التقارير المعتمدة',
      claimNumber: 'رقم المطالبة',
      policyNumber: 'رقم وثيقة التأمين',
      insuredName: 'المؤمّن له / المطالب',
      vehicleDetails: 'بيانات المركبة',
      lossDate: 'تاريخ وقوع الحادث',
      preVatAssessed: 'إجمالي التقدير (قبل الضريبة)',
      netPayableLoss: 'مبلغ التعويض النهائي الموصى به',
      noClaimsFound: 'لم يتم العثور على مطالبات مطابقة لمعايير البحث.',
      noClaimsSubtitle: 'يمكنك إنشاء مطالبة جديدة أو تعديل نص البحث.',
      createNewAssessment: 'إنشاء مطالبة جديدة',
      averageAssessmentValue: 'متوسط قيمة التقدير',
      readyForSettlement: 'جاهزة للتسوية والاعتماد',
    },
    claimsList: {
      title: 'سجل مطالبات ومعاينات المركبات',
      subtitle: 'دليل شامل لكافة معاينات أضرار المركبات وجداول تقدير قطع الغيار وتدقيق نسب الاستهلاك.',
      searchPlaceholder: 'بحث برقم المطالبة، الوثيقة، اللوحة، الصانع، أو المؤمّن له...',
      sortBy: 'ترتيب حسب',
      sortByDate: 'تاريخ الحادث',
      sortByAmount: 'قيمة الخسارة (من الأعلى للأدنى)',
      sortByClaimNo: 'رقم المطالبة',
      filterStatus: 'تصفية حسب الحالة',
      duplicate: 'تكرار المطالبة',
      deleteConfirm: 'هل أنت متأكد من رغبتك في حذف هذا التقييم؟ لا يمكن التراجع عن هذا الإجراء.',
      claimReference: 'رقم المطالبة',
      insurer: 'شركة التأمين',
      insured: 'المؤمّن له',
      vehiclePlate: 'رقم اللوحة / التسجيل',
      finalAssessedLoss: 'الخسارة النهائية المقدرة',
      statusReportReady: 'التقرير جاهز',
      statusAiReview: 'مراجعة الذكاء الاصطناعي',
      statusSurveyorReview: 'مراجعة المعاين',
      statusDraft: 'مسودة',
      statusAssessmentComplete: 'اكتمل التقدير',
      totalItems: 'بنود التقييم',
    },
    workspace: {
      backToDirectory: 'العودة إلى سجل المطالبات',
      tabClaimInfo: '١. بيانات المطالبة والوثيقة',
      tabVehicleLoss: '٢. بيانات المركبة والحادث',
      tabAssessmentSchedule: '٣. جدول تقدير الخسائر وقطع الغيار',
      tabAiCopilot: '٤. تدقيق المساعد الذكي',
      tabReviewSignoff: '٥. التدقيق النهائي والاعتماد',
      tabReport: 'تقرير تقدير الخسارة النهائي',
      itemsCount: 'بند',
      pendingFlags: 'تنبيهات',
      autoSaved: 'تم الحفظ',
      saveChanges: 'حفظ التقييم',
    },
    claimInfo: {
      sectionTitle: 'بيانات وثيقة التأمين والمطالبة',
      sectionSubtitle: 'تسجيل شركة التأمين، رقم وثيقة التأمين، والمرجع المعتمد للمطالبة.',
      claimNumberLabel: 'رقم المطالبة',
      claimNumberPlaceholder: 'مثال: CLM-2026-08491',
      policyNumberLabel: 'رقم وثيقة التأمين',
      policyNumberPlaceholder: 'مثال: POL-9821034-01',
      insurerLabel: 'شركة التأمين',
      insuredSectionTitle: 'بيانات المؤمّن له / المطالب',
      insuredSectionSubtitle: 'معلومات الاتصال الخاصة بمالك المركبة أو صاحب المطالبة.',
      insuredNameLabel: 'اسم المؤمّن له / المطالب',
      insuredNamePlaceholder: 'مثال: طارق المنصور',
      insuredPhoneLabel: 'رقم هاتف الاتصال',
      insuredPhonePlaceholder: 'مثال: 971501234567+',
      insuredEmailLabel: 'البريد الإلكتروني',
      insuredEmailPlaceholder: 'مثال: claimant@example.ae',
      incidentSectionTitle: 'بيانات وتوقيت وقوع الحادث',
      incidentSectionSubtitle: 'تاريخ وتوقيت وموقع الحادث والوصف الفني لملابساته.',
      dateOfLossLabel: 'تاريخ وقوع الحادث',
      timeOfLossLabel: 'وقت وقوع الحادث',
      locationOfLossLabel: 'مكان وقوع الحادث',
      locationOfLossPlaceholder: 'مثال: شارع الشيخ زايد، مخرج 39، دبي',
      causeOfLossLabel: 'سبب الحادث / الخسارة',
      incidentDescriptionLabel: 'تفاصيل وظروف وقوع الحادث',
      incidentDescriptionPlaceholder: 'اكتب وصفاً مفصلاً لتسلسل وقائع الحادث والتصادم...',
    },
    vehicleLoss: {
      vehicleSectionTitle: 'المواصفات الفنية للمركبة وبيانات الملكية',
      vehicleSectionSubtitle: 'رقم اللوحة، رقم الشاسيه (الهيكل)، سنة الصنع، والقيمة التأمينية للمركبة.',
      plateNumberLabel: 'رقم اللوحة / التسجيل',
      plateNumberPlaceholder: 'مثال: دبي A 84920',
      makeLabel: 'الشركة الصانعة',
      makePlaceholder: 'مثال: تويوتا، نيسان، بي إم دبليو',
      modelLabel: 'الموديل والفئة',
      modelPlaceholder: 'مثال: لاندكروزر VXR، باترول سفاري',
      yearLabel: 'سنة الصنع',
      vinLabel: 'رقم الشاسيه / الهيكل (VIN)',
      vinPlaceholder: 'مثال: MALC381CLNM084920',
      engineNumberLabel: 'رقم المحرك',
      engineNumberPlaceholder: 'مثال: D4FAKU882910',
      odometerLabel: 'قراءة عداد المسافات (كم)',
      odometerPlaceholder: 'مثال: 45,200',
      valuationLabel: 'القيمة التأمينية / القيمة السوقية',
      valuationPlaceholder: 'مثال: 185,000',
      fuelTypeLabel: 'نوع الوقود',
      vehicleClassLabel: 'فئة المركبة',
      lossSectionTitle: 'محددات المعاينة والفحص الفني',
      lossSectionSubtitle: 'رقم تقرير الشرطة، ورشة الإصلاح المعتمدة، وتاريخ المعاينة الميدانية.',
      policeReportRefLabel: 'رقم تقرير الشرطة',
      policeReportRefPlaceholder: 'مثال: DXB-POL-2026-98124',
      surveyLocationLabel: 'مكان المعاينة / ورشة الإصلاح',
      surveyLocationPlaceholder: 'مثال: مركز الفطيم لإصلاح الهياكل، القوز، دبي',
      surveyTypeLabel: 'نوع المعاينة',
      damagedPartsSectionTitle: 'الأجزاء والقطع المتضررة المرصودة',
      damagedPartsSectionSubtitle: 'تحديد القطع والمجموعات المتضررة أثناء المعاينة والفحص الظاهري.',
      customPartPlaceholder: 'إضافة قطعة متضررة...',
      addPartTag: 'إضافة قطعة',
      observationsSectionTitle: 'نتائج المعاينة الفنية والملاحظات الهندسية',
      observationsSectionSubtitle: 'ملاحظات الخبير حول حداثة الأضرار، اتجاه التصادم، وتوافقها مع وصف الحادث.',
      aiDraftObservations: 'صياغة الملاحظات بالذكاء الاصطناعي',
      draftingObservations: 'جاري صياغة الملاحظات...',
      inspectionObservationsLabel: 'نتائج المعاينة والفحص الميداني',
      inspectionObservationsPlaceholder: 'اذكر بالتفصيل الأضرار الهيكلية، انبعاج الألواح، تشققات الطلاء...',
      surveyorNotesLabel: 'ملاحظات المعاين الداخلية',
      surveyorNotesPlaceholder: 'ملاحظات فنية حول التفاوض مع الورشة وتوفر قطع الغيار...',
    },
    assessmentTable: {
      sectionTitle: 'جدول تقدير الخسائر وقطع الغيار (المعايير المعتمدة بدول الخليج)',
      sectionSubtitle: 'تقدير استبدال مقابل إصلاح القطع، نسب الاستهلاك النظامية، أجور اليد العاملة، وتكاليف الدهان.',
      preVatBanner: 'معيار التقدير قبل الضريبة • تحتسب ضريبة القيمة المضافة بنسبة 5% كمرجع لتكلفة الإصلاح',
      addItem: '+ إضافة بند تقييم',
      addPreset: 'نماذج القطع الشائعة بدول الخليج',
      loadBenchmark: 'تحميل معيار الخسارة الكلية المعتمد',
      presetsTitle: 'اختر قطعة محددة مسبقاً',
      colIndex: 'م',
      colPartName: 'بيان القطعة / الجزء المتضرر',
      colMaterial: 'نوع المادة',
      colDamage: 'طبيعة الضرر ومعاينة الخسارة',
      colDecision: 'قرار الإصلاح',
      colQty: 'الكمية',
      colClaimed: 'المطالب به',
      colAssessedUnit: 'المقدر للوحدة',
      colDeprRate: 'نسبة الاستهلاك',
      colNetParts: 'صافي القطع',
      colLabour: 'أجور اليد العاملة',
      colPaint: 'تكلفة الدهان',
      colOther: 'مصروفات أخرى',
      colVatRate: 'نسبة الضريبة',
      colVatAmount: 'الضريبة (5%)',
      colAssessedLossPreVat: 'الخسارة المقدرة (قبل الضريبة)',
      colActions: 'الإجراءات',
      replace: 'استبدال',
      repair: 'إصلاح',
      polishAlign: 'تعديل / تلميع',
      materialMetal: 'معدن',
      materialPlastic: 'بلاستيك',
      materialGlass: 'زجاج',
      materialFibreGlass: 'ألياف زجاجية',
      materialRubber: 'مطاط',
      materialElectronic: 'إلكتروني',
      materialMechanical: 'ميكانيكي',
      materialComposite: 'مركب',
      subtotalsLabel: 'إجمالي بنود المقايسة والجدول',
      financialSummaryTitle: 'ملخص الحسابات المالية',
      financialSummarySubtitle: 'الأساس قبل احتساب الضريبة',
      totalNetParts: 'إجمالي صافي قطع الغيار:',
      totalLabour: 'إجمالي أجور الإصلاح واليد العاملة:',
      totalPaint: 'إجمالي تكاليف الدهان والمواد:',
      totalOtherCharges: 'المستهلكات والمصروفات الأخرى:',
      totalAssessedLossPreVat: 'إجمالي الخسارة المقدرة (قبل الضريبة):',
      vatFivePercent: 'ضريبة القيمة المضافة 5% (مرجع الإصلاح):',
      indicativeRepairCostWithVat: 'إجمالي تكلفة الإصلاح التقديرية (شامل الضريبة):',
      adjustmentsTitle: 'الاستقطاعات النظامية وصافي التسوية',
      adjustmentsSubtitle: 'شروط الوثيقة والخصومات المقررة',
      policyExcessDeductible: 'يخصم: مبلغ التحمل التأميني (الخصم):',
      salvageRecovery: 'يخصم: قيمة الحطام المسترد (الإنقاذ):',
      bettermentDeduction: 'يخصم: تحسين القيمة:',
      otherDeductions: 'يخصم: استقطاعات أخرى:',
      additionalAllowances: 'يضاف: أجور السحب والقطر ونفقات الطوارئ:',
      finalRecommendedLossPreVat: 'مبلغ التعويض النهائي الموصى به (قبل الضريبة)',
      insurerLiability: 'مسؤولية شركة التأمين',
      indicativeSettlementWithVat: 'مبلغ التسوية الإرشادي (شامل الضريبة):',
      noItemsMessage: 'لم يتم إضافة بنود تقييم بعد. انقر فوق "+ إضافة بند تقييم" أو اختر من النماذج الجاهزة للبدء.',
    },
    aiCopilot: {
      headerTitle: 'المساعد الذكي لتدقيق تقييم الخسائر',
      headerSubtitle: 'تدقيق آلي متواصل لجداول التقدير، واكتشاف الفروقات في التسعير والاستهلاك، ومطابقة اللوائح التأمينية.',
      ruleNotice: 'مبدأ التحكم المهني: تنبيهات وتوصيات الذكاء الاصطناعي استرشادية، ويبقى خبير المعاينة صاحب القرار والمسؤولية الكاملة.',
      runReviewBtn: 'بدء التدقيق والفحص بالذكاء الاصطناعي',
      runningReviewBtn: 'جاري فحص وتدقيق التقييم...',
      completenessScore: 'نسبة اكتمال المستندات والمعاينة',
      scoreSubtitle: 'وفق متطلبات ومعايير المعاينة الفنية بدول الخليج',
      filterAll: 'كافة التنبيهات',
      filterPending: 'بانتظار المراجعة',
      filterReviewRequired: 'يتطلب مراجعة',
      filterMissingInfo: 'بيانات ناقصة',
      filterInconsistency: 'عدم اتساق في التسعير',
      filterSuggestions: 'الملاحظات الفنية',
      acceptInsight: 'اعتماد',
      dismissInsight: 'تجاهل',
      editInsight: 'تعديل',
      saveEdit: 'تطبيق الملاحظة المعدلة',
      draftObservationsBtn: 'صياغة ملاحظات المعاينة الفنية',
      draftReasoningBtn: 'صياغة المبررات والأسباب الهندسية',
      draftingObservations: 'جاري صياغة الملاحظات...',
      draftingReasoning: 'جاري صياغة المبررات...',
      aiObservationsTitle: 'ملاحظات المعاينة المقترحة',
      aiReasoningTitle: 'مبررات تقدير الخسارة والاستهلاك المقترحة',
      applyToReport: 'تطبيق في التقرير',
      noInsights: 'لا توجد تنبيهات ذكية حالياً. انقر على زر فحص التقييم لبدء التدقيق.',
      allInsightsResolved: 'تم تدقيق وحل كافة التنبيهات المقترحة بنجاح.',
      typeReviewRequired: 'يتطلب مراجعة وتدقيق',
      typeMissingInfo: 'بيانات ومستندات ناقصة',
      typeInconsistency: 'عدم اتساق في نسب الاستهلاك أو الأسعار',
      typeDuplicateItem: 'بند مكرر في الجدول',
      typeSuggestedObservation: 'ملاحظة فنية مقترحة',
      severityHigh: 'أهمية عالية',
      severityMedium: 'أهمية متوسطة',
      severityLow: 'أهمية منخفضة',
    },
    reviewSignoff: {
      headerTitle: 'التدقيق النهائي واعتماد خبير المعاينة',
      headerSubtitle: 'التحقق من كافة المواصفات الفنية للمركبة، أضرار الحادث، جداول تقدير القطع، والاستقطاعات النظامية.',
      downloadPdfReport: 'تحميل تقرير التقييم (PDF)',
      generatingPdf: 'جاري تجهيز ملف PDF...',
      pdfDownloaded: 'تم تحميل التقرير بنجاح!',
      viewPrintableReport: 'عرض التقرير النهائي القابل للطباعة',
      openReportView: 'فتح نموذج التقرير الرسمي',
      auditChecklistTitle: 'قائمة التدقيق الفني النظامية',
      checklistPartsScheduled: 'كافة القطع المتضررة مجدولة ومبين قرار الإصلاح مقابل الاستبدال',
      checklistObservationsRecorded: 'تسجيل نتائج المعاينة الفنية ومطابقتها لملابسات الحادث',
      checklistVinCaptured: 'التحقق من رقم لوحة المركبة (الملكية) ورقم الشاسيه (VIN)',
      checklistDepreciationApplied: 'تطبيق نسب الاستهلاك النظامية وفقاً لعمر المركبة ونوع المادة',
      declarationTitle: 'إقرار وتعهد خبير المعاينة المعتمد',
      declarationText: 'أقر أنا خبير المعاينة وتقدير الأضرار بأن هذا التقرير قد أُعد بعد إجراء المعاينة الميدانية الفعلية والتحقق من رخصة المركبة (الملكية) ورقم الشاسيه، وأن التقديرات الموضحة عادلة ومطابقة لتعليمات هيئة التأمين ومصرف الإمارات المركزي ووثيقة التأمين الموحدة لدول مجلس التعاون الخليجي.',
      signedDeclarationNotice: 'تم التوقيع والاعتماد إلكترونياً من خبير المعاينة المرخص.',
      signDeclarationBtn: 'التوقيع واعتماد التقييم رسمياً',
      revokeSignatureBtn: 'إلغاء التوقيع والاعتماد',
      sealBlockTitle: 'الختم الرقمي المعتمد',
      digitalSealText: 'معاين خسائر مرخص - دولة الإمارات',
      adjusterSignature: 'توقيع خبير المعاينة',
      surveyorLicense: 'رقم القيد / الترخيص',
      dateOfSignoff: 'تاريخ الاعتماد والتوقيع',
      finalLossSummaryTitle: 'ملخص التعويض المالي الموصى به',
      statusChangeTitle: 'تحديث مرحلة سير المطالبة',
      markUnderReview: 'تعيين كـ قيد المراجعة',
      markAssessmentComplete: 'تعيين كـ اكتمل التقدير',
      markReportGenerated: 'تعيين كـ تم إصدار التقرير',
    },
    report: {
      backToWorkspace: 'العودة إلى مساحة عمل التقييم',
      copySummary: 'نسخ ملخص التقرير',
      copiedSummary: 'تم نسخ الملخص',
      printReport: 'طباعة التقرير',
      downloadPdf: 'تحميل التقرير (PDF)',
      reportLanguage: 'لغة التقرير',
      documentTitle: 'تقرير معاينة وتقدير أضرار مركبة',
      confidentialNotice: 'سري • صادر لأغراض الاكتتاب وتسوية مطالبات التأمين',
      reportRef: 'المرجع:',
      dateOfReport: 'تاريخ التقرير:',
      surveyType: 'نوع المعاينة:',
      adjusterFirm: 'مكتب / شركة معاينة الخسائر',
      adjusterName: 'خبير المعاينة والتقدير',
      license: 'رقم الترخيص:',
      sectionA: 'القسم أ: بيانات وثيقة التأمين والحادث',
      sectionB: 'القسم ب: المواصفات الفنية للمركبة',
      sectionC: 'القسم ج: أسباب الحادث ومعاينة الأضرار الظاهرية',
      sectionD: 'القسم د: جدول تقدير الخسائر وقطع الغيار (معايير الإمارات ودول الخليج)',
      sectionE: 'القسم هـ: ملخص الحسابات والاستقطاعات النظامية',
      sectionF: 'القسم و: التسوية النهائية المقترحة ومسؤولية شركة التأمين',
      sectionG: 'القسم ز: إقرار واعتماد خبير المعاينة والختم الرسمي',
      certificationText: 'إقرار: أقر بأن هذا التقرير تم إعداده بناءً على المعاينة الميدانية الفعلية والتحقق من بيانات الملكية ورقم الهيكل. التقديرات الواردة فيه عادلة ومطابقة للأنظمة والقواعد الصادرة عن هيئة التأمين ومصرف الإمارات المركزي ووثيقة التأمين الموحدة لدول الخليج.',
      officialSeal: 'الختم الرسمي لخبير المعاينة المرخص بالدولة',
      preVatBasis: 'معيار التقدير قبل الضريبة',
      finalLossRecommendation: 'مبلغ التعويض النهائي الموصى به (قبل الضريبة)',
      indicativeSettlementVat: 'مبلغ التسوية الإرشادي (شامل الضريبة):',
    },
    profile: {
      title: 'بيانات خبير المعاينة والترخيص المهني',
      subtitle: 'تعديل بيانات القيد والترخيص في دولة الإمارات ودول الخليج، والختم الرقمي المعتمد، ومعلومات التواصل الظاهرة على التقارير الرسمية.',
      profileSaved: 'تم حفظ البيانات بنجاح',
      licenseSectionTitle: 'بيانات الترخيص المهني لخبير المعاينة',
      licenseSectionSubtitle: 'بيانات القيد والتسجيل لدى مصرف الإمارات المركزي وهيئة التأمين وجهات الترخيص الخليجية.',
      fullName: 'اسم خبير المعاينة بالكامل',
      licenseNumber: 'رقم القيد / الترخيص المهني',
      adjusterCategory: 'الفئة المهنية للمعاينة',
      firmSectionTitle: 'بيانات مكتب / شركة المعاينة',
      firmSectionSubtitle: 'الاسم التجاري لمكتب المعاينة، العنوان المعتمد، وأرقام التواصل الرسمية.',
      firmName: 'اسم مكتب / شركة المعاينة',
      address: 'العنوان الرسمي للمكتب',
      email: 'البريد الإلكتروني المعتمد',
      phone: 'رقم الهاتف المعتمد',
      sealSectionTitle: 'تخصيص الختم الرقمي والاعتماد',
      sealSectionSubtitle: 'النص الظاهر داخل الختم الرقمي على التقارير المعتمدة.',
      digitalSealText: 'نص ترويسة الختم الرقمي',
      currencyTaxSectionTitle: 'العملة الافتراضية وضريبة القيمة المضافة',
      currencyTaxSectionSubtitle: 'العملة المعتمدة ونسبة ضريبة القيمة المضافة المطبقة على جداول التقدير.',
      defaultCurrency: 'العملة الافتراضية للمكتب',
      taxName: 'مسمى الضريبة النظامية',
      taxRate: 'نسبة ضريبة القيمة المضافة (%)',
      saveProfileBtn: 'حفظ بيانات الخبير والملف المهني',
    },
    auth: {
      title: 'منظومة فيكس كليم لتقدير أضرار التأمين',
      subtitle: 'المنصة المتكاملة لمعاينة وتدقيق مطالبات المركبات بمساعدة الذكاء الاصطناعي وفق المعايير الخليجية.',
      signInTab: 'تسجيل الدخول',
      signUpTab: 'تسجيل حساب جديد',
      googleSignIn: 'الدخول بواسطة حساب Google',
      emailLabel: 'البريد الإلكتروني المهني',
      passwordLabel: 'كلمة المرور',
      fullNameLabel: 'اسم المعاين بالكامل',
      licenseLabel: 'رقم الترخيص / القيد المهني',
      firmNameLabel: 'اسم مكتب أو شركة المعاينة',
      submitSignIn: 'تسجيل الدخول إلى مساحة العمل',
      submitSignUp: 'تسجيل واعتماد حساب المعاين',
      switchPromptToSignUp: 'ليس لديك حساب خبير معاينة؟',
      switchLinkToSignUp: 'سجل الآن',
      switchPromptToSignIn: 'لديك حساب بالفعل؟',
      switchLinkToSignIn: 'تسجيل الدخول',
      gccAssessorNotice: 'مساحة عمل مخصصة لخبراء معاينة تأمين المركبات المرخصين بدول الخليج، لضمان الامتثال لمتطلبات حماية بيانات التأمين.',
    },
  },
};
