import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Copy, 
  Sparkles, 
  Layers, 
  Calculator, 
  Info, 
  ChevronDown, 
  Wrench, 
  Shield, 
  Check,
  AlertTriangle,
  HelpCircle
} from 'lucide-react';
import { AssessmentItem, FinancialAdjustments, FinancialSummary, PartMaterial, RepairDecision, CurrencyCode } from '../../types';
import { calculateItemRow, getRecommendedDepreciation, formatCurrency } from '../../utils/calculations';
import { useLanguage } from '../../i18n/LanguageContext';

interface AssessmentTableProps {
  items: AssessmentItem[];
  onChangeItems: (items: AssessmentItem[]) => void;
  adjustments: FinancialAdjustments;
  onChangeAdjustments: (adjustments: FinancialAdjustments) => void;
  summary: FinancialSummary;
  vehicleYear?: number;
  currency?: CurrencyCode;
}

const COMMON_PART_PRESETS: Array<{
  name: string;
  material: PartMaterial;
  damage: string;
  decision: RepairDecision;
  claimed: number;
  assessedUnit: number;
  labour: number;
  paint: number;
  other: number;
  isTaxable?: boolean;
}> = [
  { name: 'Front Bumper Outer Cover', material: 'Plastic', damage: 'Fractured & Clips Broken', decision: 'Replace', claimed: 3850, assessedUnit: 3450, labour: 450, paint: 850, other: 75, isTaxable: true },
  { name: 'Radiator Grille Assy', material: 'Plastic', damage: 'Broken Chrome Frame & Slat Fracture', decision: 'Replace', claimed: 2400, assessedUnit: 2150, labour: 180, paint: 0, other: 0, isTaxable: true },
  { name: 'RH Headlamp LED Unit', material: 'Glass', damage: 'Shattered Outer Poly Lens', decision: 'Replace', claimed: 6800, assessedUnit: 6200, labour: 250, paint: 0, other: 100, isTaxable: true },
  { name: 'Bonnet / Hood Aluminium Panel', material: 'Metal', damage: 'Leading Edge Crimped 15mm', decision: 'Repair', claimed: 4200, assessedUnit: 0, labour: 1400, paint: 1200, other: 120, isTaxable: true },
  { name: 'AC Condenser Cooling Core', material: 'Metal', damage: 'Punctured Fin Tubes & Gas Loss', decision: 'Replace', claimed: 2950, assessedUnit: 2600, labour: 350, paint: 0, other: 450, isTaxable: true },
  { name: 'RH Front Fender / Wing', material: 'Metal', damage: 'Crease Dent & Paint Scratches', decision: 'Repair', claimed: 2200, assessedUnit: 0, labour: 650, paint: 750, other: 0, isTaxable: true },
  { name: 'RH Front Door Shell & Side Beam', material: 'Metal', damage: 'Side Impact Lateral Intrusion', decision: 'Replace', claimed: 16500, assessedUnit: 14800, labour: 1800, paint: 2800, other: 350, isTaxable: true },
  { name: 'Front Windshield Acoustic Glass', material: 'Glass', damage: 'Webbing Crack & Broken Lamination', decision: 'Replace', claimed: 4500, assessedUnit: 4100, labour: 400, paint: 0, other: 100, isTaxable: true },
  { name: 'Rear Bumper Outer Skin', material: 'Plastic', damage: 'Torn Lower Valance & Broken Sensors', decision: 'Replace', claimed: 2600, assessedUnit: 2300, labour: 280, paint: 750, other: 50, isTaxable: true },
  { name: 'Tailgate / Boot Lid Assembly', material: 'Metal', damage: 'Center Buckle at Latch Area', decision: 'Repair', claimed: 4800, assessedUnit: 0, labour: 1200, paint: 1100, other: 100, isTaxable: true },
];

const COMMON_PART_PRESETS_AR: Array<{
  name: string;
  material: PartMaterial;
  damage: string;
  decision: RepairDecision;
  claimed: number;
  assessedUnit: number;
  labour: number;
  paint: number;
  other: number;
  isTaxable?: boolean;
}> = [
  { name: 'غطاء الصدام الأمامي الخارجي', material: 'Plastic', damage: 'شرخ وكسر في الكلبسات', decision: 'Replace', claimed: 3850, assessedUnit: 3450, labour: 450, paint: 850, other: 75, isTaxable: true },
  { name: 'شبك الرادياتير الأمامي', material: 'Plastic', damage: 'كسر في الإطار الكرومي والشرائح', decision: 'Replace', claimed: 2400, assessedUnit: 2150, labour: 180, paint: 0, other: 0, isTaxable: true },
  { name: 'مصباح أمامي أيمن LED', material: 'Glass', damage: 'تحطم العدسة الخارجية بالكامل', decision: 'Replace', claimed: 6800, assessedUnit: 6200, labour: 250, paint: 0, other: 100, isTaxable: true },
  { name: 'غطاء المحرك (البونيت) ألمنيوم', material: 'Metal', damage: 'انبعاج بطول 15 مم على الحافة الأمامية', decision: 'Repair', claimed: 4200, assessedUnit: 0, labour: 1400, paint: 1200, other: 120, isTaxable: true },
  { name: 'مكثف مكيف الهواء (رادياتير المكيف)', material: 'Metal', damage: 'ثقب في أنابيب التبريد وتسرب الغاز', decision: 'Replace', claimed: 2950, assessedUnit: 2600, labour: 350, paint: 0, other: 450, isTaxable: true },
  { name: 'الرفرف الأمامي الأيمن', material: 'Metal', damage: 'انبعاج وتجريحات في الدهان', decision: 'Repair', claimed: 2200, assessedUnit: 0, labour: 650, paint: 750, other: 0, isTaxable: true },
  { name: 'هيكل الباب الأمامي الأيمن والدعامة الجانبية', material: 'Metal', damage: 'صدمة جانبية مع تشوه في الدعامة', decision: 'Replace', claimed: 16500, assessedUnit: 14800, labour: 1800, paint: 2800, other: 350, isTaxable: true },
  { name: 'الزجاج الأمامي العازل للصوت', material: 'Glass', damage: 'تشققات عنكبوتية وتلف الطبقة العازلة', decision: 'Replace', claimed: 4500, assessedUnit: 4100, labour: 400, paint: 0, other: 100, isTaxable: true },
  { name: 'غطاء الصدام الخلفي الخارجي', material: 'Plastic', damage: 'تمزق الجزء السفلي وتلف الحساسات', decision: 'Replace', claimed: 2600, assessedUnit: 2300, labour: 280, paint: 750, other: 50, isTaxable: true },
  { name: 'باب الصندوق الخلفي / الشنطة', material: 'Metal', damage: 'انبعاج في منطقة القفل والمفصلات', decision: 'Repair', claimed: 4800, assessedUnit: 0, labour: 1200, paint: 1100, other: 100, isTaxable: true },
];

// Official Benchmark Scenario (from Section 17): Parts AED 150k, Labour AED 20k, Paint AED 10k, Other AED 7,380
const BENCHMARK_ITEMS: Array<Partial<AssessmentItem>> = [
  { partName: 'Complete Front End Body Structure & Chassis Rails', material: 'Metal', damage: 'Structural deformation', decision: 'Replace', quantity: 1, claimedAmount: 95000, assessedUnitPrice: 90000, depreciationPercentage: 0, labourCost: 8000, paintCost: 4000, otherCharges: 2500, isTaxable: true, vatRate: 5 },
  { partName: 'Engine Subframe & Front Suspension Carrier', material: 'Metal', damage: 'Deflection & mounting fracture', decision: 'Replace', quantity: 1, claimedAmount: 42000, assessedUnitPrice: 38000, depreciationPercentage: 0, labourCost: 6500, paintCost: 2000, otherCharges: 1880, isTaxable: true, vatRate: 5 },
  { partName: 'Bi-Turbo Intercooler & Cooling Package', material: 'Metal', damage: 'Smashed core & manifold rupture', decision: 'Replace', quantity: 1, claimedAmount: 24000, assessedUnitPrice: 22000, depreciationPercentage: 0, labourCost: 5500, paintCost: 4000, otherCharges: 3000, isTaxable: true, vatRate: 5 },
];

export const AssessmentTable: React.FC<AssessmentTableProps> = ({
  items,
  onChangeItems,
  adjustments,
  onChangeAdjustments,
  summary,
  vehicleYear = 2023,
  currency = 'AED',
}) => {
  const { t, isRTL, language } = useLanguage();
  const [showPresetsDropdown, setShowPresetsDropdown] = useState(false);

  const activePresets = language === 'ar' ? COMMON_PART_PRESETS_AR : COMMON_PART_PRESETS;

  const handleAddItem = () => {
    const newItem = calculateItemRow({
      partName: '',
      material: 'Metal',
      damage: language === 'ar' ? 'أضرار تصادم مباشر' : 'Impact damage',
      decision: 'Replace',
      quantity: 1,
      claimedAmount: 0,
      assessedUnitPrice: 0,
      depreciationPercentage: getRecommendedDepreciation('Metal', vehicleYear),
      labourCost: 0,
      paintCost: 0,
      otherCharges: 0,
      isTaxable: true,
      vatRate: 5,
    });
    onChangeItems([...items, newItem]);
  };

  const handleAddPreset = (preset: (typeof COMMON_PART_PRESETS)[0]) => {
    const depr = getRecommendedDepreciation(preset.material, vehicleYear);
    const newItem = calculateItemRow({
      partName: preset.name,
      material: preset.material,
      damage: preset.damage,
      decision: preset.decision,
      quantity: 1,
      claimedAmount: preset.claimed,
      assessedUnitPrice: preset.assessedUnit,
      depreciationPercentage: depr,
      labourCost: preset.labour,
      paintCost: preset.paint,
      otherCharges: preset.other,
      isTaxable: preset.isTaxable !== false,
      vatRate: 5,
    });
    onChangeItems([...items, newItem]);
    setShowPresetsDropdown(false);
  };

  const handleLoadBenchmarkScenario = () => {
    const newItems = BENCHMARK_ITEMS.map((item) => calculateItemRow(item));
    onChangeItems(newItems);
    setShowPresetsDropdown(false);
  };

  const handleUpdateItem = (index: number, updates: Partial<AssessmentItem>) => {
    const newItems = [...items];
    const current = newItems[index];
    
    // Auto-update depreciation if material changes and user didn't explicitly customize
    if (updates.material && updates.material !== current.material && updates.depreciationPercentage === undefined) {
      updates.depreciationPercentage = getRecommendedDepreciation(updates.material, vehicleYear);
    }

    newItems[index] = calculateItemRow({ ...current, ...updates });
    onChangeItems(newItems);
  };

  const handleToggleTaxable = (index: number) => {
    const current = items[index];
    const newIsTaxable = current.isTaxable === false ? true : false;
    handleUpdateItem(index, { isTaxable: newIsTaxable });
  };

  const handleDuplicateItem = (index: number) => {
    const item = items[index];
    const copy = calculateItemRow({
      ...item,
      id: `item-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      partName: `${item.partName} (${language === 'ar' ? 'نسخة' : 'Copy'})`,
    });
    const updated = [...items];
    updated.splice(index + 1, 0, copy);
    onChangeItems(updated);
  };

  const handleDeleteItem = (index: number) => {
    const updated = items.filter((_, i) => i !== index);
    onChangeItems(updated);
  };

  const handleApplyStandardDepreciationAll = () => {
    const updated = items.map((item) => {
      const depr = getRecommendedDepreciation(item.material, vehicleYear);
      return calculateItemRow({
        ...item,
        depreciationPercentage: depr,
      });
    });
    onChangeItems(updated);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Assessment Table Action Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 font-bold">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <h3 className="text-base font-bold text-slate-900">{t.assessmentTable.sectionTitle}</h3>
              <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full uppercase tracking-wider">
                {t.assessmentTable.preVatBanner}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              {t.assessmentTable.sectionSubtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 rtl:space-x-reverse w-full sm:w-auto justify-end">
          {/* Preset Picker Dropdown */}
          <div className="relative">
            <button
              id="btn-add-part-preset"
              onClick={() => setShowPresetsDropdown(!showPresetsDropdown)}
              className="flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-slate-500" />
              <span>{t.assessmentTable.addPreset}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {showPresetsDropdown && (
              <div className={`absolute ${isRTL ? 'left-0' : 'right-0'} mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-30 max-h-96 overflow-y-auto`}>
                <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  {t.assessmentTable.presetsTitle} ({currency})
                </div>
                {activePresets.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAddPreset(p)}
                    className="w-full text-left rtl:text-right px-3 py-2 text-xs hover:bg-blue-50 flex items-center justify-between group cursor-pointer"
                  >
                    <div>
                      <div className="font-semibold text-slate-800 group-hover:text-blue-600">{p.name}</div>
                      <div className="text-[10px] text-slate-400">{p.material} • {p.decision}</div>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 group-hover:text-blue-600 font-semibold" dir="ltr">
                      +{formatCurrency(p.claimed, currency)}
                    </span>
                  </button>
                ))}

                <div className="border-t border-slate-100 mt-2 pt-2 px-3 pb-1">
                  <button
                    onClick={handleLoadBenchmarkScenario}
                    className="w-full text-left rtl:text-right p-2 rounded-lg bg-blue-50 hover:bg-blue-100 transition text-xs flex items-center justify-between group cursor-pointer"
                  >
                    <div>
                      <span className="font-bold text-blue-900 block">{t.assessmentTable.loadBenchmark}</span>
                      <span className="text-[10px] text-blue-600" dir="ltr">AED 187,380 Pre-VAT + 5% VAT</span>
                    </div>
                    <Sparkles className="w-4 h-4 text-blue-600" />
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            id="btn-apply-std-depreciation"
            onClick={handleApplyStandardDepreciationAll}
            title={language === 'ar' ? 'احتساب نسبة الاستهلاك النظامية تلقائياً بحسب نوع المادة وعمر المركبة' : 'Auto-calculate standard depreciation according to material type and vehicle age'}
            className="flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-2 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
          >
            <Shield className="w-3.5 h-3.5 text-blue-600" />
            <span>{language === 'ar' ? 'الاستهلاك القياسي' : 'Standard Depreciation'}</span>
          </button>

          <button
            id="btn-add-item-row"
            onClick={handleAddItem}
            className="flex items-center space-x-1.5 rtl:space-x-reverse px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.assessmentTable.addItem}</span>
          </button>
        </div>
      </div>

      {/* Main Editable Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right text-xs">
            <thead className="bg-slate-900 text-white text-[11px] uppercase tracking-wider font-semibold border-b border-slate-800 select-none">
              <tr>
                <th className="py-3 px-3 w-8 text-center text-slate-400">{t.assessmentTable.colIndex}</th>
                <th className="py-3 px-3 min-w-[170px] text-left rtl:text-right">{t.assessmentTable.colPartName}</th>
                <th className="py-3 px-2 w-28 text-left rtl:text-right">{t.assessmentTable.colMaterial}</th>
                <th className="py-3 px-2 w-24 text-left rtl:text-right">{t.assessmentTable.colDecision}</th>
                <th className="py-3 px-2 w-14 text-center">{t.assessmentTable.colQty}</th>
                <th className="py-3 px-2 w-24 text-right rtl:text-left">{t.assessmentTable.colClaimed} ({currency})</th>
                <th className="py-3 px-2 w-24 text-right rtl:text-left">{t.assessmentTable.colAssessedUnit} ({currency})</th>
                <th className="py-3 px-2 w-20 text-right rtl:text-left">{t.assessmentTable.colDeprRate}</th>
                <th className="py-3 px-2 w-24 text-right rtl:text-left">{t.assessmentTable.colNetParts} ({currency})</th>
                <th className="py-3 px-2 w-20 text-right rtl:text-left">{t.assessmentTable.colLabour} ({currency})</th>
                <th className="py-3 px-2 w-20 text-right rtl:text-left">{t.assessmentTable.colPaint} ({currency})</th>
                <th className="py-3 px-2 w-20 text-right rtl:text-left">{t.assessmentTable.colOther} ({currency})</th>
                <th className="py-3 px-2 w-16 text-center">{t.assessmentTable.colVatRate}</th>
                <th className="py-3 px-2 w-24 text-right rtl:text-left text-slate-300">{t.assessmentTable.colVatAmount}</th>
                <th className="py-3 px-3 w-28 text-right rtl:text-left bg-slate-800 text-white">
                  {t.assessmentTable.colAssessedLossPreVat}
                </th>
                <th className="py-3 px-2 w-16 text-center no-print">{t.assessmentTable.colActions}</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {items.length === 0 ? (
                <tr>
                  <td colSpan={16} className="py-12 text-center text-slate-400">
                    <div className="max-w-md mx-auto space-y-3">
                      <Wrench className="w-10 h-10 text-slate-300 mx-auto" />
                      <h4 className="text-sm font-bold text-slate-700">{t.assessmentTable.noItemsMessage}</h4>
                      <p className="text-xs text-slate-500">
                        {language === 'ar'
                          ? 'انقر فوق "إضافة بند تقييم" أو اختر من "نماذج القطع الشائعة" لبدء جدولة أضرار وتكاليف المركبة.'
                          : 'Click "Add Part Row" or pick from "Part Presets" to populate the loss schedule with parts, materials, and tariffs.'}
                      </p>
                      <button
                        onClick={handleAddItem}
                        className="inline-flex items-center space-x-1.5 rtl:space-x-reverse px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg shadow-xs cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{t.assessmentTable.addItem}</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                items.map((item, index) => {
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                      {/* Index */}
                      <td className="py-2.5 px-3 text-center font-mono text-slate-400 text-[11px]">
                        {index + 1}
                      </td>

                      {/* Part Name & Damage */}
                      <td className="py-2.5 px-3">
                        <input
                          type="text"
                          placeholder={language === 'ar' ? 'مثال: غطاء الصدام الأمامي' : 'e.g. Front Bumper Outer Cover'}
                          value={item.partName}
                          onChange={(e) => handleUpdateItem(index, { partName: e.target.value })}
                          className="w-full font-semibold text-slate-900 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:outline-none px-1 py-0.5 rounded text-xs text-left rtl:text-right"
                        />
                        <input
                          type="text"
                          placeholder={language === 'ar' ? 'توصيف الضرر (انبعاج، كسر، شرخ...)' : 'Damage details (e.g. cracked valance, torn brackets)'}
                          value={item.damage}
                          onChange={(e) => handleUpdateItem(index, { damage: e.target.value })}
                          className="w-full text-[11px] text-slate-500 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:outline-none px-1 py-0.5 rounded mt-0.5 text-left rtl:text-right"
                        />
                      </td>

                      {/* Material */}
                      <td className="py-2.5 px-2">
                        <select
                          value={item.material}
                          onChange={(e) =>
                            handleUpdateItem(index, { material: e.target.value as PartMaterial })
                          }
                          className="w-full bg-slate-50 border border-slate-200 rounded px-1.5 py-1 text-xs font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        >
                          <option value="Plastic">{t.assessmentTable.materialPlastic} ({getRecommendedDepreciation('Plastic', vehicleYear)}%)</option>
                          <option value="Metal">{t.assessmentTable.materialMetal} ({getRecommendedDepreciation('Metal', vehicleYear)}%)</option>
                          <option value="Glass">{t.assessmentTable.materialGlass} (0%)</option>
                          <option value="Fibre Glass">{t.assessmentTable.materialFibreGlass} (20%)</option>
                          <option value="Rubber">{t.assessmentTable.materialRubber} (25%)</option>
                          <option value="Electronic">{t.assessmentTable.materialElectronic} ({getRecommendedDepreciation('Electronic', vehicleYear)}%)</option>
                          <option value="Mechanical">{t.assessmentTable.materialMechanical} (10%)</option>
                          <option value="None">{t.assessmentTable.materialComposite} ({language === 'ar' ? 'أجور/دهان' : 'Labour/Paint'})</option>
                        </select>
                      </td>

                      {/* Repair Decision */}
                      <td className="py-2.5 px-2">
                        <select
                          value={item.decision}
                          onChange={(e) =>
                            handleUpdateItem(index, { decision: e.target.value as RepairDecision })
                          }
                          className={`w-full border rounded px-1.5 py-1 text-xs font-bold focus:outline-none ${
                            item.decision === 'Replace'
                              ? 'bg-rose-50 border-rose-200 text-rose-700'
                              : item.decision === 'Repair'
                              ? 'bg-amber-50 border-amber-200 text-amber-700'
                              : 'bg-slate-50 border-slate-200 text-slate-700'
                          }`}
                        >
                          <option value="Replace">{t.assessmentTable.replace}</option>
                          <option value="Repair">{t.assessmentTable.repair}</option>
                          <option value="Polish/Align">{t.assessmentTable.polishAlign}</option>
                        </select>
                      </td>

                      {/* Quantity */}
                      <td className="py-2.5 px-2 text-center">
                        <input
                          type="number"
                          min={1}
                          max={99}
                          value={item.quantity}
                          onChange={(e) =>
                            handleUpdateItem(index, { quantity: parseInt(e.target.value) || 1 })
                          }
                          className="w-12 text-center font-mono bg-slate-50 border border-slate-200 rounded py-1 px-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </td>

                      {/* Claimed Amount */}
                      <td className="py-2.5 px-2 text-right rtl:text-left">
                        <input
                          type="number"
                          min={0}
                          step={100}
                          value={item.claimedAmount || ''}
                          placeholder="0"
                          dir="ltr"
                          onChange={(e) =>
                            handleUpdateItem(index, { claimedAmount: parseFloat(e.target.value) || 0 })
                          }
                          className="w-24 text-right font-mono bg-slate-50 border border-slate-200 rounded py-1 px-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </td>

                      {/* Assessed Unit Price */}
                      <td className="py-2.5 px-2 text-right rtl:text-left">
                        <input
                          type="number"
                          min={0}
                          step={100}
                          value={item.assessedUnitPrice || ''}
                          placeholder="0"
                          dir="ltr"
                          onChange={(e) =>
                            handleUpdateItem(index, { assessedUnitPrice: parseFloat(e.target.value) || 0 })
                          }
                          className="w-24 text-right font-mono font-semibold text-slate-900 bg-white border border-slate-300 rounded py-1 px-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </td>

                      {/* Depreciation % */}
                      <td className="py-2.5 px-2 text-right rtl:text-left">
                        <div className="flex items-center justify-end space-x-1 rtl:space-x-reverse" dir="ltr">
                          <input
                            type="number"
                            min={0}
                            max={100}
                            value={item.depreciationPercentage}
                            onChange={(e) =>
                              handleUpdateItem(index, {
                                depreciationPercentage: parseFloat(e.target.value) || 0,
                              })
                            }
                            className="w-12 text-right font-mono bg-slate-50 border border-slate-200 rounded py-1 px-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                          />
                          <span className="text-[10px] text-slate-400">%</span>
                        </div>
                      </td>

                      {/* Net Parts Cost */}
                      <td className="py-2.5 px-2 text-right rtl:text-left font-mono font-medium text-slate-900" dir="ltr">
                        {formatCurrency(item.netPartsCost, currency)}
                      </td>

                      {/* Labour Cost */}
                      <td className="py-2.5 px-2 text-right rtl:text-left">
                        <input
                          type="number"
                          min={0}
                          step={50}
                          value={item.labourCost || ''}
                          placeholder="0"
                          dir="ltr"
                          onChange={(e) =>
                            handleUpdateItem(index, { labourCost: parseFloat(e.target.value) || 0 })
                          }
                          className="w-16 text-right font-mono bg-slate-50 border border-slate-200 rounded py-1 px-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </td>

                      {/* Paint Cost */}
                      <td className="py-2.5 px-2 text-right rtl:text-left">
                        <input
                          type="number"
                          min={0}
                          step={50}
                          value={item.paintCost || ''}
                          placeholder="0"
                          dir="ltr"
                          onChange={(e) =>
                            handleUpdateItem(index, { paintCost: parseFloat(e.target.value) || 0 })
                          }
                          className="w-16 text-right font-mono bg-slate-50 border border-slate-200 rounded py-1 px-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </td>

                      {/* Other Charges */}
                      <td className="py-2.5 px-2 text-right rtl:text-left">
                        <input
                          type="number"
                          min={0}
                          step={25}
                          value={item.otherCharges || ''}
                          placeholder="0"
                          dir="ltr"
                          onChange={(e) =>
                            handleUpdateItem(index, { otherCharges: parseFloat(e.target.value) || 0 })
                          }
                          className="w-16 text-right font-mono bg-slate-50 border border-slate-200 rounded py-1 px-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </td>

                      {/* VAT Rate */}
                      <td className="py-2.5 px-2 text-center">
                        <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200" dir="ltr">
                          5%
                        </span>
                      </td>

                      {/* VAT Amount (Separately displayed for repair cost reference) */}
                      <td className="py-2.5 px-2 text-right rtl:text-left font-mono text-xs text-slate-600 bg-slate-50/50" dir="ltr">
                        {formatCurrency(item.vatAmount, currency)}
                      </td>

                      {/* Final Assessed Line Cost (PRE-VAT Loss Assessment) */}
                      <td className="py-2.5 px-3 text-right rtl:text-left font-mono font-bold text-slate-900 bg-slate-100/70" dir="ltr">
                        {formatCurrency(item.finalAssessedAmount, currency)}
                      </td>

                      {/* Actions */}
                      <td className="py-2.5 px-2 text-center no-print">
                        <div className="flex items-center justify-center space-x-1 rtl:space-x-reverse">
                          <button
                            onClick={() => handleDuplicateItem(index)}
                            title={language === 'ar' ? 'تكرار البند' : 'Duplicate item row'}
                            className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded transition cursor-pointer"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteItem(index)}
                            title={language === 'ar' ? 'حذف البند' : 'Remove item'}
                            className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>

            {/* Table Foot Totals */}
            {items.length > 0 && (
              <tfoot className="bg-slate-100/90 font-semibold text-slate-900 border-t-2 border-slate-300">
                <tr>
                  <td colSpan={5} className="py-3 px-4 text-left rtl:text-right uppercase text-[11px] tracking-wider text-slate-600">
                    {t.assessmentTable.subtotalsLabel} ({items.length} {language === 'ar' ? 'بند' : 'Items'})
                  </td>
                  <td className="py-3 px-2 text-right rtl:text-left font-mono text-xs" dir="ltr">
                    {formatCurrency(summary.totalClaimedAmount, currency)}
                  </td>
                  <td className="py-3 px-2 text-right rtl:text-left font-mono text-xs" dir="ltr">
                    {formatCurrency(summary.totalAssessedPartsGross, currency)}
                  </td>
                  <td className="py-3 px-2 text-right rtl:text-left font-mono text-xs text-rose-600" dir="ltr">
                    -{formatCurrency(summary.totalDepreciation, currency)}
                  </td>
                  <td className="py-3 px-2 text-right rtl:text-left font-mono text-xs text-blue-700" dir="ltr">
                    {formatCurrency(summary.totalNetParts, currency)}
                  </td>
                  <td className="py-3 px-2 text-right rtl:text-left font-mono text-xs" dir="ltr">
                    {formatCurrency(summary.totalLabour, currency)}
                  </td>
                  <td className="py-3 px-2 text-right rtl:text-left font-mono text-xs" dir="ltr">
                    {formatCurrency(summary.totalPaint, currency)}
                  </td>
                  <td className="py-3 px-2 text-right rtl:text-left font-mono text-xs" dir="ltr">
                    {formatCurrency(summary.totalOtherCharges, currency)}
                  </td>
                  <td className="py-3 px-2 text-center text-[11px] font-bold text-blue-700" dir="ltr">
                    5%
                  </td>
                  <td className="py-3 px-2 text-right rtl:text-left font-mono text-xs text-slate-700 font-bold" dir="ltr">
                    {formatCurrency(summary.totalVat ?? summary.totalGst, currency)}
                  </td>
                  <td className="py-3 px-3 text-right rtl:text-left font-mono text-sm font-bold text-slate-950 bg-slate-200/90" dir="ltr">
                    {formatCurrency(summary.grossAssessment, currency)}
                  </td>
                  <td className="no-print"></td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>

      {/* Financial Summary & Final Adjustments Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Financial Summary Breakdown (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                {t.assessmentTable.financialSummaryTitle}
              </h4>
              <p className="text-[11px] text-slate-500">{t.assessmentTable.financialSummarySubtitle}</p>
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono">
              {language === 'ar' ? 'المعيار قبل الضريبة' : 'Pre-VAT Standard'}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
              <span className="text-[11px] text-slate-500 uppercase font-semibold">{t.assessmentTable.colClaimed}</span>
              <p className="text-base font-bold font-mono text-slate-800 mt-1" dir="ltr">
                {formatCurrency(summary.totalClaimedAmount, currency)}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
              <span className="text-[11px] text-slate-500 uppercase font-semibold">
                {language === 'ar' ? 'إجمالي القطع المقدرة' : 'Assessed Gross Parts'}
              </span>
              <p className="text-base font-bold font-mono text-slate-800 mt-1" dir="ltr">
                {formatCurrency(summary.totalAssessedPartsGross, currency)}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-rose-50/60 border border-rose-100">
              <span className="text-[11px] text-rose-700 uppercase font-semibold">
                {language === 'ar' ? 'إجمالي الاستهلاك' : 'Total Depreciation'}
              </span>
              <p className="text-base font-bold font-mono text-rose-700 mt-1" dir="ltr">
                -{formatCurrency(summary.totalDepreciation, currency)}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-blue-50/60 border border-blue-100">
              <span className="text-[11px] text-blue-700 uppercase font-semibold">{t.assessmentTable.totalNetParts}</span>
              <p className="text-base font-bold font-mono text-blue-800 mt-1" dir="ltr">
                {formatCurrency(summary.totalNetParts, currency)}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
              <span className="text-[11px] text-slate-500 uppercase font-semibold">{t.assessmentTable.totalLabour}</span>
              <p className="text-base font-bold font-mono text-slate-800 mt-1" dir="ltr">
                {formatCurrency(summary.totalLabour, currency)}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
              <span className="text-[11px] text-slate-500 uppercase font-semibold">{t.assessmentTable.totalPaint}</span>
              <p className="text-base font-bold font-mono text-slate-800 mt-1" dir="ltr">
                {formatCurrency(summary.totalPaint, currency)}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
              <span className="text-[11px] text-slate-500 uppercase font-semibold">{t.assessmentTable.totalOtherCharges}</span>
              <p className="text-base font-bold font-mono text-slate-800 mt-1" dir="ltr">
                {formatCurrency(summary.totalOtherCharges, currency)}
              </p>
            </div>

            {/* Official Assessed Loss (Pre-VAT) */}
            <div className="sm:col-span-2 p-3.5 rounded-lg bg-slate-900 text-white border border-slate-800 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-blue-300 uppercase font-bold tracking-wider">
                  {t.assessmentTable.totalAssessedLossPreVat}
                </span>
                <span className="text-[10px] bg-blue-500/20 text-blue-200 px-1.5 py-0.5 rounded border border-blue-400/20 font-semibold">
                  {language === 'ar' ? 'التقييم الرسمي' : 'Official Assessment'}
                </span>
              </div>
              <p className="text-xl font-extrabold font-mono text-white mt-1" dir="ltr">
                {formatCurrency(summary.grossAssessment, currency)}
              </p>
              <p className="text-[10px] text-slate-400 mt-0.5">
                {language === 'ar' ? 'صافي القطع + أجور اليد + الدهان + مصاريف أخرى' : 'Net Parts + Labour + Paint + Other Charges'}
              </p>
            </div>
          </div>

          {/* Separate VAT & Indicative Repair Cost Reference Section */}
          <div className="p-3.5 rounded-lg bg-amber-50/70 border border-amber-200/80 grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
            <div>
              <div className="flex items-center space-x-1 rtl:space-x-reverse text-[11px] font-bold text-amber-900 uppercase">
                <Info className="w-3.5 h-3.5 text-amber-700" />
                <span>{t.assessmentTable.vatFivePercent}</span>
              </div>
              <p className="text-base font-bold font-mono text-amber-950 mt-0.5" dir="ltr">
                {formatCurrency(summary.totalVat ?? summary.totalGst, currency)}
              </p>
              <p className="text-[10px] text-amber-800/80">
                {language === 'ar'
                  ? 'محسوبة على البنود الخاضعة للضريبة كمرجع لعروض أسعار الورش والكراجات'
                  : 'Calculated on taxable items for garage quotation reference'}
              </p>
            </div>

            <div className={`border-t sm:border-t-0 ${isRTL ? 'sm:border-r sm:pr-3' : 'sm:border-l sm:pl-3'} border-amber-200 pt-2 sm:pt-0`}>
              <span className="text-[11px] font-bold text-slate-800 uppercase block">
                {t.assessmentTable.indicativeRepairCostWithVat}
              </span>
              <p className="text-base font-bold font-mono text-slate-900 mt-0.5" dir="ltr">
                {formatCurrency(summary.grossAssessment + (summary.totalVat ?? summary.totalGst), currency)}
              </p>
              <p className="text-[10px] text-slate-500">
                {language === 'ar'
                  ? 'إجمالي الخسارة المقدرة قبل الضريبة + ضريبة 5% المطبقة'
                  : 'Total assessed pre-VAT loss + applicable 5% VAT'}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Final Adjustments & Final Recommended Loss (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                {t.assessmentTable.adjustmentsTitle}
              </h4>
              <span className="text-xs text-slate-500">{t.assessmentTable.adjustmentsSubtitle}</span>
            </div>

            <div className="space-y-3 pt-3">
              {/* Policy Deductible */}
              <div className="flex items-center justify-between text-xs">
                <label className="text-slate-600 font-medium">{t.assessmentTable.policyExcessDeductible}</label>
                <div className="relative w-36">
                  <span className={`absolute ${isRTL ? 'right-2.5' : 'left-2.5'} top-1/2 -translate-y-1/2 text-slate-400 font-mono text-[10px]`}>{currency}</span>
                  <input
                    type="number"
                    min={0}
                    step={100}
                    dir="ltr"
                    value={adjustments.policyDeductible}
                    onChange={(e) =>
                      onChangeAdjustments({
                        ...adjustments,
                        policyDeductible: parseFloat(e.target.value) || 0,
                      })
                    }
                    className={`w-full text-right font-mono bg-slate-50 border border-slate-200 rounded py-1 ${isRTL ? 'pr-10 pl-2' : 'pl-10 pr-2'} text-xs font-semibold text-rose-600 focus:outline-none focus:ring-1 focus:ring-blue-500`}
                  />
                </div>
              </div>

              {/* Salvage Value */}
              <div className="flex items-center justify-between text-xs">
                <label className="text-slate-600 font-medium">{t.assessmentTable.salvageRecovery}</label>
                <div className="relative w-36">
                  <span className={`absolute ${isRTL ? 'right-2.5' : 'left-2.5'} top-1/2 -translate-y-1/2 text-slate-400 font-mono text-[10px]`}>{currency}</span>
                  <input
                    type="number"
                    min={0}
                    step={100}
                    dir="ltr"
                    value={adjustments.salvageValue}
                    onChange={(e) =>
                      onChangeAdjustments({
                        ...adjustments,
                        salvageValue: parseFloat(e.target.value) || 0,
                      })
                    }
                    className={`w-full text-right font-mono bg-slate-50 border border-slate-200 rounded py-1 ${isRTL ? 'pr-10 pl-2' : 'pl-10 pr-2'} text-xs font-semibold text-rose-600 focus:outline-none focus:ring-1 focus:ring-blue-500`}
                  />
                </div>
              </div>

              {/* Betterment */}
              <div className="flex items-center justify-between text-xs">
                <label className="text-slate-600 font-medium">{t.assessmentTable.bettermentDeduction}</label>
                <div className="relative w-36">
                  <span className={`absolute ${isRTL ? 'right-2.5' : 'left-2.5'} top-1/2 -translate-y-1/2 text-slate-400 font-mono text-[10px]`}>{currency}</span>
                  <input
                    type="number"
                    min={0}
                    step={50}
                    dir="ltr"
                    value={adjustments.betterment}
                    onChange={(e) =>
                      onChangeAdjustments({
                        ...adjustments,
                        betterment: parseFloat(e.target.value) || 0,
                      })
                    }
                    className={`w-full text-right font-mono bg-slate-50 border border-slate-200 rounded py-1 ${isRTL ? 'pr-10 pl-2' : 'pl-10 pr-2'} text-xs font-semibold text-rose-600 focus:outline-none focus:ring-1 focus:ring-blue-500`}
                  />
                </div>
              </div>

              {/* Other Deductions */}
              <div className="flex items-center justify-between text-xs">
                <label className="text-slate-600 font-medium">{t.assessmentTable.otherDeductions}</label>
                <div className="relative w-36">
                  <span className={`absolute ${isRTL ? 'right-2.5' : 'left-2.5'} top-1/2 -translate-y-1/2 text-slate-400 font-mono text-[10px]`}>{currency}</span>
                  <input
                    type="number"
                    min={0}
                    step={50}
                    dir="ltr"
                    value={adjustments.otherDeduction}
                    onChange={(e) =>
                      onChangeAdjustments({
                        ...adjustments,
                        otherDeduction: parseFloat(e.target.value) || 0,
                      })
                    }
                    className={`w-full text-right font-mono bg-slate-50 border border-slate-200 rounded py-1 ${isRTL ? 'pr-10 pl-2' : 'pl-10 pr-2'} text-xs font-semibold text-rose-600 focus:outline-none focus:ring-1 focus:ring-blue-500`}
                  />
                </div>
              </div>

              {/* Other Additions (Towing, spot survey allowance) */}
              <div className="flex items-center justify-between text-xs">
                <label className="text-slate-600 font-medium">{t.assessmentTable.additionalAllowances}</label>
                <div className="relative w-36">
                  <span className={`absolute ${isRTL ? 'right-2.5' : 'left-2.5'} top-1/2 -translate-y-1/2 text-slate-400 font-mono text-[10px]`}>{currency}</span>
                  <input
                    type="number"
                    min={0}
                    step={50}
                    dir="ltr"
                    value={adjustments.otherAddition}
                    onChange={(e) =>
                      onChangeAdjustments({
                        ...adjustments,
                        otherAddition: parseFloat(e.target.value) || 0,
                      })
                    }
                    className={`w-full text-right font-mono bg-slate-50 border border-slate-200 rounded py-1 ${isRTL ? 'pr-10 pl-2' : 'pl-10 pr-2'} text-xs font-semibold text-emerald-600 focus:outline-none focus:ring-1 focus:ring-blue-500`}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* FINAL RECOMMENDED LOSS HERO BANNER */}
          <div className="mt-4 p-5 rounded-xl bg-gradient-to-br from-blue-900 via-slate-900 to-slate-950 text-white shadow-md border border-blue-800/80 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold tracking-wider uppercase text-blue-300">
              <span>{t.assessmentTable.finalRecommendedLossPreVat}</span>
              <span className="bg-blue-500/30 text-blue-200 px-2 py-0.5 rounded text-[10px] border border-blue-400/30">
                {t.assessmentTable.insurerLiability}
              </span>
            </div>
            <div className="text-3xl font-extrabold font-mono text-white tracking-tight" dir="ltr">
              {formatCurrency(summary.finalRecommendedLoss, currency)}
            </div>
            <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-300 flex justify-between items-center">
              <span>{t.assessmentTable.indicativeSettlementWithVat}</span>
              <span className="font-mono font-bold text-white" dir="ltr">
                {formatCurrency(summary.finalRecommendedLoss + (summary.totalVat ?? summary.totalGst), currency)}
              </span>
            </div>
            <p className="text-[10px] text-slate-400 leading-tight">
              {language === 'ar'
                ? 'التقييم القانوني للخسائر معتمد ومطابق لوثيقة التأمين الموحدة للمركبات المعتمدة من مصرف الإمارات المركزي وهيئة التأمين.'
                : 'Statutory loss assessed in accordance with CBUAE / UAE Insurance Authority unified motor policy terms.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
