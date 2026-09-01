import React, { useState } from 'react';
import { User, ShieldCheck, Building, Phone, Mail, Award, CheckCircle2, Save } from 'lucide-react';
import { SurveyorProfile } from '../../types';

interface SurveyorProfileViewProps {
  profile: SurveyorProfile;
  onSaveProfile: (profile: SurveyorProfile) => void;
}

export const SurveyorProfileView: React.FC<SurveyorProfileViewProps> = ({
  profile,
  onSaveProfile,
}) => {
  const [formData, setFormData] = useState<SurveyorProfile>(profile);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Loss Adjuster Credentials & GCC Practice Profile
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Configure your professional Loss Adjuster credentials, UAE/GCC license ref, digital seal, and contact info appearing on official Motor Loss Assessment Reports.
          </p>
        </div>

        {saved && (
          <div className="flex items-center space-x-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg">
            <CheckCircle2 className="w-4 h-4" />
            <span>Profile Saved</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Licensing Details */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center space-x-2.5 border-b border-slate-100 pb-3">
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 font-bold">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                Loss Adjuster License Particulars
              </h3>
              <p className="text-xs text-slate-500">
                UAE / GCC Insurance Authority & Central Bank registered motor loss adjuster credentials.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">
                Adjuster Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full font-medium text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">
                License / Registration Number <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={formData.licenseNumber}
                onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
                className="w-full font-mono font-bold text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">
                Adjuster Category <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.licenseCategory}
                onChange={(e) => setFormData({ ...formData, licenseCategory: e.target.value })}
                className="w-full font-medium text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              >
                <option value="Senior Chartered Loss Adjuster (Motor, Property & Marine)">Senior Chartered Loss Adjuster (Motor, Property & Marine)</option>
                <option value="Licensed Motor Loss Adjuster (UAE)">Licensed Motor Loss Adjuster (UAE)</option>
                <option value="Technical Motor Surveyor (GCC)">Technical Motor Surveyor (GCC)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Firm & Office Details */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center space-x-2.5 border-b border-slate-100 pb-3">
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 font-bold">
              <Building className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                Loss Adjusting Firm & Registered Office
              </h3>
              <p className="text-xs text-slate-500">Official firm registration and regional coordinates.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="sm:col-span-2">
              <label className="font-semibold text-slate-700 block mb-1">
                Firm / Practice Name
              </label>
              <input
                type="text"
                value={formData.firmName}
                onChange={(e) => setFormData({ ...formData, firmName: e.target.value })}
                className="w-full font-bold text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">
                Default Currency & Tax
              </label>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={formData.currency || 'AED'}
                  onChange={(e) => setFormData({ ...formData, currency: e.target.value as any })}
                  className="w-full font-medium text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                >
                  <option value="AED">AED (UAE)</option>
                  <option value="SAR">SAR (KSA)</option>
                  <option value="QAR">QAR (Qatar)</option>
                  <option value="BHD">BHD (Bahrain)</option>
                  <option value="KWD">KWD (Kuwait)</option>
                  <option value="OMR">OMR (Oman)</option>
                  <option value="USD">USD ($)</option>
                </select>
                <div className="flex items-center px-3 py-2 bg-slate-100 border border-slate-300 rounded-lg font-mono text-slate-700">
                  5% VAT
                </div>
              </div>
            </div>

            <div className="sm:col-span-3">
              <label className="font-semibold text-slate-700 block mb-1">
                Registered Office Address (UAE / GCC)
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Phone Number</label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full font-mono text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Official Seal Stamp Caption</label>
              <input
                type="text"
                value={formData.sealText || ''}
                onChange={(e) => setFormData({ ...formData, sealText: e.target.value })}
                className="w-full font-mono text-slate-900 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-semibold text-xs shadow-xs transition cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Adjuster Credentials</span>
          </button>
        </div>
      </form>
    </div>
  );
};
