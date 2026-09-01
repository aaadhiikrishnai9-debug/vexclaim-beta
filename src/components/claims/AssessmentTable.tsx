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
  const [showPresetsDropdown, setShowPresetsDropdown] = useState(false);

  const handleAddItem = () => {
    const newItem = calculateItemRow({
      partName: '',
      material: 'Metal',
      damage: 'Impact damage',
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
      partName: `${item.partName} (Copy)`,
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
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 font-bold">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-base font-bold text-slate-900">Itemized Loss Assessment Schedule</h3>
              <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full uppercase tracking-wider">
                Pre-VAT Assessment
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Assessed Loss is calculated on a pre-VAT basis. VAT (5%) is calculated separately for repair reference.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
          {/* Preset Picker Dropdown */}
          <div className="relative">
            <button
              id="btn-add-part-preset"
              onClick={() => setShowPresetsDropdown(!showPresetsDropdown)}
              className="flex items-center space-x-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-slate-500" />
              <span>Add Part Preset</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {showPresetsDropdown && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-30 max-h-96 overflow-y-auto">
                <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  GCC Standard Parts ({currency})
                </div>
                {COMMON_PART_PRESETS.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAddPreset(p)}
                    className="w-full text-left px-3 py-2 text-xs hover:bg-blue-50 flex items-center justify-between group cursor-pointer"
                  >
                    <div>
                      <div className="font-semibold text-slate-800 group-hover:text-blue-600">{p.name}</div>
                      <div className="text-[10px] text-slate-400">{p.material} • {p.decision}</div>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 group-hover:text-blue-600 font-semibold">
                      +{formatCurrency(p.claimed, currency)}
                    </span>
                  </button>
                ))}

                <div className="border-t border-slate-100 mt-2 pt-2 px-3 pb-1">
                  <button
                    onClick={handleLoadBenchmarkScenario}
                    className="w-full text-left p-2 rounded-lg bg-blue-50 hover:bg-blue-100 transition text-xs flex items-center justify-between group cursor-pointer"
                  >
                    <div>
                      <span className="font-bold text-blue-900 block">Load Benchmark Scenario</span>
                      <span className="text-[10px] text-blue-600">AED 187,380 Pre-VAT + 5% VAT</span>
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
            title="Auto-calculate standard depreciation according to material type and vehicle age"
            className="flex items-center space-x-1.5 px-3 py-2 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
          >
            <Shield className="w-3.5 h-3.5 text-blue-600" />
            <span>Standard Depreciation</span>
          </button>

          <button
            id="btn-add-item-row"
            onClick={handleAddItem}
            className="flex items-center space-x-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Part Row</span>
          </button>
        </div>
      </div>

      {/* Main Editable Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-white text-[11px] uppercase tracking-wider font-semibold border-b border-slate-800 select-none">
              <tr>
                <th className="py-3 px-3 w-8 text-center text-slate-400">#</th>
                <th className="py-3 px-3 min-w-[170px]">Part Name & Damage Description</th>
                <th className="py-3 px-2 w-28">Material</th>
                <th className="py-3 px-2 w-24">Decision</th>
                <th className="py-3 px-2 w-14 text-center">Qty</th>
                <th className="py-3 px-2 w-24 text-right">Claimed ({currency})</th>
                <th className="py-3 px-2 w-24 text-right">Assessed Unit ({currency})</th>
                <th className="py-3 px-2 w-20 text-right">Depr %</th>
                <th className="py-3 px-2 w-24 text-right">Net Parts ({currency})</th>
                <th className="py-3 px-2 w-20 text-right">Labour ({currency})</th>
                <th className="py-3 px-2 w-20 text-right">Paint ({currency})</th>
                <th className="py-3 px-2 w-20 text-right">Other ({currency})</th>
                <th className="py-3 px-2 w-16 text-center">VAT Rate</th>
                <th className="py-3 px-2 w-24 text-right text-slate-300">VAT (5%)</th>
                <th className="py-3 px-3 w-28 text-right bg-slate-800 text-white">
                  Assessed Loss (Pre-VAT)
                </th>
                <th className="py-3 px-2 w-16 text-center no-print">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {items.length === 0 ? (
                <tr>
                  <td colSpan={16} className="py-12 text-center text-slate-400">
                    <div className="max-w-md mx-auto space-y-3">
                      <Wrench className="w-10 h-10 text-slate-300 mx-auto" />
                      <h4 className="text-sm font-bold text-slate-700">No Assessment Line Items Yet</h4>
                      <p className="text-xs text-slate-500">
                        Click &ldquo;Add Part Row&rdquo; or pick from &ldquo;Part Presets&rdquo; to populate the loss schedule with parts, materials, and tariffs.
                      </p>
                      <button
                        onClick={handleAddItem}
                        className="inline-flex items-center space-x-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg shadow-xs cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add First Item</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                items.map((item, index) => {
                  const isTaxable = item.isTaxable !== false;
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
                          placeholder="e.g. Front Bumper Outer Cover"
                          value={item.partName}
                          onChange={(e) => handleUpdateItem(index, { partName: e.target.value })}
                          className="w-full font-semibold text-slate-900 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:outline-none px-1 py-0.5 rounded text-xs"
                        />
                        <input
                          type="text"
                          placeholder="Damage details (e.g. cracked valance, torn brackets)"
                          value={item.damage}
                          onChange={(e) => handleUpdateItem(index, { damage: e.target.value })}
                          className="w-full text-[11px] text-slate-500 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:outline-none px-1 py-0.5 rounded mt-0.5"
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
                          <option value="Plastic">Plastic ({getRecommendedDepreciation('Plastic', vehicleYear)}%)</option>
                          <option value="Metal">Metal ({getRecommendedDepreciation('Metal', vehicleYear)}%)</option>
                          <option value="Glass">Glass (0%)</option>
                          <option value="Fibre Glass">Fibre Glass (20%)</option>
                          <option value="Rubber">Rubber (25%)</option>
                          <option value="Electronic">Electronic ({getRecommendedDepreciation('Electronic', vehicleYear)}%)</option>
                          <option value="Mechanical">Mechanical (10%)</option>
                          <option value="None">None (Labour/Paint)</option>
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
                          <option value="Replace">Replace</option>
                          <option value="Repair">Repair</option>
                          <option value="Polish/Align">Align/Polish</option>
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
                      <td className="py-2.5 px-2 text-right">
                        <input
                          type="number"
                          min={0}
                          step={100}
                          value={item.claimedAmount || ''}
                          placeholder="0"
                          onChange={(e) =>
                            handleUpdateItem(index, { claimedAmount: parseFloat(e.target.value) || 0 })
                          }
                          className="w-24 text-right font-mono bg-slate-50 border border-slate-200 rounded py-1 px-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </td>

                      {/* Assessed Unit Price */}
                      <td className="py-2.5 px-2 text-right">
                        <input
                          type="number"
                          min={0}
                          step={100}
                          value={item.assessedUnitPrice || ''}
                          placeholder="0"
                          onChange={(e) =>
                            handleUpdateItem(index, { assessedUnitPrice: parseFloat(e.target.value) || 0 })
                          }
                          className="w-24 text-right font-mono font-semibold text-slate-900 bg-white border border-slate-300 rounded py-1 px-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </td>

                      {/* Depreciation % */}
                      <td className="py-2.5 px-2 text-right">
                        <div className="flex items-center justify-end space-x-1">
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
                      <td className="py-2.5 px-2 text-right font-mono font-medium text-slate-900">
                        {formatCurrency(item.netPartsCost, currency)}
                      </td>

                      {/* Labour Cost */}
                      <td className="py-2.5 px-2 text-right">
                        <input
                          type="number"
                          min={0}
                          step={50}
                          value={item.labourCost || ''}
                          placeholder="0"
                          onChange={(e) =>
                            handleUpdateItem(index, { labourCost: parseFloat(e.target.value) || 0 })
                          }
                          className="w-16 text-right font-mono bg-slate-50 border border-slate-200 rounded py-1 px-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </td>

                      {/* Paint Cost */}
                      <td className="py-2.5 px-2 text-right">
                        <input
                          type="number"
                          min={0}
                          step={50}
                          value={item.paintCost || ''}
                          placeholder="0"
                          onChange={(e) =>
                            handleUpdateItem(index, { paintCost: parseFloat(e.target.value) || 0 })
                          }
                          className="w-16 text-right font-mono bg-slate-50 border border-slate-200 rounded py-1 px-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </td>

                      {/* Other Charges */}
                      <td className="py-2.5 px-2 text-right">
                        <input
                          type="number"
                          min={0}
                          step={25}
                          value={item.otherCharges || ''}
                          placeholder="0"
                          onChange={(e) =>
                            handleUpdateItem(index, { otherCharges: parseFloat(e.target.value) || 0 })
                          }
                          className="w-16 text-right font-mono bg-slate-50 border border-slate-200 rounded py-1 px-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </td>

                      {/* VAT Rate */}
                      <td className="py-2.5 px-2 text-center">
                        <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                          5%
                        </span>
                      </td>

                      {/* VAT Amount (Separately displayed for repair cost reference) */}
                      <td className="py-2.5 px-2 text-right font-mono text-xs text-slate-600 bg-slate-50/50">
                        {formatCurrency(item.vatAmount, currency)}
                      </td>

                      {/* Final Assessed Line Cost (PRE-VAT Loss Assessment) */}
                      <td className="py-2.5 px-3 text-right font-mono font-bold text-slate-900 bg-slate-100/70">
                        {formatCurrency(item.finalAssessedAmount, currency)}
                      </td>

                      {/* Actions */}
                      <td className="py-2.5 px-2 text-center no-print">
                        <div className="flex items-center justify-center space-x-1">
                          <button
                            onClick={() => handleDuplicateItem(index)}
                            title="Duplicate item row"
                            className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded transition cursor-pointer"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteItem(index)}
                            title="Remove item"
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
                  <td colSpan={5} className="py-3 px-4 text-left uppercase text-[11px] tracking-wider text-slate-600">
                    Assessment Subtotals ({items.length} Items)
                  </td>
                  <td className="py-3 px-2 text-right font-mono text-xs">
                    {formatCurrency(summary.totalClaimedAmount, currency)}
                  </td>
                  <td className="py-3 px-2 text-right font-mono text-xs">
                    {formatCurrency(summary.totalAssessedPartsGross, currency)}
                  </td>
                  <td className="py-3 px-2 text-right font-mono text-xs text-rose-600">
                    -{formatCurrency(summary.totalDepreciation, currency)}
                  </td>
                  <td className="py-3 px-2 text-right font-mono text-xs text-blue-700">
                    {formatCurrency(summary.totalNetParts, currency)}
                  </td>
                  <td className="py-3 px-2 text-right font-mono text-xs">
                    {formatCurrency(summary.totalLabour, currency)}
                  </td>
                  <td className="py-3 px-2 text-right font-mono text-xs">
                    {formatCurrency(summary.totalPaint, currency)}
                  </td>
                  <td className="py-3 px-2 text-right font-mono text-xs">
                    {formatCurrency(summary.totalOtherCharges, currency)}
                  </td>
                  <td className="py-3 px-2 text-center text-[11px] font-bold text-blue-700">
                    5%
                  </td>
                  <td className="py-3 px-2 text-right font-mono text-xs text-slate-700 font-bold">
                    {formatCurrency(summary.totalVat ?? summary.totalGst, currency)}
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-sm font-bold text-slate-950 bg-slate-200/90">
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
                Financial Assessment Summary
              </h4>
              <p className="text-[11px] text-slate-500">Official Pre-VAT Loss Evaluation & Separate VAT Visibility</p>
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono">
              Pre-VAT Standard
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
              <span className="text-[11px] text-slate-500 uppercase font-semibold">Claimed Amount</span>
              <p className="text-base font-bold font-mono text-slate-800 mt-1">
                {formatCurrency(summary.totalClaimedAmount, currency)}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
              <span className="text-[11px] text-slate-500 uppercase font-semibold">Assessed Gross Parts</span>
              <p className="text-base font-bold font-mono text-slate-800 mt-1">
                {formatCurrency(summary.totalAssessedPartsGross, currency)}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-rose-50/60 border border-rose-100">
              <span className="text-[11px] text-rose-700 uppercase font-semibold">Total Depreciation</span>
              <p className="text-base font-bold font-mono text-rose-700 mt-1">
                -{formatCurrency(summary.totalDepreciation, currency)}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-blue-50/60 border border-blue-100">
              <span className="text-[11px] text-blue-700 uppercase font-semibold">Net Parts Cost</span>
              <p className="text-base font-bold font-mono text-blue-800 mt-1">
                {formatCurrency(summary.totalNetParts, currency)}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
              <span className="text-[11px] text-slate-500 uppercase font-semibold">Labour Allowed</span>
              <p className="text-base font-bold font-mono text-slate-800 mt-1">
                {formatCurrency(summary.totalLabour, currency)}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
              <span className="text-[11px] text-slate-500 uppercase font-semibold">Paint Allowed</span>
              <p className="text-base font-bold font-mono text-slate-800 mt-1">
                {formatCurrency(summary.totalPaint, currency)}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
              <span className="text-[11px] text-slate-500 uppercase font-semibold">Other / Towing / Gas</span>
              <p className="text-base font-bold font-mono text-slate-800 mt-1">
                {formatCurrency(summary.totalOtherCharges, currency)}
              </p>
            </div>

            {/* Official Assessed Loss (Pre-VAT) */}
            <div className="sm:col-span-2 p-3.5 rounded-lg bg-slate-900 text-white border border-slate-800 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-blue-300 uppercase font-bold tracking-wider">
                  Total Assessed Loss (Pre-VAT)
                </span>
                <span className="text-[10px] bg-blue-500/20 text-blue-200 px-1.5 py-0.5 rounded border border-blue-400/20 font-semibold">
                  Official Assessment
                </span>
              </div>
              <p className="text-xl font-extrabold font-mono text-white mt-1">
                {formatCurrency(summary.grossAssessment, currency)}
              </p>
              <p className="text-[10px] text-slate-400 mt-0.5">
                Net Parts + Labour + Paint + Other Charges
              </p>
            </div>
          </div>

          {/* Separate VAT & Indicative Repair Cost Reference Section */}
          <div className="p-3.5 rounded-lg bg-amber-50/70 border border-amber-200/80 grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
            <div>
              <div className="flex items-center space-x-1 text-[11px] font-bold text-amber-900 uppercase">
                <Info className="w-3.5 h-3.5 text-amber-700" />
                <span>VAT @ 5% — Repair Reference</span>
              </div>
              <p className="text-base font-bold font-mono text-amber-950 mt-0.5">
                {formatCurrency(summary.totalVat ?? summary.totalGst, currency)}
              </p>
              <p className="text-[10px] text-amber-800/80">
                Calculated on taxable items for garage quotation reference
              </p>
            </div>

            <div className="border-t sm:border-t-0 sm:border-l border-amber-200 pt-2 sm:pt-0 sm:pl-3">
              <span className="text-[11px] font-bold text-slate-800 uppercase block">
                Indicative Repair Cost (Incl. VAT)
              </span>
              <p className="text-base font-bold font-mono text-slate-900 mt-0.5">
                {formatCurrency(summary.grossAssessment + (summary.totalVat ?? summary.totalGst), currency)}
              </p>
              <p className="text-[10px] text-slate-500">
                Total assessed pre-VAT loss + applicable 5% VAT
              </p>
            </div>
          </div>
        </div>

        {/* Right: Final Adjustments & Final Recommended Loss (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                Policy Excess & Loss Adjustments
              </h4>
              <span className="text-xs text-slate-500">Statutory Deductions</span>
            </div>

            <div className="space-y-3 pt-3">
              {/* Policy Deductible */}
              <div className="flex items-center justify-between text-xs">
                <label className="text-slate-600 font-medium">Policy Excess / Deductible (-)</label>
                <div className="relative w-36">
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-[10px]">{currency}</span>
                  <input
                    type="number"
                    min={0}
                    step={100}
                    value={adjustments.policyDeductible}
                    onChange={(e) =>
                      onChangeAdjustments({
                        ...adjustments,
                        policyDeductible: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="w-full text-right font-mono bg-slate-50 border border-slate-200 rounded py-1 pl-10 pr-2 text-xs font-semibold text-rose-600 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Salvage Value */}
              <div className="flex items-center justify-between text-xs">
                <label className="text-slate-600 font-medium">Salvage Value / Wreck Scrap (-)</label>
                <div className="relative w-36">
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-[10px]">{currency}</span>
                  <input
                    type="number"
                    min={0}
                    step={100}
                    value={adjustments.salvageValue}
                    onChange={(e) =>
                      onChangeAdjustments({
                        ...adjustments,
                        salvageValue: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="w-full text-right font-mono bg-slate-50 border border-slate-200 rounded py-1 pl-10 pr-2 text-xs font-semibold text-rose-600 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Betterment */}
              <div className="flex items-center justify-between text-xs">
                <label className="text-slate-600 font-medium">Betterment / Wear & Tear (-)</label>
                <div className="relative w-36">
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-[10px]">{currency}</span>
                  <input
                    type="number"
                    min={0}
                    step={50}
                    value={adjustments.betterment}
                    onChange={(e) =>
                      onChangeAdjustments({
                        ...adjustments,
                        betterment: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="w-full text-right font-mono bg-slate-50 border border-slate-200 rounded py-1 pl-10 pr-2 text-xs font-semibold text-rose-600 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Other Deductions */}
              <div className="flex items-center justify-between text-xs">
                <label className="text-slate-600 font-medium">Other Deduction (-)</label>
                <div className="relative w-36">
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-[10px]">{currency}</span>
                  <input
                    type="number"
                    min={0}
                    step={50}
                    value={adjustments.otherDeduction}
                    onChange={(e) =>
                      onChangeAdjustments({
                        ...adjustments,
                        otherDeduction: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="w-full text-right font-mono bg-slate-50 border border-slate-200 rounded py-1 pl-10 pr-2 text-xs font-semibold text-rose-600 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Other Additions (Towing, spot survey allowance) */}
              <div className="flex items-center justify-between text-xs">
                <label className="text-slate-600 font-medium">Other Addition / Towing (+)</label>
                <div className="relative w-36">
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-[10px]">{currency}</span>
                  <input
                    type="number"
                    min={0}
                    step={50}
                    value={adjustments.otherAddition}
                    onChange={(e) =>
                      onChangeAdjustments({
                        ...adjustments,
                        otherAddition: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="w-full text-right font-mono bg-slate-50 border border-slate-200 rounded py-1 pl-10 pr-2 text-xs font-semibold text-emerald-600 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* FINAL RECOMMENDED LOSS HERO BANNER */}
          <div className="mt-4 p-5 rounded-xl bg-gradient-to-br from-blue-900 via-slate-900 to-slate-950 text-white shadow-md border border-blue-800/80 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold tracking-wider uppercase text-blue-300">
              <span>Final Recommended Loss (Pre-VAT)</span>
              <span className="bg-blue-500/30 text-blue-200 px-2 py-0.5 rounded text-[10px] border border-blue-400/30">
                Official Liability
              </span>
            </div>
            <div className="text-3xl font-extrabold font-mono text-white tracking-tight">
              {formatCurrency(summary.finalRecommendedLoss, currency)}
            </div>
            <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-300 flex justify-between items-center">
              <span>Indicative Settlement with VAT:</span>
              <span className="font-mono font-bold text-white">
                {formatCurrency(summary.finalRecommendedLoss + (summary.totalVat ?? summary.totalGst), currency)}
              </span>
            </div>
            <p className="text-[10px] text-slate-400 leading-tight">
              Statutory loss assessed in accordance with CBUAE / UAE Insurance Authority unified motor policy terms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
