import React from 'react';
import { Car, Wrench, Shield, AlertTriangle, Eye, Sparkles, Tag, Plus, X } from 'lucide-react';
import { Claim, LossDetails, VehicleDetails } from '../../types';

interface VehicleLossTabProps {
  claim: Claim;
  onChangeVehicle: (updates: Partial<VehicleDetails>) => void;
  onChangeLoss: (updates: Partial<LossDetails>) => void;
  onNext: () => void;
  onPrev: () => void;
}

const COMMON_DAMAGED_PARTS_TAGS = [
  'Front Bumper',
  'Radiator Grille',
  'RH Headlamp',
  'LH Headlamp',
  'Bonnet',
  'Front Windshield',
  'AC Condenser',
  'Intercooler',
  'Radiator Support',
  'RH Fender',
  'LH Fender',
  'RH Front Door',
  'LH Front Door',
  'Rear Bumper',
  'Boot Lid / Tailgate',
  'RH Tail Lamp',
  'LH Tail Lamp',
  'Front Crossmember',
  'Suspension Lower Arm',
];

export const VehicleLossTab: React.FC<VehicleLossTabProps> = ({
  claim,
  onChangeVehicle,
  onChangeLoss,
  onNext,
  onPrev,
}) => {
  const [newPartTag, setNewPartTag] = React.useState('');

  const handleToggleTag = (tag: string) => {
    const current = claim.loss.damagedPartsIdentified || [];
    if (current.includes(tag)) {
      onChangeLoss({ damagedPartsIdentified: current.filter((t) => t !== tag) });
    } else {
      onChangeLoss({ damagedPartsIdentified: [...current, tag] });
    }
  };

  const handleAddCustomTag = () => {
    if (!newPartTag.trim()) return;
    const current = claim.loss.damagedPartsIdentified || [];
    if (!current.includes(newPartTag.trim())) {
      onChangeLoss({ damagedPartsIdentified: [...current, newPartTag.trim()] });
    }
    setNewPartTag('');
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      {/* Vehicle Particulars Section */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center space-x-2.5 border-b border-slate-100 pb-3">
          <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 font-bold">
            <Car className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Vehicle Technical Specifications & Mulkiya Particulars
            </h3>
            <p className="text-xs text-slate-500">
              UAE registration plate, chassis number (VIN), manufacturing year and insured vehicle valuation.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Plate / Reg Number <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={claim.vehicle.registrationNumber}
              onChange={(e) => onChangeVehicle({ registrationNumber: e.target.value.toUpperCase() })}
              placeholder="e.g. Dubai A 84920"
              className="w-full font-mono font-bold text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Make / Manufacturer <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={claim.vehicle.make}
              onChange={(e) => onChangeVehicle({ make: e.target.value })}
              placeholder="e.g. Toyota, Nissan, Mercedes"
              className="w-full text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Model & Trim <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={claim.vehicle.model}
              onChange={(e) => onChangeVehicle({ model: e.target.value })}
              placeholder="e.g. Land Cruiser 300 VXR"
              className="w-full text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Mfg. Year <span className="text-rose-500">*</span>
            </label>
            <input
              type="number"
              min={1995}
              max={new Date().getFullYear()}
              value={claim.vehicle.year}
              onChange={(e) => onChangeVehicle({ year: parseInt(e.target.value) || 2023 })}
              className="w-full font-mono text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-bold"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Chassis / VIN Number <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={claim.vehicle.vin || ''}
              onChange={(e) => onChangeVehicle({ vin: e.target.value.toUpperCase() })}
              placeholder="17-character VIN"
              className="w-full font-mono text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Engine Number
            </label>
            <input
              type="text"
              value={claim.vehicle.engineNumber || ''}
              onChange={(e) => onChangeVehicle({ engineNumber: e.target.value.toUpperCase() })}
              placeholder="e.g. V35A-FTS9921"
              className="w-full font-mono text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Sum Insured / Valuation (AED) <span className="text-rose-500">*</span>
            </label>
            <input
              type="number"
              step={5000}
              value={claim.vehicle.vehicleValue}
              onChange={(e) => onChangeVehicle({ vehicleValue: parseFloat(e.target.value) || 0 })}
              className="w-full font-mono font-bold text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Odometer Reading (km)
            </label>
            <input
              type="number"
              value={claim.vehicle.odometerReading || ''}
              onChange={(e) => onChangeVehicle({ odometerReading: parseInt(e.target.value) || 0 })}
              placeholder="e.g. 34200"
              className="w-full font-mono text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Fuel Type</label>
            <select
              value={claim.vehicle.fuelType || 'Petrol'}
              onChange={(e) => onChangeVehicle({ fuelType: e.target.value })}
              className="w-full text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            >
              <option value="Petrol">Super / Special (Petrol)</option>
              <option value="Diesel">Diesel</option>
              <option value="Electric (EV)">Electric (EV)</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Vehicle Color</label>
            <input
              type="text"
              value={claim.vehicle.color || ''}
              onChange={(e) => onChangeVehicle({ color: e.target.value })}
              placeholder="e.g. Pearl White"
              className="w-full text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Vehicle Class</label>
            <select
              value={claim.vehicle.vehicleClass || 'Private Passenger Car (Saloon/SUV)'}
              onChange={(e) => onChangeVehicle({ vehicleClass: e.target.value })}
              className="w-full text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            >
              <option value="Private Passenger Car (Saloon/SUV)">Private Passenger (Saloon / SUV)</option>
              <option value="Luxury / Exotic Vehicle">Luxury / Exotic Vehicle</option>
              <option value="Light Commercial (Van/Pickup)">Light Commercial (Van / Pickup)</option>
              <option value="Heavy Commercial (Truck/Trailer)">Heavy Commercial Vehicle</option>
              <option value="Motorcycle">Motorcycle</option>
            </select>
          </div>
        </div>
      </div>

      {/* Loss & Inspection Details Section */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center space-x-2.5 border-b border-slate-100 pb-3">
          <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 font-bold">
            <Wrench className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Survey Site, Agency Workshop & Inspection Details
            </h3>
            <p className="text-xs text-slate-500">Record survey appointment date, workshop / agency repairer name, and adjuster survey type.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Date of Inspection <span className="text-rose-500">*</span>
            </label>
            <input
              type="date"
              value={claim.loss.inspectionDate || claim.dateOfLoss}
              onChange={(e) => onChangeLoss({ inspectionDate: e.target.value })}
              className="w-full font-mono text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Survey Type
            </label>
            <select
              value={claim.loss.surveyType || 'Final Survey'}
              onChange={(e) => onChangeLoss({ surveyType: e.target.value })}
              className="w-full text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
            >
              <option value="Final Survey">Final Detailed Loss Assessment</option>
              <option value="Spot Survey">Spot Survey (Accident Site)</option>
              <option value="Re-Inspection">Re-Inspection (Post Repair)</option>
              <option value="Preliminary Loss Assessment">Preliminary Loss Estimate</option>
            </select>
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Survey Location / Workshop <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={claim.loss.surveyLocation || ''}
              onChange={(e) => onChangeLoss({ surveyLocation: e.target.value })}
              placeholder="e.g. Al-Futtaim Body Centre, Al Quoz, Dubai"
              className="w-full text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Damaged Parts Identified (Visual Tagger) */}
        <div className="pt-2 text-xs space-y-2">
          <label className="font-semibold text-slate-700 block">
            Damaged Components Identified During Inspection
          </label>
          <div className="flex flex-wrap gap-1.5 p-3 bg-slate-50 border border-slate-200 rounded-lg">
            {COMMON_DAMAGED_PARTS_TAGS.map((tag) => {
              const isSelected = (claim.loss.damagedPartsIdentified || []).includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleToggleTag(tag)}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition cursor-pointer flex items-center space-x-1 ${
                    isSelected
                      ? 'bg-blue-600 text-white font-semibold shadow-xs'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span>{tag}</span>
                  {isSelected && <X className="w-3 h-3 ml-1" />}
                </button>
              );
            })}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={newPartTag}
              onChange={(e) => setNewPartTag(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddCustomTag())}
              placeholder="Add other damaged component (press enter)..."
              className="flex-1 text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-1.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
            <button
              type="button"
              onClick={handleAddCustomTag}
              className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg text-xs font-semibold cursor-pointer"
            >
              + Add Tag
            </button>
          </div>
        </div>

        {/* Inspection Observations */}
        <div className="space-y-4 pt-2 text-xs">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Detailed Physical Inspection Observations
            </label>
            <textarea
              rows={3}
              value={claim.loss.inspectionObservations || ''}
              onChange={(e) => onChangeLoss({ inspectionObservations: e.target.value })}
              placeholder="Record structural alignment, paint scratch depths, fractured plastic brackets, radiator fin punctures..."
              className="w-full text-slate-900 bg-slate-50 border border-slate-300 rounded-lg p-3 text-xs leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Surveyor Technical Notes / Remarks
            </label>
            <textarea
              rows={2}
              value={claim.loss.surveyorNotes || ''}
              onChange={(e) => onChangeLoss({ surveyorNotes: e.target.value })}
              placeholder="Optional notes regarding previous un-repaired damages, tire tread depth, odometer tampering check..."
              className="w-full text-slate-900 bg-slate-50 border border-slate-300 rounded-lg p-3 text-xs leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Navigation buttons */}
      <div className="flex justify-between pt-2">
        <button
          onClick={onPrev}
          className="px-5 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition cursor-pointer"
        >
          &larr; Back to Claim Info
        </button>

        <button
          onClick={onNext}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-lg font-semibold text-xs shadow-xs transition cursor-pointer"
        >
          <span>Continue to Loss Assessment Schedule &rarr;</span>
        </button>
      </div>
    </div>
  );
};
