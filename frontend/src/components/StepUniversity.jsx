import React, { useState } from 'react';
import { 
  Building2, MapPin, Award, DollarSign, Home, ArrowRight, ArrowLeft, 
  Search, Shield, Wind, CheckCircle2, Sparkles 
} from 'lucide-react';

export default function StepUniversity({
  universities,
  selectedUni,
  onSelectUni,
  onNext,
  onBack,
  country,
  category
}) {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = universities.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      
      {/* Step Header */}
      <div className="text-center mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-[#1F06AC] bg-[#1F06AC]/10 px-3 py-1 rounded-full border border-[#1F06AC]/20">
          Step 3 of 7
        </span>
        <h2 className="text-3xl font-extrabold text-[#1F06AC] mt-3">
          Select Your Target University
        </h2>
        <p className="text-slate-600 text-sm mt-2 max-w-xl mx-auto">
          All data points (Tuition, Rent, QS Rank, City Safety, Air Quality) are sourced directly from the project datasets.
        </p>

        {/* Search Bar */}
        <div className="mt-6 max-w-md mx-auto relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search university or city (e.g. MIT, Austin, UCLA)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#1F06AC] focus:ring-1 focus:ring-[#1F06AC] transition-colors shadow-sm"
          />
        </div>
      </div>

      {/* University Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((u) => {
          const isSelected = selectedUni?.id === u.id;
          const qsRank = u.qs_rank_2025;

          return (
            <div
              key={u.id}
              onClick={() => onSelectUni(u)}
              className={`relative rounded-2xl p-5 cursor-pointer transition-all duration-200 border flex flex-col justify-between ${
                isSelected
                  ? 'bg-[#1F06AC]/5 border-[#1F06AC] ring-2 ring-[#1F06AC]/30 shadow-lg scale-[1.01]'
                  : 'glass-card border-slate-200 hover:border-[#5882E8] hover:shadow-md'
              }`}
            >
              {/* QS Rank Badge */}
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold bg-[#1F06AC]/10 text-[#1F06AC] border border-[#1F06AC]/20">
                  <Award className="w-3.5 h-3.5 text-[#1F06AC]" />
                  <span>
                    {qsRank && qsRank !== '-' ? `QS 2025 Rank #${qsRank}` : 'Global Institution'}
                  </span>
                </div>

                <div className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                  {u.level || 'Master'}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg text-slate-900 mb-1 leading-snug">
                  {u.name}
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{u.city}, {u.country}</span>
                  <span>•</span>
                  <span className="text-[#1F06AC] font-medium">{u.program}</span>
                </div>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs mb-3">
                  <div>
                    <span className="text-slate-500 block text-[11px]">Annual Tuition</span>
                    <span className="font-bold text-[#1F06AC] text-sm">
                      ${Math.round(u.annual_tuition_usd).toLocaleString()}
                    </span>
                    <span className="text-[10px] text-slate-500 block">/ academic year</span>
                  </div>

                  <div>
                    <span className="text-slate-500 block text-[11px]">Monthly Rent</span>
                    <span className="font-bold text-slate-900 text-sm">
                      ${Math.round(u.monthly_rent_usd).toLocaleString()}
                    </span>
                    <span className="text-[10px] text-slate-500 block">/ average 1-bed/share</span>
                  </div>
                </div>

                {/* Indicators Pill */}
                <div className="flex items-center gap-2 text-[11px] text-slate-600 mb-3">
                  <div className="flex items-center gap-1">
                    <Shield className="w-3 h-3 text-[#1F06AC]" />
                    <span>Safety: {u.safety_index ? Math.round(u.safety_index) : 'Available'}</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Wind className="w-3 h-3 text-sky-600" />
                    <span>Air: {u.air_quality ? Math.round(u.air_quality) : 'Monitored'}</span>
                  </div>
                </div>
              </div>

              {/* Selection Bottom Status */}
              <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-semibold">
                <span className={isSelected ? "text-[#1F06AC] font-bold" : "text-slate-500"}>
                  {isSelected ? "Selected Target" : "Select this institution"}
                </span>
                <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-colors ${
                  isSelected ? "bg-[#1F06AC] border-[#1F06AC] text-white" : "border-slate-300 bg-slate-50"
                }`}>
                  {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Navigation */}
      <div className="mt-10 flex items-center justify-between pt-4 border-t border-slate-200">
        <button
          onClick={onBack}
          className="px-5 py-2.5 rounded-xl glass-card text-slate-700 hover:text-[#1F06AC] hover:border-[#5882E8] transition-colors text-sm font-semibold flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Category</span>
        </button>

        <button
          onClick={onNext}
          className="px-7 py-2.5 rounded-xl bg-[#1F06AC] hover:bg-[#19058e] active:bg-[#140473] text-white text-sm font-bold shadow-lg shadow-[#1F06AC]/20 flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <span>Continue to Student Profile</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
