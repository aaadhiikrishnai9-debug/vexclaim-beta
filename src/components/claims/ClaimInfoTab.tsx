import React from 'react';
import { FileText, Shield, User, Calendar, MapPin, AlertCircle, Sparkles } from 'lucide-react';
import { Claim } from '../../types';
import { useLanguage } from '../../i18n/LanguageContext';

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

const CAUSE_OPTIONS_EN = [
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

const CAUSE_OPTIONS_AR = [
  'تصادم أمامي مع حاجز الطريق أو الرصيف على الطريق السريع',
  'تصادم خلفي في حركة المرور الكثيفة',
  'تصادم جانبي عند دوار أو تقاطع مروري',
  'تصادم مباشر أثناء التجاوز',
  'تدهور أو فقدان توازن بعد مناورة تفادي مفاجئة',
  'ارتطام بأجسام أو حطام صلب على الطريق السريع',
  'ارتطام سفلي في الكثبان الرملية أو الطرق الوعرة',
  'أضرار مياه الأمطار أو السيول والفيضانات المفاجئة',
  'تصادم بسبب انعدام الرؤية في عاصفة رملية وتطاير الحصى',
  'صدم وهروب أثناء الوقوف النظامي في المواقف',
];

export const ClaimInfoTab: React.FC<ClaimInfoTabProps> = ({
  claim,
  onChangeClaim,
  onNext,
}) => {
  const { t, language, isRTL } = useLanguage();
  const causeOptions = language === 'ar' ? CAUSE_OPTIONS_AR : CAUSE_OPTIONS_EN;

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      {/* Policy & Insurer Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center space-x-2.5 rtl:space-x-reverse border-b border-slate-100 pb-3">
          <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 font-bold">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              {t.claimInfo.sectionTitle}
            </h3>
            <p className="text-xs text-slate-500">{t.claimInfo.sectionSubtitle}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              {t.claimInfo.claimNumberLabel} <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={claim.claimNumber}
              onChange={(e) => onChangeClaim({ claimNumber: e.target.value })}
              placeholder={t.claimInfo.claimNumberPlaceholder}
              className="w-full font-mono font-bold text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              dir="ltr"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              {t.claimInfo.policyNumberLabel} <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={claim.policyNumber}
              onChange={(e) => onChangeClaim({ policyNumber: e.target.value })}
              placeholder={t.claimInfo.policyNumberPlaceholder}
              className="w-full font-mono text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              dir="ltr"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              {t.claimInfo.insurerLabel} <span className="text-rose-500">*</span>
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
        <div className="flex items-center space-x-2.5 rtl:space-x-reverse border-b border-slate-100 pb-3">
          <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 font-bold">
            <User className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              {t.claimInfo.insuredSectionTitle}
            </h3>
            <p className="text-xs text-slate-500">{t.claimInfo.insuredSectionSubtitle}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              {t.claimInfo.insuredNameLabel} <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={claim.insuredName}
              onChange={(e) => onChangeClaim({ insuredName: e.target.value })}
              placeholder={t.claimInfo.insuredNamePlaceholder}
              className="w-full text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              {t.claimInfo.insuredPhoneLabel}
            </label>
            <input
              type="text"
              value={claim.insuredPhone || ''}
              onChange={(e) => onChangeClaim({ insuredPhone: e.target.value })}
              placeholder={t.claimInfo.insuredPhonePlaceholder}
              className="w-full font-mono text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              dir="ltr"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              {t.claimInfo.insuredEmailLabel}
            </label>
            <input
              type="email"
              value={claim.insuredEmail || ''}
              onChange={(e) => onChangeClaim({ insuredEmail: e.target.value })}
              placeholder={t.claimInfo.insuredEmailPlaceholder}
              className="w-full text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              dir="ltr"
            />
          </div>
        </div>
      </div>

      {/* Incident & Loss Circumstances */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center space-x-2.5 rtl:space-x-reverse border-b border-slate-100 pb-3">
          <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 font-bold">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              {t.claimInfo.incidentSectionTitle}
            </h3>
            <p className="text-xs text-slate-500">{t.claimInfo.incidentSectionSubtitle}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              {t.claimInfo.dateOfLossLabel} <span className="text-rose-500">*</span>
            </label>
            <input
              type="date"
              value={claim.dateOfLoss}
              onChange={(e) => onChangeClaim({ dateOfLoss: e.target.value })}
              className="w-full font-mono text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              dir="ltr"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              {t.claimInfo.timeOfLossLabel}
            </label>
            <input
              type="text"
              value={claim.timeOfLoss || ''}
              onChange={(e) => onChangeClaim({ timeOfLoss: e.target.value })}
              placeholder={language === 'ar' ? 'مثال: 14:30' : 'e.g. 14:30 hrs'}
              className="w-full text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              {t.claimInfo.locationOfLossLabel} <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={claim.locationOfLoss}
              onChange={(e) => onChangeClaim({ locationOfLoss: e.target.value })}
              placeholder={t.claimInfo.locationOfLossPlaceholder}
              className="w-full text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
        </div>

        <div className="space-y-4 pt-2 text-xs">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              {t.claimInfo.causeOfLossLabel} <span className="text-rose-500">*</span>
            </label>
            <div className="flex gap-2">
              <select
                value={claim.causeOfLoss}
                onChange={(e) => onChangeClaim({ causeOfLoss: e.target.value })}
                className="w-full text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
              >
                {causeOptions.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              {t.claimInfo.incidentDescriptionLabel}
            </label>
            <textarea
              rows={3}
              value={claim.incidentDescription}
              onChange={(e) => onChangeClaim({ incidentDescription: e.target.value })}
              placeholder={t.claimInfo.incidentDescriptionPlaceholder}
              className="w-full text-slate-900 bg-slate-50 border border-slate-300 rounded-lg p-3 text-xs leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Navigation footer */}
      <div className="flex justify-end pt-2">
        <button
          onClick={onNext}
          className="flex items-center space-x-2 rtl:space-x-reverse bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-lg font-semibold text-xs shadow-xs transition cursor-pointer"
        >
          <span>
            {language === 'ar' ? 'الانتقال إلى بيانات المركبة والحادث ←' : 'Continue to Vehicle & Loss Details →'}
          </span>
        </button>
      </div>
    </div>
  );
};
