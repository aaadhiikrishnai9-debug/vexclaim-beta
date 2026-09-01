import React from 'react';
import { FileText, Shield, User, Calendar, MapPin, AlertCircle, Sparkles } from 'lucide-react';
import { Claim } from '../../types';

interface ClaimInfoTabProps {
  claim: Claim;
  onChangeClaim: (updates: Partial<Claim>) => void;
  onNext: () => void;
}

const INSURER_OPTIONS = [
  'Oman Insurance Company (Sukoon)',
  'Orient Insurance PJSC',
  'Abu Dhabi National Insurance Company (ADNIC)',
  'Dubai Insurance Company PJSC',
  'Tawuniya (Company for Cooperative Insurance)',
  'Al Sagr National Insurance Co.',
  'Qatar Insurance Company (QIC)',
  'Al Ain Ahlia Insurance Co.',
  'Dubai National Insurance & Reinsurance (DNIR)',
  'Salama Islamic Arab Insurance',
  'AXA Gulf / GIG Gulf',
  'Alliance Insurance PSC',
  'Emirates Insurance Company',
  'Watania International Holding',
];

const CAUSE_OPTIONS = [
  'Frontal Collision with road barrier / curb on highway',
  'Rear-End collision in heavy highway traffic',
  'Side-impact T-bone collision at roundabout / intersection',
  'Head-on collision during overtake',
  'Rollover / stability loss after evasive maneuver',
  'Debris / foreign object road impact on expressway',
  'Desert dune / off-road underside impact',
  'Waterlogging / rainwater flash flood damage',
  'Sandstorm visibility collision / gravel pitting',
  'Parked vehicle hit-and-run in parking bay',
];

export const ClaimInfoTab: React.FC<ClaimInfoTabProps> = ({
  claim,
  onChangeClaim,
  onNext,
}) => {
  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      {/* Policy & Insurer Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center space-x-2.5 border-b border-slate-100 pb-3">
          <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 font-bold">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Policy & Insurance Identification
            </h3>
            <p className="text-xs text-slate-500">Record insurer, policy contract number, and claim reference identifier.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Claim Number <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={claim.claimNumber}
              onChange={(e) => onChangeClaim({ claimNumber: e.target.value })}
              placeholder="e.g. CLM-2025-08491"
              className="w-full font-mono font-bold text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Policy Number <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={claim.policyNumber}
              onChange={(e) => onChangeClaim({ policyNumber: e.target.value })}
              placeholder="e.g. POL-9821034-01"
              className="w-full font-mono text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Insurance Company <span className="text-rose-500">*</span>
            </label>
            <select
              value={claim.insurer}
              onChange={(e) => onChangeClaim({ insurer: e.target.value })}
              className="w-full font-medium text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            >
              {INSURER_OPTIONS.map((ins) => (
                <option key={ins} value={ins}>
                  {ins}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Insured Particulars */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center space-x-2.5 border-b border-slate-100 pb-3">
          <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 font-bold">
            <User className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Insured / Policyholder Particulars
            </h3>
            <p className="text-xs text-slate-500">Contact details and identity of the registered insured owner.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Insured Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={claim.insuredName}
              onChange={(e) => onChangeClaim({ insuredName: e.target.value })}
              placeholder="e.g. Tariq Al Mansoori"
              className="w-full text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Contact Phone Number
            </label>
            <input
              type="text"
              value={claim.insuredPhone || ''}
              onChange={(e) => onChangeClaim({ insuredPhone: e.target.value })}
              placeholder="+971 50 123 4567"
              className="w-full font-mono text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={claim.insuredEmail || ''}
              onChange={(e) => onChangeClaim({ insuredEmail: e.target.value })}
              placeholder="insured@example.com"
              className="w-full text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Incident & Loss Circumstances */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center space-x-2.5 border-b border-slate-100 pb-3">
          <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 font-bold">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Date, Location & Cause of Loss
            </h3>
            <p className="text-xs text-slate-500">Record when, where, and how the road accident or loss incident occurred.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Date of Loss <span className="text-rose-500">*</span>
            </label>
            <input
              type="date"
              value={claim.dateOfLoss}
              onChange={(e) => onChangeClaim({ dateOfLoss: e.target.value })}
              className="w-full font-mono text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Time of Loss
            </label>
            <input
              type="text"
              value={claim.timeOfLoss || ''}
              onChange={(e) => onChangeClaim({ timeOfLoss: e.target.value })}
              placeholder="e.g. 14:30 hrs"
              className="w-full text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Location of Accident <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={claim.locationOfLoss}
              onChange={(e) => onChangeClaim({ locationOfLoss: e.target.value })}
              placeholder="e.g. Sheikh Zayed Road (E11), Near Trade Centre, Dubai"
              className="w-full text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
        </div>

        <div className="space-y-4 pt-2 text-xs">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Cause of Loss (Primary Hazard) <span className="text-rose-500">*</span>
            </label>
            <div className="flex gap-2">
              <select
                value={claim.causeOfLoss}
                onChange={(e) => onChangeClaim({ causeOfLoss: e.target.value })}
                className="w-full text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
              >
                {CAUSE_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Detailed Incident Description
            </label>
            <textarea
              rows={3}
              value={claim.incidentDescription}
              onChange={(e) => onChangeClaim({ incidentDescription: e.target.value })}
              placeholder="Provide a chronological narrative of the accident as narrated by the insured driver and corroborated by police GD/FIR or workshop entry..."
              className="w-full text-slate-900 bg-slate-50 border border-slate-300 rounded-lg p-3 text-xs leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Navigation footer */}
      <div className="flex justify-end pt-2">
        <button
          onClick={onNext}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-lg font-semibold text-xs shadow-xs transition cursor-pointer"
        >
          <span>Continue to Vehicle & Loss Details &rarr;</span>
        </button>
      </div>
    </div>
  );
};
