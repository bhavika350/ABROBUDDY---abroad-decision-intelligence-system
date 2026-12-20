import React from 'react';
import { Clock, Calendar, ArrowRight, ArrowLeft, CheckCircle2, Sparkles, AlertCircle } from 'lucide-react';

export default function StepDuration({
  durationYears,
  onChangeDuration,
  onNext,
  onBack,
  selectedUni
}) {
  const standardDurations = [
    {
      years: 1.0,
      label: "1 Year",
      badge: "Intensive / Postgrad Diploma",
      desc: "Accelerated 12-month curriculum. Lower total living cost."
    },
    {
      years: 2.0,
      label: "2 Years",
      badge: "Standard US Master's (Demo)",
      desc: "Typical US Master's Degree (4 semesters) with summer internship / OPT readiness."
    },
    {
      years: 3.0,
      label: "3 Years",
      badge: "Extended Master's / Direct Track",
      desc: "Comprehensive coursework, research thesis, or bridge foundation years."
    },
    {
      years: 4.0,
      label: "4 Years",
      badge: "Full Undergraduate Bachelor's",
      desc: "Complete 4-year undergraduate degree or accelerated dual degree."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      
      {/* Step Header */}
      <div className="text-center mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-[#1F06AC] bg-[#1F06AC]/10 px-3 py-1 rounded-full border border-[#1F06AC]/20">
          Step 5 of 7
        </span>
        <h2 className="text-3xl font-extrabold text-[#1F06AC] mt-3">
          Select Study Duration
        </h2>
        <p className="text-slate-600 text-sm mt-2 max-w-lg mx-auto">
          Duration directly drives recurring costs (Tuition, Rent, Living) while one-time fees remain constant.
        </p>
      </div>

      {/* Standard Durations Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {standardDurations.map((d) => {
          const isSelected = durationYears === d.years;
          const isDemo = d.years === 2.0;

          return (
            <div
              key={d.years}
              onClick={() => onChangeDuration(d.years)}
              className={`relative rounded-2xl p-5 cursor-pointer transition-all duration-200 border flex flex-col justify-between ${
                isSelected
                  ? 'bg-[#1F06AC]/5 border-[#1F06AC] ring-2 ring-[#1F06AC]/30 shadow-lg scale-[1.01]'
                  : 'glass-card border-slate-200 hover:border-[#5882E8] hover:shadow-md'
              }`}
            >
              {isDemo && (
                <div className="absolute top-4 right-4 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide bg-emerald-500/10 text-emerald-700 border border-emerald-500/30 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-emerald-600" />
                  DEMO TARGET
                </div>
              )}

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-5 h-5 text-[#1F06AC]" />
                  <span className="text-2xl font-extrabold text-slate-900">{d.label}</span>
                </div>
                <span className="text-xs font-semibold text-[#1F06AC] block mb-2">
                  {d.badge}
                </span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {d.desc}
                </p>
              </div>

              <div className="pt-3 mt-4 border-t border-slate-200 flex items-center justify-between text-xs font-semibold">
                <span className={isSelected ? "text-[#1F06AC] font-bold" : "text-slate-500"}>
                  {isSelected ? "Selected Duration" : "Select duration"}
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

      {/* Custom Duration Slider */}
      <div className="glass-card p-5 rounded-2xl border border-slate-200 mb-6">
        <div className="flex items-center justify-between mb-3">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-[#1F06AC]" />
            Custom Duration Range
          </label>
          <span className="text-[#1F06AC] font-extrabold text-sm px-3 py-1 rounded-lg bg-[#1F06AC]/10 border border-[#1F06AC]/20">
            {durationYears} {durationYears === 1 ? 'Year' : 'Years'} ({durationYears * 12} Months)
          </span>
        </div>

        <input
          type="range"
          min="0.5"
          max="5"
          step="0.5"
          value={durationYears}
          onChange={(e) => onChangeDuration(parseFloat(e.target.value))}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#1F06AC]"
        />

        <div className="flex justify-between text-[11px] text-slate-500 mt-2 font-mono">
          <span>0.5 Yrs (6 Mo)</span>
          <span>1.0 Yr</span>
          <span className="text-emerald-700 font-bold">2.0 Yrs (Demo)</span>
          <span>3.0 Yrs</span>
          <span>4.0 Yrs</span>
          <span>5.0 Yrs</span>
        </div>
      </div>

      {/* Important Calculation Note */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3 text-xs text-slate-600">
        <AlertCircle className="w-4 h-4 text-[#5882E8] flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-slate-900">Financial Rule Verification: </span>
          Annual tuition (${Math.round(selectedUni?.annual_tuition_usd || 50000).toLocaleString()}) and recurring accommodation will be multiplied by {durationYears} years. One-time visa fees, initial airfare, and rental deposit will only be charged once.
        </div>
      </div>

      {/* Navigation */}
      <div className="mt-10 flex items-center justify-between pt-4 border-t border-slate-200">
        <button
          onClick={onBack}
          className="px-5 py-2.5 rounded-xl glass-card text-slate-700 hover:text-[#1F06AC] hover:border-[#5882E8] transition-colors text-sm font-semibold flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Profile</span>
        </button>

        <button
          onClick={onNext}
          className="px-7 py-2.5 rounded-xl bg-[#1F06AC] hover:bg-[#19058e] active:bg-[#140473] text-white text-sm font-bold shadow-lg shadow-[#1F06AC]/20 flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <span>Continue to Financial Inputs</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
