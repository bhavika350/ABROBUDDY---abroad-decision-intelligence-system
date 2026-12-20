import React from 'react';
import { User, GraduationCap, Compass, Sun, Train, ArrowRight, ArrowLeft, Check, Sparkles } from 'lucide-react';

export default function StepProfile({
  profile,
  onChangeProfile,
  onNext,
  onBack,
  selectedUni
}) {
  const applyPreset = () => {
    onChangeProfile({
      academic_background: "Bachelor of Technology in Computer Science & Engineering",
      academic_score: "8.6 CGPA / 3.7 Equivalent",
      primary_interest: "Machine Learning & Distributed Systems",
      climate_preference: "Temperate / Four-Season",
      transit_preference: "Public Transit & Walkable Metro",
      housing_preference: "Off-Campus Shared Apartment"
    });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      
      {/* Step Header */}
      <div className="text-center mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-[#1F06AC] bg-[#1F06AC]/10 px-3 py-1 rounded-full border border-[#1F06AC]/20">
          Step 4 of 7
        </span>
        <h2 className="text-3xl font-extrabold text-[#1F06AC] mt-3">
          Your Student & Lifestyle Profile
        </h2>
        <p className="text-slate-600 text-sm mt-2 max-w-lg mx-auto">
          Personalize the assessment for <span className="text-[#1F06AC] font-semibold">{selectedUni?.name}</span> to evaluate lifestyle compatibility and academic fit.
        </p>

        {/* Demo Fast-fill button */}
        <button
          type="button"
          onClick={applyPreset}
          className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#1F06AC]/10 text-[#1F06AC] border border-[#1F06AC]/20 hover:bg-[#1F06AC]/20 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#5882E8]" />
          <span>Auto-fill Presentation Demo Profile</span>
        </button>
      </div>

      {/* Form Container */}
      <div className="glass-card p-6 rounded-2xl border border-slate-200 space-y-6">
        
        {/* Section 1: Academic Background */}
        <div>
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-200">
            <GraduationCap className="w-5 h-5 text-[#1F06AC]" />
            <h3 className="text-base font-bold text-slate-900">Academic Qualifications</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Current / Prior Degree
              </label>
              <input
                type="text"
                value={profile.academic_background}
                onChange={(e) => onChangeProfile({ ...profile, academic_background: e.target.value })}
                placeholder="e.g. B.Tech Computer Science"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#1F06AC] focus:ring-1 focus:ring-[#1F06AC] shadow-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Academic Performance (CGPA or GPA)
              </label>
              <input
                type="text"
                value={profile.academic_score}
                onChange={(e) => onChangeProfile({ ...profile, academic_score: e.target.value })}
                placeholder="e.g. 8.5 CGPA or 3.7 GPA"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#1F06AC] focus:ring-1 focus:ring-[#1F06AC] shadow-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Specialization / Research Interest
              </label>
              <input
                type="text"
                value={profile.primary_interest}
                onChange={(e) => onChangeProfile({ ...profile, primary_interest: e.target.value })}
                placeholder="e.g. Artificial Intelligence, Cloud Infrastructure, Systems Engineering"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#1F06AC] focus:ring-1 focus:ring-[#1F06AC] shadow-sm"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Lifestyle & Living Preferences */}
        <div>
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-200">
            <Compass className="w-5 h-5 text-[#5882E8]" />
            <h3 className="text-base font-bold text-slate-900">Living & Environment Preferences</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Climate Preference
              </label>
              <select
                value={profile.climate_preference}
                onChange={(e) => onChangeProfile({ ...profile, climate_preference: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#1F06AC] focus:ring-1 focus:ring-[#1F06AC] shadow-sm"
              >
                <option value="Temperate / Four-Season">Temperate / Four-Season (e.g. Boston, Chicago)</option>
                <option value="Warm & Sunny">Warm & Sunny (e.g. Austin, California)</option>
                <option value="Mild Maritime">Mild Maritime / Oceanic (e.g. Seattle, UK)</option>
                <option value="Flexible">Flexible / Open to any climate</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Public Transit & City Mobility
              </label>
              <select
                value={profile.transit_preference}
                onChange={(e) => onChangeProfile({ ...profile, transit_preference: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#1F06AC] focus:ring-1 focus:ring-[#1F06AC] shadow-sm"
              >
                <option value="Public Transit & Walkable Metro">Priority: Subway / Train / Walkable City</option>
                <option value="Campus Shuttles">Campus Shuttles / Bike Friendly</option>
                <option value="Car / Mixed">Car-Centric / Mixed Suburban</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Housing Preference
              </label>
              <select
                value={profile.housing_preference}
                onChange={(e) => onChangeProfile({ ...profile, housing_preference: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#1F06AC] focus:ring-1 focus:ring-[#1F06AC] shadow-sm"
              >
                <option value="Off-Campus Shared Apartment">Off-Campus Shared Apartment (Standard International)</option>
                <option value="University Graduate Residence">University On-Campus Residence / Dorm</option>
                <option value="Private Studio">Private Studio / Individual Apartment</option>
              </select>
            </div>
          </div>
        </div>

      </div>

      {/* Navigation */}
      <div className="mt-10 flex items-center justify-between pt-4 border-t border-slate-200">
        <button
          onClick={onBack}
          className="px-5 py-2.5 rounded-xl glass-card text-slate-700 hover:text-[#1F06AC] hover:border-[#5882E8] transition-colors text-sm font-semibold flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to University</span>
        </button>

        <button
          onClick={onNext}
          className="px-7 py-2.5 rounded-xl bg-[#1F06AC] hover:bg-[#19058e] active:bg-[#140473] text-white text-sm font-bold shadow-lg shadow-[#1F06AC]/20 flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <span>Continue to Study Duration</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
