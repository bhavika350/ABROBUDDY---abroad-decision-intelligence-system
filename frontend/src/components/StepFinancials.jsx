import React from 'react';
import { 
  DollarSign, PiggyBank, Users, Award, Plane, Home, ShieldAlert, 
  ArrowRight, ArrowLeft, Sparkles, CheckCircle2, AlertTriangle, FileText 
} from 'lucide-react';

export default function StepFinancials({
  financials,
  onChangeFinancials,
  selectedUni,
  durationYears,
  onGenerateReport,
  onBack,
  isGenerating
}) {
  const autofillDemoScenario = (scenario = 'moderate') => {
    if (scenario === 'moderate') {
      onChangeFinancials({
        ...financials,
        savings: 45000,
        family_contribution: 65000,
        other_funding: 15000,
        custom_flight: 1200,
        custom_deposit: 1500
      });
    } else if (scenario === 'surplus') {
      onChangeFinancials({
        ...financials,
        savings: 80000,
        family_contribution: 110000,
        other_funding: 25000,
        custom_flight: 1200,
        custom_deposit: 1500
      });
    }
  };

  // Quick pre-calc for instant feedback
  const annualTuition = selectedUni?.annual_tuition_usd || 50000;
  const annualHousing = (selectedUni?.monthly_rent_usd || 1800) * 12;
  const annualLiving = 11070; // food, transport, utilities, personal, materials
  const annualInsurance = 1500;
  const annualTravel = 1000;

  const annualRecurring = annualTuition + annualHousing + annualLiving + annualInsurance + annualTravel;
  const oneTimeCosts = 100 + (selectedUni?.visa_fee_usd || 160) + Number(financials.custom_flight || 1200) + Number(financials.custom_deposit || 1500) + 1000;
  
  const estimatedTotal = (annualRecurring * durationYears) + oneTimeCosts;
  const availableFunding = Number(financials.savings || 0) + Number(financials.family_contribution || 0) + Number(financials.other_funding || 0);
  const diff = availableFunding - estimatedTotal;
  const isSurplus = diff >= 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      
      {/* Step Header */}
      <div className="text-center mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-[#1F06AC] bg-[#1F06AC]/10 px-3 py-1 rounded-full border border-[#1F06AC]/20">
          Step 6 of 7
        </span>
        <h2 className="text-3xl font-extrabold text-[#1F06AC] mt-3">
          Your Financial Profile & Resources
        </h2>
        <p className="text-slate-600 text-sm mt-2 max-w-lg mx-auto">
          Enter your available funding sources. AbroBuddy evaluates affordability and calculates exact gap or buffer metrics.
        </p>

        {/* Preset scenario shortcuts */}
        <div className="mt-4 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => autofillDemoScenario('moderate')}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#1F06AC]/10 text-[#1F06AC] border border-[#1F06AC]/20 hover:bg-[#1F06AC]/20 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#5882E8]" />
            <span>Preset: Demo Balanced Profile ($125,000)</span>
          </button>
          <button
            type="button"
            onClick={() => autofillDemoScenario('surplus')}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 border border-emerald-500/30 hover:bg-emerald-500/20 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Preset: Well-Funded Profile ($215,000)</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Form Inputs */}
        <div className="lg:col-span-2 space-y-5">
          
          {/* Funding Sources Box */}
          <div className="glass-card p-5 rounded-2xl border border-slate-200 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-200">
              <PiggyBank className="w-4 h-4 text-emerald-600" />
              Available Funding Sources (USD)
            </h3>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Student Liquid Savings ($)
              </label>
              <div className="relative">
                <DollarSign className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="number"
                  value={financials.savings || ''}
                  onChange={(e) => onChangeFinancials({ ...financials, savings: parseFloat(e.target.value) || 0 })}
                  placeholder="e.g. 40000"
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#1F06AC] focus:ring-1 focus:ring-[#1F06AC] shadow-sm"
                />
              </div>
              <span className="text-[11px] text-slate-500 mt-1 block">Personal savings, fixed deposits, or liquid investments</span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Family & Parental Contribution ($)
              </label>
              <div className="relative">
                <Users className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="number"
                  value={financials.family_contribution || ''}
                  onChange={(e) => onChangeFinancials({ ...financials, family_contribution: parseFloat(e.target.value) || 0 })}
                  placeholder="e.g. 60000"
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#1F06AC] focus:ring-1 focus:ring-[#1F06AC] shadow-sm"
                />
              </div>
              <span className="text-[11px] text-slate-500 mt-1 block">Committed financial support from parents / family</span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Scholarships / Grants / Other Funding ($)
              </label>
              <div className="relative">
                <Award className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="number"
                  value={financials.other_funding || ''}
                  onChange={(e) => onChangeFinancials({ ...financials, other_funding: parseFloat(e.target.value) || 0 })}
                  placeholder="e.g. 15000"
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#1F06AC] focus:ring-1 focus:ring-[#1F06AC] shadow-sm"
                />
              </div>
              <span className="text-[11px] text-slate-500 mt-1 block">Institutional merit scholarships, corporate sponsorships</span>
            </div>
          </div>

          {/* One-Time Setup Costs Box */}
          <div className="glass-card p-5 rounded-2xl border border-slate-200 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-200">
              <Plane className="w-4 h-4 text-[#1F06AC]" />
              One-Time Travel & Relocation Expenses (USD)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Initial Flight to Destination ($)
                </label>
                <input
                  type="number"
                  value={financials.custom_flight || 1200}
                  onChange={(e) => onChangeFinancials({ ...financials, custom_flight: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#1F06AC] focus:ring-1 focus:ring-[#1F06AC] shadow-sm"
                />
                <span className="text-[10px] text-slate-500 mt-0.5 block">One-time initial international flight</span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Housing Security Deposit & Setup ($)
                </label>
                <input
                  type="number"
                  value={financials.custom_deposit || 1500}
                  onChange={(e) => onChangeFinancials({ ...financials, custom_deposit: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#1F06AC] focus:ring-1 focus:ring-[#1F06AC] shadow-sm"
                />
                <span className="text-[10px] text-slate-500 mt-0.5 block">Apartment lease deposit & initial home setup</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Col: Real-time Live Affordability Preview */}
        <div className="glass-card p-5 rounded-2xl border border-slate-200 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4 pb-2 border-b border-slate-200">
              Live Affordability Calculation
            </h3>

            <div className="space-y-3 text-xs mb-6">
              <div className="flex justify-between items-center text-slate-700">
                <span>Annual Recurring Cost:</span>
                <span className="font-semibold text-slate-900">${Math.round(annualRecurring).toLocaleString()}/yr</span>
              </div>
              <div className="flex justify-between items-center text-slate-700">
                <span>Selected Duration:</span>
                <span className="font-bold text-[#1F06AC]">{durationYears} {durationYears === 1 ? 'Year' : 'Years'}</span>
              </div>
              <div className="flex justify-between items-center text-slate-700">
                <span>One-Time Expenses:</span>
                <span className="font-semibold text-slate-900">${Math.round(oneTimeCosts).toLocaleString()}</span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-between items-center">
                <span className="font-bold text-slate-800">Estimated Total Cost:</span>
                <span className="font-extrabold text-[#1F06AC] text-base">
                  ${Math.round(estimatedTotal).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Total Available Funding */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 mb-4">
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-slate-600">Total Available Funding:</span>
                <span className="font-bold text-emerald-700 text-sm">
                  ${Math.round(availableFunding).toLocaleString()}
                </span>
              </div>
              
              {/* Coverage Progress Bar */}
              <div className="w-full bg-slate-200 rounded-full h-2 mt-2 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-300 ${isSurplus ? 'bg-emerald-600' : 'bg-amber-500'}`}
                  style={{ width: `${Math.min(100, (availableFunding / (estimatedTotal || 1)) * 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                <span>Coverage: {Math.round((availableFunding / (estimatedTotal || 1)) * 100)}%</span>
                <span>Target: 100%</span>
              </div>
            </div>

            {/* Gap or Buffer Box */}
            <div className={`p-3.5 rounded-xl border text-xs ${
              isSurplus 
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}>
              <div className="flex items-center gap-1.5 font-bold mb-1">
                {isSurplus ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                )}
                <span>{isSurplus ? 'Remaining Buffer' : 'Funding Gap'}</span>
              </div>
              <p className="text-sm font-extrabold text-slate-900">
                ${Math.abs(Math.round(diff)).toLocaleString()}
              </p>
              <p className="text-[11px] text-slate-600 mt-1">
                {isSurplus 
                  ? 'Your funding exceeds the estimated total study abroad expenditure.'
                  : 'Additional financing, loan, or on-campus assistantship required.'}
              </p>
            </div>
          </div>

          {/* Generate Report Primary CTA */}
          <div className="mt-6 pt-4 border-t border-slate-200">
            <button
              onClick={onGenerateReport}
              disabled={isGenerating}
              className="w-full py-4 rounded-xl bg-[#1F06AC] hover:bg-[#19058e] active:bg-[#140473] text-white font-extrabold text-sm shadow-xl shadow-[#1F06AC]/20 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <FileText className="w-4 h-4" />
              <span>{isGenerating ? "Compiling Dossier..." : "Generate Interactive Report"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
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
          <span>Back to Duration</span>
        </button>
      </div>

    </div>
  );
}
