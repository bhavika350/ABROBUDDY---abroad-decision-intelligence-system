import React from 'react';
import { Globe, ArrowRight, ArrowLeft, CheckCircle, TrendingUp, Smile, DollarSign } from 'lucide-react';

export default function StepCountry({ 
  countries, 
  selectedCountry, 
  onSelectCountry, 
  onNext, 
  onBack 
}) {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      
      {/* Step Header */}
      <div className="text-center mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-[#1F06AC] bg-[#1F06AC]/10 px-3 py-1 rounded-full border border-[#1F06AC]/20">
          Step 1 of 7
        </span>
        <h2 className="text-3xl font-extrabold text-[#1F06AC] mt-3">
          Select Your Destination Country
        </h2>
        <p className="text-slate-600 text-sm mt-2 max-w-xl mx-auto">
          Choose where you plan to pursue your higher education. Dataset indicators and live hazard monitoring will adapt to your choice.
        </p>
      </div>

      {/* Country Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {countries.map((c) => {
          const isSelected = selectedCountry === c.id;
          const isUSA = c.id === 'USA';

          return (
            <div
              key={c.id}
              onClick={() => onSelectCountry(c.id)}
              className={`relative rounded-2xl p-5 cursor-pointer transition-all duration-200 border text-left flex flex-col justify-between ${
                isSelected
                  ? 'bg-[#1F06AC]/5 border-[#1F06AC] ring-2 ring-[#1F06AC]/30 shadow-lg scale-[1.01]'
                  : 'glass-card border-slate-200 hover:border-[#5882E8] hover:shadow-md'
              }`}
            >
              {/* Badge for Demo */}
              {isUSA && (
                <div className="absolute top-3.5 right-3.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide bg-emerald-500/10 text-emerald-700 border border-emerald-500/30 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                  DEMO SCENARIO
                </div>
              )}

              <div>
                {/* Flag & Name */}
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-4xl shadow-sm rounded-lg" role="img" aria-label={c.name}>
                    {c.flag}
                  </span>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 leading-snug">
                      {c.name}
                    </h3>
                    <span className="text-xs text-slate-500 font-mono">
                      Currency: {c.currency} ({c.currency_symbol})
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 mb-4 line-clamp-2">
                  {c.description}
                </p>

                {/* Dataset Indicators Pill Box */}
                <div className="space-y-2 pt-3 border-t border-slate-200 text-xs">
                  {c.avg_tuition_usd ? (
                    <div className="flex items-center justify-between text-slate-700">
                      <span className="text-slate-500 flex items-center gap-1">
                        <DollarSign className="w-3.5 h-3.5 text-[#1F06AC]" /> Avg. Tuition
                      </span>
                      <span className="font-semibold text-[#1F06AC]">
                        ${Math.round(c.avg_tuition_usd).toLocaleString()}/yr
                      </span>
                    </div>
                  ) : null}

                  {c.cost_of_living_index ? (
                    <div className="flex items-center justify-between text-slate-700">
                      <span className="text-slate-500 flex items-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5 text-[#5882E8]" /> Cost Index
                      </span>
                      <span className="font-semibold text-slate-800">
                        {c.cost_of_living_index} / 100
                      </span>
                    </div>
                  ) : null}

                  {c.happiness_rank ? (
                    <div className="flex items-center justify-between text-slate-700">
                      <span className="text-slate-500 flex items-center gap-1">
                        <Smile className="w-3.5 h-3.5 text-emerald-600" /> Happiness Rank
                      </span>
                      <span className="font-semibold text-emerald-700">
                        Rank #{c.happiness_rank}
                      </span>
                    </div>
                  ) : null}
                </div>
              </div>

              {/* Selection Bottom Status */}
              <div className="mt-5 pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-semibold">
                <span className={isSelected ? "text-[#1F06AC] font-bold" : "text-slate-500"}>
                  {isSelected ? "Selected Country" : "Click to select"}
                </span>
                <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-colors ${
                  isSelected ? "bg-[#1F06AC] border-[#1F06AC] text-white" : "border-slate-300 bg-slate-50"
                }`}>
                  {isSelected && <CheckCircle className="w-3.5 h-3.5" />}
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Navigation Buttons */}
      <div className="mt-10 flex items-center justify-between pt-4 border-t border-slate-200">
        <button
          onClick={onBack}
          className="px-5 py-2.5 rounded-xl glass-card text-slate-700 hover:text-[#1F06AC] hover:border-[#5882E8] transition-colors text-sm font-semibold flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <button
          onClick={onNext}
          className="px-7 py-2.5 rounded-xl bg-[#1F06AC] hover:bg-[#19058e] active:bg-[#140473] text-white text-sm font-bold shadow-lg shadow-[#1F06AC]/20 flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <span>Continue to Course Category</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
