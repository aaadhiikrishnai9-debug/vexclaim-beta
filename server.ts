import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { GoogleGenAI, Type } from '@google/genai';
import { initialMockClaims, defaultSurveyorProfile } from './src/data/mockClaims';
import { Claim, SurveyorProfile, AssessmentItem, FinancialAdjustments } from './src/types';
import { calculateSummary, calculateItemRow } from './src/utils/calculations';

// Ensure dotenv loaded
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const dotenv = require('dotenv');
  dotenv.config();
} catch (e) {
  // Ignore if already configured
}

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '10mb' }));

// In-memory + file-backed storage
const DATA_FILE = path.join(process.cwd(), '.claimos_db.json');

let claimsStore: Claim[] = [];
let surveyorProfileStore: SurveyorProfile = { ...defaultSurveyorProfile };

function loadStore() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (parsed.claims && Array.isArray(parsed.claims)) {
        claimsStore = parsed.claims;
      } else {
        claimsStore = [];
      }
      if (parsed.surveyorProfile) {
        surveyorProfileStore = parsed.surveyorProfile;
      }
      return;
    }
  } catch (err) {
    console.error('Error loading ClaimOS data file:', err);
  }
  claimsStore = [];
  surveyorProfileStore = { ...defaultSurveyorProfile };
  saveStore();
}

function saveStore() {
  try {
    fs.writeFileSync(
      DATA_FILE,
      JSON.stringify({ claims: claimsStore, surveyorProfile: surveyorProfileStore }, null, 2),
      'utf-8'
    );
  } catch (err) {
    console.error('Error saving ClaimOS data file:', err);
  }
}

loadStore();

// Lazy Gemini AI initialization
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI | null {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// ---------------- API ROUTES ----------------

// Health check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', time: new Date().toISOString(), totalClaims: claimsStore.length });
});

// Authentication / Profile
app.post('/api/auth/login', (req: Request, res: Response) => {
  const { email, password } = req.body;
  // Demo mock authentication that allows any valid-looking login or demo login
  const user = {
    id: 'usr-01',
    name: surveyorProfileStore.name,
    email: email || surveyorProfileStore.email,
    role: 'surveyor',
    profile: surveyorProfileStore,
    token: 'claimos_jwt_token_sample_' + Date.now(),
  };
  res.json({ success: true, user });
});

app.post('/api/auth/signup', (req: Request, res: Response) => {
  const { name, email, licenseNumber, firmName } = req.body;
  if (name) surveyorProfileStore.name = name;
  if (email) surveyorProfileStore.email = email;
  if (licenseNumber) surveyorProfileStore.licenseNumber = licenseNumber;
  if (firmName) surveyorProfileStore.firmName = firmName;
  saveStore();

  const user = {
    id: 'usr-' + Date.now(),
    name: surveyorProfileStore.name,
    email: surveyorProfileStore.email,
    role: 'surveyor',
    profile: surveyorProfileStore,
    token: 'claimos_jwt_token_sample_' + Date.now(),
  };
  res.json({ success: true, user });
});

app.get('/api/auth/profile', (req: Request, res: Response) => {
  res.json({ profile: surveyorProfileStore });
});

app.put('/api/auth/profile', (req: Request, res: Response) => {
  surveyorProfileStore = { ...surveyorProfileStore, ...req.body };
  saveStore();
  res.json({ success: true, profile: surveyorProfileStore });
});

// Get all claims
app.get('/api/claims', (req: Request, res: Response) => {
  const { search, status, insurer } = req.query;
  let results = [...claimsStore];

  if (status && status !== 'all') {
    results = results.filter((c) => c.status === status);
  }

  if (insurer && insurer !== 'all') {
    results = results.filter((c) => c.insurer.toLowerCase().includes(String(insurer).toLowerCase()));
  }

  if (search) {
    const q = String(search).toLowerCase();
    results = results.filter(
      (c) =>
        c.claimNumber.toLowerCase().includes(q) ||
        c.policyNumber.toLowerCase().includes(q) ||
        c.insuredName.toLowerCase().includes(q) ||
        c.insurer.toLowerCase().includes(q) ||
        c.vehicle.registrationNumber.toLowerCase().includes(q) ||
        c.vehicle.make.toLowerCase().includes(q) ||
        c.vehicle.model.toLowerCase().includes(q)
    );
  }

  // Sort by updatedAt desc
  results.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

  res.json({ claims: results });
});

// Get single claim
app.get('/api/claims/:id', (req: Request, res: Response) => {
  const claim = claimsStore.find((c) => c.id === req.params.id);
  if (!claim) {
    res.status(404).json({ error: 'Claim not found' });
    return;
  }
  res.json({ claim });
});

// Create new claim
app.post('/api/claims', (req: Request, res: Response) => {
  const body = req.body;
  const now = new Date().toISOString();
  const yearSuffix = new Date().getFullYear();
  const randomNum = Math.floor(1000 + Math.random() * 9000);

  const newClaim: Claim = {
    id: `clm-${Date.now()}`,
    claimNumber: body.claimNumber || `CLM-${yearSuffix}-${randomNum}`,
    policyNumber: body.policyNumber || `POL-${yearSuffix}-${randomNum}`,
    insurer: body.insurer || 'Oman Insurance Company (Sukoon)',
    insuredName: body.insuredName || 'Insured Customer',
    insuredPhone: body.insuredPhone || '',
    insuredEmail: body.insuredEmail || '',
    dateOfLoss: body.dateOfLoss || new Date().toISOString().split('T')[0],
    timeOfLoss: body.timeOfLoss || '12:00 hrs',
    locationOfLoss: body.locationOfLoss || '',
    causeOfLoss: body.causeOfLoss || 'Accidental Collision',
    incidentDescription: body.incidentDescription || '',
    status: body.status || 'draft',

    vehicle: {
      registrationNumber: body.vehicle?.registrationNumber || '',
      make: body.vehicle?.make || '',
      model: body.vehicle?.model || '',
      variant: body.vehicle?.variant || '',
      year: Number(body.vehicle?.year) || new Date().getFullYear(),
      vin: body.vehicle?.vin || '',
      engineNumber: body.vehicle?.engineNumber || '',
      vehicleValue: Number(body.vehicle?.vehicleValue) || 1000000,
      odometerReading: Number(body.vehicle?.odometerReading) || 0,
      fuelType: body.vehicle?.fuelType || 'Petrol',
      color: body.vehicle?.color || 'White',
      vehicleClass: body.vehicle?.vehicleClass || 'Private Car',
    },

    loss: {
      inspectionDate: body.loss?.inspectionDate || new Date().toISOString().split('T')[0],
      surveyLocation: body.loss?.surveyLocation || '',
      surveyType: body.loss?.surveyType || 'Final Survey',
      workshopContact: body.loss?.workshopContact || '',
      inspectionObservations: body.loss?.inspectionObservations || '',
      damagedPartsList: Array.isArray(body.loss?.damagedPartsList) ? body.loss.damagedPartsList : [],
      surveyorNotes: body.loss?.surveyorNotes || '',
    },

    assessmentItems: Array.isArray(body.assessmentItems)
      ? body.assessmentItems.map((item: any) => calculateItemRow(item))
      : [],

    adjustments: {
      policyDeductible: Number(body.adjustments?.policyDeductible) || 1000,
      salvageValue: Number(body.adjustments?.salvageValue) || 0,
      betterment: Number(body.adjustments?.betterment) || 0,
      otherDeduction: Number(body.adjustments?.otherDeduction) || 0,
      otherDeductionNotes: body.adjustments?.otherDeductionNotes || '',
      otherAddition: Number(body.adjustments?.otherAddition) || 0,
      otherAdditionNotes: body.adjustments?.otherAdditionNotes || '',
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
    aiAssessmentReasoning: '',
    aiSuggestedObservations: '',
    aiCompletenessScore: 50,
    surveyorDeclarationSigned: false,
    createdAt: now,
    updatedAt: now,
  };

  // Compute initial summary
  newClaim.summary = calculateSummary(newClaim.assessmentItems, newClaim.adjustments);

  claimsStore.unshift(newClaim);
  saveStore();
  res.status(201).json({ claim: newClaim });
});

// Update claim
app.put('/api/claims/:id', (req: Request, res: Response) => {
  const index = claimsStore.findIndex((c) => c.id === req.params.id);
  if (index === -1) {
    res.status(404).json({ error: 'Claim not found' });
    return;
  }

  const existing = claimsStore[index];
  const body = req.body;

  const assessmentItems: AssessmentItem[] = Array.isArray(body.assessmentItems)
    ? body.assessmentItems.map((item: any) => calculateItemRow(item))
    : existing.assessmentItems;

  const adjustments: FinancialAdjustments = {
    policyDeductible: Number(body.adjustments?.policyDeductible ?? existing.adjustments.policyDeductible),
    salvageValue: Number(body.adjustments?.salvageValue ?? existing.adjustments.salvageValue),
    betterment: Number(body.adjustments?.betterment ?? existing.adjustments.betterment),
    otherDeduction: Number(body.adjustments?.otherDeduction ?? existing.adjustments.otherDeduction),
    otherDeductionNotes: body.adjustments?.otherDeductionNotes ?? existing.adjustments.otherDeductionNotes,
    otherAddition: Number(body.adjustments?.otherAddition ?? existing.adjustments.otherAddition),
    otherAdditionNotes: body.adjustments?.otherAdditionNotes ?? existing.adjustments.otherAdditionNotes,
  };

  const summary = calculateSummary(assessmentItems, adjustments);

  const updatedClaim: Claim = {
    ...existing,
    ...body,
    vehicle: { ...existing.vehicle, ...(body.vehicle || {}) },
    loss: { ...existing.loss, ...(body.loss || {}) },
    assessmentItems,
    adjustments,
    summary,
    aiInsights: body.aiInsights || existing.aiInsights,
    updatedAt: new Date().toISOString(),
  };

  claimsStore[index] = updatedClaim;
  saveStore();
  res.json({ claim: updatedClaim });
});

// Delete claim
app.delete('/api/claims/:id', (req: Request, res: Response) => {
  const index = claimsStore.findIndex((c) => c.id === req.params.id);
  if (index === -1) {
    res.status(404).json({ error: 'Claim not found' });
    return;
  }
  claimsStore.splice(index, 1);
  saveStore();
  res.json({ success: true, id: req.params.id });
});

// Reset demo data
app.post('/api/claims/reset-demo', (req: Request, res: Response) => {
  claimsStore = JSON.parse(JSON.stringify(initialMockClaims));
  surveyorProfileStore = { ...defaultSurveyorProfile };
  saveStore();
  res.json({ success: true, count: claimsStore.length });
});

// ---------------- GEMINI AI COPILOT ENDPOINTS ----------------

// Full AI Review of a Claim
app.post('/api/claims/:id/ai-review', async (req: Request, res: Response) => {
  const claim = claimsStore.find((c) => c.id === req.params.id);
  if (!claim) {
    res.status(404).json({ error: 'Claim not found' });
    return;
  }

  const lang = req.body?.language === 'ar' ? 'ar' : 'en';
  const ai = getAIClient();

  // If no Gemini key or AI call fails, provide expert insurance algorithmic analysis
  if (!ai) {
    const fallbackReview = generateAlgorithmicAIReview(claim, lang);
    claim.aiInsights = fallbackReview.insights;
    claim.aiAssessmentReasoning = fallbackReview.reasoning;
    claim.aiSuggestedObservations = fallbackReview.suggestedObservations;
    claim.aiCompletenessScore = fallbackReview.completenessScore;
    claim.status = 'ai_review';
    saveStore();
    res.json({ claim, aiInsights: fallbackReview.insights, isFallback: true });
    return;
  }

  try {
    const langInstruction =
      lang === 'ar'
        ? 'IMPORTANT: All titles, descriptions, reasoning, and suggestedObservations MUST be written in professional Modern Standard Arabic (العربية الفصحى المهنية) appropriate for GCC and UAE motor insurance loss assessors and surveying firms. Avoid literal or awkward translation.'
        : 'All titles, descriptions, reasoning, and suggestedObservations must be written in professional English conforming to GCC and UAE motor insurance loss adjuster standards.';

    const prompt = `You are VexClaim AI Assessment Copilot, an expert AI assistant designed for licensed motor insurance loss assessors and surveyors adhering to professional GCC/UAE motor insurance loss assessment practices and CBUAE / Unified Motor Policy standards.
Analyze the following motor claim data thoroughly.

${langInstruction}

RULES:
1. AI must never make the final insurance decision; only provide actionable insights for the surveyor / loss adjuster.
2. Identify:
   - "missing_info": Missing fields (e.g. VIN/Chassis, odometer, workshop contact, cause details).
   - "inconsistency": Inconsistent depreciation rates (e.g. standard GCC material depreciation: 20-30% for newer vehicle components, 0% Glass, 50% tyres/battery, or based on vehicle age), repaired parts with parts price, or parts that do not correlate with cause of loss '${claim.causeOfLoss}'.
   - "review_required": Unusual gap between claimed amount and assessed unit price, high labour costs, or high salvage estimates.
   - "duplicate_item": Possible duplicate or overlapping line items.
   - "suggested_observation": Professional engineering observations drafting notes for the surveyor.
3. Draft "reasoning": Clear technical justification for why parts were repaired vs replaced and why salvage/depreciation was deducted under GCC loss adjustment standards.
4. Draft "suggestedObservations": Professional, formal survey observation paragraphs.
5. Compute "completenessScore": Integer 0 to 100 representing survey documentation readiness.

CLAIM DATA:
${JSON.stringify(
  {
    claimNumber: claim.claimNumber,
    policyNumber: claim.policyNumber,
    insurer: claim.insurer,
    insuredName: claim.insuredName,
    causeOfLoss: claim.causeOfLoss,
    incidentDescription: claim.incidentDescription,
    vehicle: claim.vehicle,
    loss: claim.loss,
    assessmentItems: claim.assessmentItems,
    adjustments: claim.adjustments,
    summary: claim.summary,
  },
  null,
  2
)}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            completenessScore: { type: Type.INTEGER },
            insights: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: {
                    type: Type.STRING,
                    description:
                      'One of: review_required, missing_info, inconsistency, suggested_observation, duplicate_item',
                  },
                  severity: {
                    type: Type.STRING,
                    description: 'One of: high, medium, low',
                  },
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  targetField: { type: Type.STRING },
                  targetItemId: { type: Type.STRING },
                  suggestedValue: { type: Type.STRING },
                },
                required: ['type', 'severity', 'title', 'description'],
              },
            },
            reasoning: { type: Type.STRING },
            suggestedObservations: { type: Type.STRING },
          },
          required: ['completenessScore', 'insights', 'reasoning', 'suggestedObservations'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    const newInsights = (parsed.insights || []).map((ins: any, i: number) => ({
      id: `ai-${Date.now()}-${i}`,
      type: ins.type || 'review_required',
      severity: ins.severity || 'medium',
      title: ins.title,
      description: ins.description,
      targetField: ins.targetField,
      targetItemId: ins.targetItemId,
      suggestedValue: ins.suggestedValue,
      status: 'pending',
      createdAt: new Date().toISOString(),
    }));

    claim.aiInsights = newInsights;
    claim.aiAssessmentReasoning = parsed.reasoning || claim.aiAssessmentReasoning;
    claim.aiSuggestedObservations = parsed.suggestedObservations || claim.aiSuggestedObservations;
    claim.aiCompletenessScore = parsed.completenessScore ?? 85;
    claim.status = 'ai_review';
    saveStore();

    res.json({
      claim,
      aiInsights: newInsights,
      reasoning: parsed.reasoning,
      suggestedObservations: parsed.suggestedObservations,
      completenessScore: parsed.completenessScore,
    });
  } catch (error: any) {
    console.error('Gemini AI review error:', error);
    // Fallback to algorithmic analyzer
    const fallbackReview = generateAlgorithmicAIReview(claim, lang);
    claim.aiInsights = fallbackReview.insights;
    claim.aiAssessmentReasoning = fallbackReview.reasoning;
    claim.aiSuggestedObservations = fallbackReview.suggestedObservations;
    claim.aiCompletenessScore = fallbackReview.completenessScore;
    claim.status = 'ai_review';
    saveStore();
    res.json({ claim, aiInsights: fallbackReview.insights, isFallback: true });
  }
});

// AI Draft Observations
app.post('/api/ai/draft-observations', async (req: Request, res: Response) => {
  const { causeOfLoss, damagedParts, vehicleInfo, vehicle, inspectionLocation, language } = req.body;
  const lang = language === 'ar' ? 'ar' : 'en';
  const vInfo = vehicleInfo || vehicle;
  const parts = Array.isArray(damagedParts) ? damagedParts.join(', ') : (damagedParts || 'the reported assemblies');
  const ai = getAIClient();

  if (!ai) {
    const text =
      lang === 'ar'
        ? `تم إجراء المعاينة الفعلية للمركبة المعنية ${vInfo?.make || 'المركبة'} ${vInfo?.model || ''} (رقم اللوحة: ${vInfo?.registrationNumber || 'غير محدد'}) في ${inspectionLocation || 'الورشة المعتمدة'}. تبين أن الأضرار اللاحقة بـ (${parts}) حديثة وتتطابق بشكل مباشر مع سبب الحادث المبلغ عنه (${causeOfLoss || 'حادث تصادم مروري'}). لم يُلاحظ أي أثر لأضرار سابقة غير متصلة بالحادث.`
        : `Physical inspection was carried out on the subject vehicle ${vInfo?.make || 'Vehicle'} ${vInfo?.model || ''} (Reg. No: ${vInfo?.registrationNumber || 'N/A'}) at ${inspectionLocation || 'the designated workshop'}. The damages to ${parts} are fresh and correlate directly with the reported cause of loss: ${causeOfLoss || 'accidental impact'}. No evidence of prior impact was observed on adjacent assemblies.`;
    res.json({ text, observations: text });
    return;
  }

  try {
    const langInstruction =
      lang === 'ar'
        ? 'Write entirely in professional Modern Standard Arabic (العربية الفصحى المهنية) appropriate for official loss adjuster reports in the GCC/UAE. Terminology must be authentic for automotive surveying.'
        : 'Write in formal, technical English adhering to professional GCC/UAE loss adjusting practices.';

    const prompt = `You are a professional Motor Insurance Loss Assessor. Write formal, technical Survey Inspection Observations for an official Motor Loss Assessment Report.
${langInstruction}
Vehicle: ${vInfo?.make || ''} ${vInfo?.model || ''} (${vInfo?.registrationNumber || ''})
Location of Survey: ${inspectionLocation || 'Authorized Workshop'}
Cause of Loss: ${causeOfLoss || 'Road Accident'}
Damaged Parts: ${parts}

Write 2 concise, professional, authoritative paragraphs documenting physical findings, correlation with the cause, and freshness of damages. Avoid flowery language.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
    });

    const text = response.text || '';
    res.json({ text, observations: text });
  } catch (err: any) {
    console.error('Draft observation AI error:', err);
    const fallbackText =
      lang === 'ar'
        ? `تمت المعاينة الفنية للمركبة ${vInfo?.make || ''} ${vInfo?.model || ''} في مقر الفحص. أكدت نتائج الفحص وجود أضرار صدمية حديثة على ${parts}، متسقة تماماً مع ظروف الحادث المشروحة.`
        : `Physical inspection of the vehicle ${vInfo?.make || ''} ${vInfo?.model || ''} was carried out at ${inspectionLocation || 'the repair facility'}. Fresh impact damages observed on ${parts} are consistent with the claimed collision narrative. All damages are proximate to the stated incident.`;
    res.json({ text: fallbackText, observations: fallbackText });
  }
});

// AI Draft Reasoning
app.post('/api/ai/draft-reasoning', async (req: Request, res: Response) => {
  const { assessmentItems, adjustments, summary, vehicle, currency, language } = req.body;
  const lang = language === 'ar' ? 'ar' : 'en';
  const curr = currency || 'AED';
  const ai = getAIClient();

  if (!ai) {
    const text =
      lang === 'ar'
        ? `تم إعداد التقييم بناءً على مبدأ الجدوى الاقتصادية للإصلاح مقارنة بالاستبدال لجميع القطع المتضررة. تم احتساب نسب الإهلاك النظامية المعتمدة وفقاً لنوع المواد وعمر المركبة، مع خصم نسبة التحمل وقيمة الحطام (${curr} ${adjustments?.salvageValue || 0}) للوصول إلى صافي الخسارة الموصى بها وقدرها ${curr} ${summary?.finalRecommendedLoss || 0}.`
        : `The assessment was conducted considering economical repair versus replacement for all damaged parts. Standard statutory depreciation was applied based on material categories and vehicle age. Policy deductible and salvage recovery of ${curr} ${adjustments?.salvageValue || 0} have been deducted to arrive at the Final Recommended Loss of ${curr} ${summary?.finalRecommendedLoss || 0}.`;
    res.json({ text, reasoning: text });
    return;
  }

  try {
    const langInstruction =
      lang === 'ar'
        ? 'Write entirely in professional Modern Standard Arabic (العربية الفصحى المهنية) for insurance claims managers in the GCC/UAE. Use authoritative insurance loss adjusting terminology.'
        : 'Write in formal, technical English adhering to professional GCC/UAE loss adjusting practices.';

    const prompt = `You are an expert Motor Insurance Loss Assessor. Write the Assessment Justification and Reasoning section for an insurance company claims manager.
${langInstruction}
Vehicle: ${vehicle?.make || ''} ${vehicle?.model || ''} (${vehicle?.year || ''})
Currency: ${curr}
Total Items Assessed: ${Array.isArray(assessmentItems) ? assessmentItems.length : 0}
Gross Assessed Parts: ${curr} ${summary?.totalAssessedPartsGross || 0}
Total Depreciation: ${curr} ${summary?.totalDepreciation || 0}
Total Labour & Paint: ${curr} ${(summary?.totalLabour || 0) + (summary?.totalPaint || 0)}
Salvage Recovery: ${curr} ${adjustments?.salvageValue || 0}
Policy Deductible: ${curr} ${adjustments?.policyDeductible || 0}
Final Recommended Loss: ${curr} ${summary?.finalRecommendedLoss || 0}

Summarize in 2 technical paragraphs the justification for parts replacement vs repair, depreciation rates applied under GCC market standards, and salvage value retention.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
    });

    const text = response.text || '';
    res.json({ text, reasoning: text });
  } catch (err: any) {
    console.error('Draft reasoning AI error:', err);
    const fallbackText =
      lang === 'ar'
        ? `تم تقييم أضرار المركبة بموجب أسعار السوق المعتمدة، مع السماح بتبديل القطع المتضررة هيكلياً بقطع أصلية جديدة، وتطبيق جدول الإهلاك الرسمي لدول الخليج حسب عمر ونوع القطع. يوصى بصرف مبلغ ${curr} ${summary?.finalRecommendedLoss || 0} لتسوية المطالبة.`
        : `The loss assessment has been calculated on repair basis with OEM replacement parts allowed where structural integrity was compromised. Standard material depreciation has been applied as per GCC insurance guidelines. Insurer liability is recommended for ${curr} ${summary?.finalRecommendedLoss || 0} after adjustments.`;
    res.json({ text: fallbackText, reasoning: fallbackText });
  }
});

// Algorithmic fallback analyzer
function generateAlgorithmicAIReview(claim: Claim) {
  const insights: any[] = [];
  let score = 100;
  const curr = claim.currency || 'AED';

  // Check missing info
  if (!claim.vehicle.vin) {
    score -= 10;
    insights.push({
      id: `ai-gen-${Date.now()}-1`,
      type: 'missing_info',
      severity: 'high',
      title: 'Missing Chassis / VIN Number',
      description: 'Vehicle Chassis/VIN is empty. Official survey reports require verification of chassis stamp.',
      targetField: 'vin',
      status: 'pending',
      createdAt: new Date().toISOString(),
    });
  }

  if (!claim.vehicle.odometerReading || claim.vehicle.odometerReading === 0) {
    score -= 5;
    insights.push({
      id: `ai-gen-${Date.now()}-2`,
      type: 'missing_info',
      severity: 'medium',
      title: 'Odometer Reading Missing',
      description: 'Record the current odometer reading from instrument cluster for vehicle age-depreciation records.',
      targetField: 'odometerReading',
      status: 'pending',
      createdAt: new Date().toISOString(),
    });
  }

  if (!claim.loss.surveyLocation) {
    score -= 5;
    insights.push({
      id: `ai-gen-${Date.now()}-3`,
      type: 'missing_info',
      severity: 'medium',
      title: 'Survey Location / Workshop Not Specified',
      description: 'Add the repair garage name and address where the vehicle was inspected.',
      targetField: 'surveyLocation',
      status: 'pending',
      createdAt: new Date().toISOString(),
    });
  }

  // Check assessment items
  if (claim.assessmentItems.length === 0) {
    score -= 30;
    insights.push({
      id: `ai-gen-${Date.now()}-4`,
      type: 'missing_info',
      severity: 'high',
      title: 'No Assessment Line Items Added',
      description: 'Add damaged parts, labour, and paint items to calculate loss.',
      targetField: 'assessmentItems',
      status: 'pending',
      createdAt: new Date().toISOString(),
    });
  } else {
    // Check depreciation consistency
    claim.assessmentItems.forEach((item) => {
      if (item.material === 'Glass' && item.depreciationPercentage !== 0) {
        score -= 5;
        insights.push({
          id: `ai-gen-${Date.now()}-glass-${item.id}`,
          type: 'inconsistency',
          severity: 'medium',
          title: `Glass Depreciation Check: ${item.partName}`,
          description: `Glass items typically have 0% depreciation under standard comprehensive motor policies. Currently set to ${item.depreciationPercentage}%.`,
          targetField: 'depreciationPercentage',
          targetItemId: item.id,
          suggestedValue: 0,
          status: 'pending',
          createdAt: new Date().toISOString(),
        });
      }

      // Check difference between claimed & assessed
      if (item.claimedAmount > 0 && item.assessedUnitPrice > 0) {
        const diffRatio = (item.claimedAmount - item.assessedUnitPrice) / item.claimedAmount;
        if (diffRatio > 0.35) {
          insights.push({
            id: `ai-gen-${Date.now()}-diff-${item.id}`,
            type: 'review_required',
            severity: 'low',
            title: `High Claimed vs Assessed Difference: ${item.partName}`,
            description: `Claimed ${curr} ${item.claimedAmount.toLocaleString()} vs assessed ${curr} ${item.assessedUnitPrice.toLocaleString()} (reduction of ${Math.round(diffRatio * 100)}%). Ensure workshop quotation is attached.`,
            targetField: 'assessedUnitPrice',
            targetItemId: item.id,
            status: 'pending',
            createdAt: new Date().toISOString(),
          });
        }
      }
    });

    // Check duplicate items
    const partNames = claim.assessmentItems.map((i) => i.partName.toLowerCase().trim());
    const duplicates = partNames.filter((item, index) => partNames.indexOf(item) !== index);
    if (duplicates.length > 0) {
      score -= 10;
      insights.push({
        id: `ai-gen-${Date.now()}-dup`,
        type: 'duplicate_item',
        severity: 'high',
        title: `Possible Duplicate Assessment Item Detected`,
        description: `Found duplicate entry for part: "${duplicates[0]}". Please consolidate quantities or rename.`,
        status: 'pending',
        createdAt: new Date().toISOString(),
      });
    }
  }

  // Suggest salvage observation
  if (claim.summary.totalNetParts > 20000 && claim.adjustments.salvageValue === 0) {
    insights.push({
      id: `ai-gen-${Date.now()}-salvage`,
      type: 'suggested_observation',
      severity: 'medium',
      title: 'Evaluate Metal & Assembly Salvage Value',
      description: `With net parts allowed at ${curr} ${claim.summary.totalNetParts.toLocaleString()}, standard salvage recovery of 3% - 5% (approx ${curr} ${Math.round(claim.summary.totalNetParts * 0.04).toLocaleString()}) should be considered.`,
      targetField: 'salvageValue',
      suggestedValue: Math.round(claim.summary.totalNetParts * 0.04),
      status: 'pending',
      createdAt: new Date().toISOString(),
    });
  }

  const reasoning = `The assessment for ${claim.vehicle.make} ${claim.vehicle.model} (${claim.vehicle.registrationNumber}) has been finalized following physical survey at ${claim.loss.surveyLocation || 'the workshop'}. All damaged assemblies correlate directly with the reported cause of loss (${claim.causeOfLoss}). Depreciation has been deducted in accordance with GCC policy schedules and vehicle age. Assessed net loss after adjustments is ${curr} ${claim.summary.finalRecommendedLoss.toLocaleString()}.`;

  const suggestedObservations = `Physical survey of the vehicle was conducted at ${claim.loss.surveyLocation || 'the repair workshop'}. Fresh impact damages were verified on ${claim.loss.damagedPartsList?.join(', ') || 'the damaged assemblies'}, which are directly attributed to the impact described in the police accident report. The chassis number ${claim.vehicle.vin || 'on vehicle'} was cross-checked with the registration documentation.`;

  return {
    insights,
    reasoning,
    suggestedObservations,
    completenessScore: Math.max(20, Math.min(100, score)),
  };
}

// ---------------- VITE MIDDLEWARE & STATIC SERVING ----------------

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ClaimOS Fullstack Server running on http://localhost:${PORT}`);
  });
}

startServer();
