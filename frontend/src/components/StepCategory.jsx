import React from 'react';
import { Code, BarChart3, Cpu, Briefcase, ArrowRight, ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';

export default function StepCategory({
  categories,
  selectedCategory,
  onSelectCategory,
  onNext,
  onBack,
  country
}) {
  const iconMap = {
    Code: Code,
    BarChart3: BarChart3,
    Cpu: Cpu,
    Briefcase: Briefcase
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      
      {/* Step Header */}
      <div className="text-center mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-[#1F06AC] bg-[#1F06AC]/10 px-3 py-1 rounded-full border border-[#1F06AC]/20">
          Step 2 of 7
        </span>
        <h2 className="text-3xl font-extrabold text-[#1F06AC] mt-3">
          Select Your Course Category
        </h2>
        <p className="text-slate-600 text-sm mt-2 max-w-lg mx-auto">
          Choose your academic discipline in {country}. University curricula, tuition benchmarks, and OPT work authorizations are filtered accordingly.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          const IconComp = iconMap[cat.icon] || Code;
          const isDemoFocus = cat.demo_focus;

          return (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`relative rounded-2xl p-6 cursor-pointer transition-all duration-200 border flex flex-col justify-between ${
                isSelected
                  ? 'bg-[#1F06AC]/5 border-[#1F06AC] ring-2 ring-[#1F06AC]/30 shadow-lg scale-[1.01]'
                  : 'glass-card border-slate-200 hover:border-[#5882E8] hover:shadow-md'
              }`}
            >
              {/* Demo Badge */}
              {isDemoFocus && (
                <div className="absolute top-4 right-4 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide bg-[#5882E8]/10 text-[#1F06AC] border border-[#5882E8]/30 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#5882E8]" />
                  DEMO PATH
                </div>
              )}

              <div>
                <div className="w-12 h-12 rounded-xl bg-[#1F06AC]/10 border border-[#1F06AC]/20 text-[#1F06AC] flex items-center justify-center mb-4">
                  <IconComp className="w-6 h-6" />
                </div>

                <h3 className="font-bold text-xl text-slate-900 mb-2">
                  {cat.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {cat.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-semibold">
                <span className={isSelected ? "text-[#1F06AC] font-bold" : "text-slate-500"}>
                  {isSelected ? "Selected Discipline" : "Select category"}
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
          <span>Back to Country</span>
        </button>

        <button
          onClick={onNext}
          className="px-7 py-2.5 rounded-xl bg-[#1F06AC] hover:bg-[#19058e] active:bg-[#140473] text-white text-sm font-bold shadow-lg shadow-[#1F06AC]/20 flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <span>Continue to University</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
