export type AssessmentStatus =
  | 'draft'
  | 'under_review'
  | 'assessment_complete'
  | 'report_generated'
  | 'closed'
  // Legacy aliases
  | 'in_assessment'
  | 'ai_review'
  | 'approved'
  | 'completed';

export type ClaimStatus = AssessmentStatus;

export type CurrencyCode = 'AED' | 'SAR' | 'QAR' | 'KWD' | 'BHD' | 'OMR' | 'USD';

export type AssessmentCategory =
  | 'Parts'
  | 'Labour'
  | 'Paint & Materials'
  | 'Towing'
  | 'Recovery Charges'
  | 'Other Charges'
  | 'Additional Charges'
  | string;

export type PartMaterial =
  | 'Plastic'
  | 'Metal'
  | 'Glass'
  | 'Fibre Glass'
  | 'Rubber'
  | 'Electronic'
  | 'Mechanical'
  | 'Composite'
  | 'None';

export type RepairDecision = 'Replace' | 'Repair' | 'Polish/Align';

export interface AssessmentItem {
  id: string;
  category?: AssessmentCategory;
  item?: string;
  partName: string; // Assessment Item name / Part description
  claimedAmount: number;
  assessedAmount: number;
  notes?: string;
  
  // Extended fields
  material?: PartMaterial;
  damage?: string;
  decision?: RepairDecision;
  quantity?: number;
  assessedUnitPrice?: number;
  depreciationPercentage?: number; // 0 - 100
  depreciationAmount?: number;
  netPartsCost?: number;
  labourCost?: number;
  paintCost?: number;
  otherCharges?: number;
  isTaxable?: boolean;
  vatRate?: number;
  vatAmount?: number;
  gstRate?: number;
  gstAmount?: number;
  finalAssessedAmount?: number;
}

export interface FinancialAdjustments {
  policyDeductible: number; // Policy Excess / Deductible
  salvageValue: number;
  betterment: number;
  otherDeduction: number;
  otherDeductionNotes?: string;
  otherAddition: number;
  otherAdditionNotes?: string;
}

export interface AssessmentTotals {
  totalClaimedAmount: number;
  totalAssessedAmount?: number;
  vatRate?: number;
  vatAmount?: number;
  vatEnabled?: boolean;
  finalAssessedAmount?: number;
}

export interface FinancialSummary extends AssessmentTotals {
  totalClaimedAmount: number;
  totalAssessedPartsGross: number;
  totalDepreciation: number;
  totalNetParts: number;
  totalLabour: number;
  totalPaint: number;
  totalOtherCharges: number;
  totalTaxableAmount?: number;
  totalVat: number;
  totalGst?: number;
  grossAssessment: number;
  preVatAssessedLoss?: number;
  totalRepairCostIncludingTax?: number;
  indicativeTotalWithVat?: number;
  finalRecommendedLoss: number;
  finalRecommendedLossWithVat?: number;
}

export interface VehicleDetails {
  registrationNumber: string; // Registration Number
  make: string; // Vehicle Make
  model: string; // Vehicle Model
  variant?: string; // Vehicle Variant
  year: number; // Manufacturing Year
  vin: string; // VIN / Chassis Number
  engineNumber?: string; // Engine Number
  vehicleMileage?: number; // Vehicle Mileage (km)
  odometerReading?: number;
  vehicleValue?: number; // Sum Insured / Market Value
  fuelType?: string;
  color?: string;
  vehicleClass?: string;
  plateEmirateOrState?: string;
}

export interface DriverDetails {
  driverName: string; // Driver Name
  drivingLicenseNumber: string; // Driving License Number
  licenseExpiryDate?: string; // License Expiry Date
  driverContactNumber?: string; // Driver Contact Number
  relationshipToInsured?: string;
  licenseIssueDate?: string;
}

export interface LossDetails {
  dateOfLoss?: string; // Date of Accident / Loss
  timeOfLoss?: string; // Time of Loss
  location?: string; // Location
  accidentDescription?: string; // Accident Description
  causeOfLoss?: string; // Cause of Loss
  damageDescription?: string; // Damage Description
  policeReportRef?: string; // Police Report Reference Number
  
  // Inspection and survey fields
  inspectionDate?: string;
  surveyLocation?: string;
  surveyType?: string;
  workshopContact?: string;
  inspectionObservations?: string;
  damagedPartsList?: string[];
  damagedPartsIdentified?: string[];
  surveyorNotes?: string;
}

export interface ProfessionalFindings {
  surveyorFindings: string;
  assessmentNotes: string;
  recommendations: string;
  professionalRemarks: string;
}

export type AiInsightType =
  | 'review_required'
  | 'missing_info'
  | 'inconsistency'
  | 'suggested_observation'
  | 'duplicate_item'
  | 'reasoning';

export type AiInsightSeverity = 'low' | 'medium' | 'high';

export interface AiInsight {
  id: string;
  type: AiInsightType;
  severity: AiInsightSeverity;
  title: string;
  description: string;
  targetField?: string;
  targetItemId?: string;
  suggestedValue?: any;
  status: 'pending' | 'accepted' | 'edited' | 'dismissed';
  createdAt: string;
}

export interface Organization {
  id: string;
  name: string;
  ownerId: string;
  createdAt?: any;
  updatedAt?: any;
}

export interface Claim {
  id: string;
  claimNumber: string; // Claim Number
  policyNumber: string; // Policy Number
  insurer: string; // Insurance Company
  insuredName: string; // Insured / Claimant Name
  insuredPhone?: string;
  insuredEmail?: string;
  dateOfLoss: string; // Date of Loss
  timeOfLoss?: string; // Time of Loss
  dateReported?: string; // Date Reported
  locationOfLoss: string; // Location of Loss
  causeOfLoss: string; // Cause of Loss
  incidentDescription: string; // Claim Description
  
  status: AssessmentStatus;
  currency?: CurrencyCode;
  taxEnabled?: boolean;
  taxName?: string;
  taxRate?: number;
  userId?: string;
  organizationId?: string;
  
  vehicle: VehicleDetails;
  driver?: DriverDetails;
  loss: LossDetails;
  assessmentItems: AssessmentItem[];
  adjustments: FinancialAdjustments;
  summary: FinancialSummary;
  
  // Professional Findings
  findings?: string; // Surveyor Findings
  assessmentNotes?: string; // Assessment Notes
  recommendations?: string; // Recommendations
  remarks?: string; // Professional Remarks
  
  aiInsights: AiInsight[];
  aiAssessmentReasoning?: string;
  aiSuggestedObservations?: string;
  aiCompletenessScore?: number;

  surveyorDeclarationSigned?: boolean;
  surveyorNotesFinal?: string;

  createdAt: string;
  updatedAt: string;
}

export type Assessment = Claim;

export interface SurveyorProfile {
  id: string;
  uid?: string;
  displayName?: string;
  organizationId?: string;
  role?: string;
  name: string;
  licenseNumber: string;
  licenseCategory: string;
  firmName: string;
  email: string;
  phone: string;
  address: string;
  sealText: string;
  currency?: CurrencyCode;
  taxNameDefault?: string;
  taxRateDefault?: number;
  taxEnabledDefault?: boolean;
  createdAt?: any;
  updatedAt?: any;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'surveyor' | 'admin' | 'reviewer';
  profile: SurveyorProfile;
}
