import React, { useState } from 'react';
import { 
  Building2, DollarSign, ShieldAlert, Award, Calendar, 
  MapPin, CheckCircle2, AlertTriangle, Activity, Wind, 
  Smile, Shield, Globe2, Plane, Clock, Info, ExternalLink, 
  Printer, ArrowLeft, RefreshCw, BarChart2, PieChart as PieChartIcon,
  Bookmark, BookmarkCheck
} from 'lucide-react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';
import StatusBadge from './StatusBadge';

export default function ReportDashboard({ 
  reportData, 
  onDurationChange, 
  onBackToEdit, 
  onRestart,
  currentUser,
  authToken,
  onOpenAuth,
  apiBase = 'http://localhost:8000'
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!reportData) return null;

  const {
    meta,
    section_1_university_overview: uni,
    section_2_financial_report: fin,
    section_3_affordability: aff,
    section_4_financial_profile: prof,
    section_5_life_compatibility: comp,
    section_6_dynamic_country_risk: risk,
    section_7_india_relations: rel,
    section_8_dynamic_alerts: alerts
  } = reportData;

  const isSurplus = aff.is_surplus;

  // Recharts color palette
  const DONUT_COLORS = ['#1F06AC', '#5882E8', '#10b981', '#f59e0b', '#8b5cf6'];

  const handleSaveDossier = async () => {
    if (!currentUser) {
      if (onOpenAuth) onOpenAuth('login');
      return;
    }
    setIsSaving(true);
    try {
      const payload = {
        title: `${uni.name} - ${uni.program} (${uni.duration_years} Years)`,
        country: uni.country,
        university_name: uni.name,
        program: uni.program,
        duration_years: Number(uni.duration_years || 2),
        annual_tuition: Number(uni.tuition_per_year || 0),
        estimated_total_cost: Number(fin.estimated_total_cost || 0),
        affordability_status: aff.status,
        funding_difference: Number(aff.funding_difference || 0),
        report_payload: {
          savings: prof.savings,
          family_contribution: prof.family_contribution,
          other_funding: prof.other_funding
        },
        report_data: reportData
      };
      const res = await fetch(`${apiBase}/api/user/history`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Failed to save dossier to persistent history');
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 4000);
    } catch (err) {
      alert(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const printReport = () => {
    setActiveTab('all');
    setTimeout(() => {
      window.print();
    }, 150);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Print-Only Official Dossier Header */}
      <div className="hidden print:flex items-center justify-between pb-4 border-b-2 border-[#1F06AC] mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-[#1F06AC] tracking-tight">AbroBuddy Decision Intelligence Dossier</h1>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#1F06AC]/10 text-[#1F06AC] border border-[#1F06AC]/20">
              OFFICIAL EVALUATION
            </span>
          </div>
          <p className="text-xs text-slate-600 mt-1">
            Personalized Study-Abroad Assessment • Transparent Datasets & Live Hazard Feeds
          </p>
        </div>
        <div className="text-right text-xs font-mono text-slate-500">
          <div>Institution: {uni.name} ({uni.city}, {uni.country})</div>
          <div>Program: {uni.program} ({uni.duration_years} Years)</div>
          <div>Generated Edition: {meta?.generated_at || '2025–2026 Academic Cycle'}</div>
        </div>
      </div>

      {/* =========================================================================
          TOP DOSSIER HEADER & DURATION SIMULATOR
         ========================================================================= */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl relative overflow-hidden break-inside-avoid">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#1F06AC]/5 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#1F06AC]/10 text-[#1F06AC] border border-[#1F06AC]/20">
                OFFICIAL STUDY-ABROAD DOSSIER
              </span>
              <span className="text-xs text-slate-500 font-mono">
                Ref: {uni.country}-CS-{uni.name.substring(0, 3).toUpperCase()}-2025
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1F06AC] tracking-tight">
              {uni.name}
            </h1>

            <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-slate-600">
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-slate-400" />
                {uni.city}, {uni.country}
              </span>
              <span>•</span>
              <span className="text-slate-800 font-semibold">{uni.program} ({uni.level})</span>
              <span>•</span>
              <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                <Award className="w-4 h-4" />
                QS 2025 Rank #{uni.qs_rank_2025 || 'Global'}
              </span>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center gap-3 print:hidden">
            <button
              onClick={handleSaveDossier}
              disabled={isSaving}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 border ${
                savedSuccess
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                  : 'bg-[#1F06AC] hover:bg-[#1F06AC]/90 text-white border-[#1F06AC] shadow-md shadow-[#1F06AC]/20'
              }`}
              title={currentUser ? "Save report to your history" : "Sign in to save this report"}
            >
              {savedSuccess ? (
                <>
                  <BookmarkCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Saved to History!</span>
                </>
              ) : isSaving ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>{currentUser ? 'Save Dossier' : 'Sign in to Save'}</span>
                </>
              )}
            </button>

            <button
              onClick={printReport}
              className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:text-[#1F06AC] hover:border-[#1F06AC]/30 transition-colors flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Dossier</span>
            </button>

            <button
              onClick={onBackToEdit}
              className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:text-[#1F06AC] hover:border-[#1F06AC]/30 transition-colors flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Modify Inputs</span>
            </button>

            <button
              onClick={onRestart}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800 transition-colors border border-slate-200"
            >
              New Assessment
            </button>
          </div>
        </div>

        {/* Dynamic Duration Recalculation Bar */}
        <div className="mt-6 pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#1F06AC]" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Simulate Study Duration:
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[1.0, 2.0, 3.0, 4.0].map((dur) => (
              <button
                key={dur}
                onClick={() => onDurationChange(dur)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  fin.duration_years === dur
                    ? 'bg-[#1F06AC] text-white shadow-md shadow-[#1F06AC]/30 ring-1 ring-[#1F06AC]'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-[#1F06AC] hover:border-[#1F06AC]/30'
                }`}
              >
                {dur} {dur === 1.0 ? 'Year' : 'Years'} {dur === 2.0 && '(Demo Target)'}
              </button>
            ))}
          </div>

          <div className="text-xs text-slate-500 font-mono">
            Annual Recurring: <span className="text-slate-900 font-bold">${fin.annual_recurring_cost.toLocaleString()}</span>
          </div>
        </div>

      </div>

      {/* =========================================================================
          REPORT SECTION TABS FOR SEAMLESS NAVIGATION
         ========================================================================= */}
      <div className="flex overflow-x-auto gap-2 pb-2 border-b border-slate-200 text-xs font-bold scrollbar-none print:hidden">
        {[
          { id: 'all', label: '★ Full Dossier (All 8 Sections)' },
          { id: 'overview', label: '1. Overview & Campus' },
          { id: 'finance', label: '2. Financial Model' },
          { id: 'affordability', label: '3. Affordability & Funding' },
          { id: 'profile', label: '4. Financial Profile' },
          { id: 'lifestyle', label: '5. Life Compatibility' },
          { id: 'risk', label: '6. Country Risk' },
          { id: 'relations', label: '7. India–US Relations' },
          { id: 'alerts', label: `8. Dynamic Alerts (${alerts.total_alerts})` }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? 'bg-[#1F06AC]/10 text-[#1F06AC] border border-[#1F06AC]/20 shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* =========================================================================
          SECTION 1: UNIVERSITY OVERVIEW
         ========================================================================= */}
      <section className={`${activeTab === 'overview' || activeTab === 'all' ? 'block' : 'hidden print:block'} space-y-4 break-inside-avoid print:mt-4`}>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-[#1F06AC]/10 text-[#1F06AC] flex items-center justify-center text-xs font-bold">1</span>
              University Overview & Academic Profile
            </h2>
            <span className="text-[11px] text-slate-500 font-mono">
              Source: {uni.source}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs text-slate-500 block mb-1">QS World Ranking 2025</span>
              <div className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                <Award className="w-5 h-5 text-[#1F06AC]" />
                #{uni.qs_rank_2025 || 'Benchmark'}
              </div>
              <span className="text-[11px] text-slate-500 mt-1 block">QS Overall Score: {uni.qs_overall_score}/100</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs text-slate-500 block mb-1">Annual Tuition (Dataset)</span>
              <div className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-emerald-600" />
                ${Math.round(uni.tuition_per_year).toLocaleString()}
              </div>
              <span className="text-[11px] text-slate-500 mt-1 block">per academic year</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs text-slate-500 block mb-1">Est. Housing / Rent</span>
              <div className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#5882E8]" />
                ${Math.round(uni.monthly_rent).toLocaleString()}
              </div>
              <span className="text-[11px] text-slate-500 mt-1 block">monthly off-campus/dorm</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs text-slate-500 block mb-1">Academic Reputation</span>
              <div className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                <Award className="w-5 h-5 text-purple-600" />
                {uni.academic_reputation || '98.5'}/100
              </div>
              <span className="text-[11px] text-slate-500 mt-1 block">Employer Rep: {uni.employer_reputation || '99.0'}/100</span>
            </div>
          </div>
        </section>

      {/* =========================================================================
          SECTION 2: FINANCIAL REPORT (CORE FORMULA & CHARTS)
         ========================================================================= */}
      <section className={`${activeTab === 'finance' || activeTab === 'all' ? 'block' : 'hidden print:block'} space-y-6 break-inside-avoid print:mt-6`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-[#1F06AC]/10 text-[#1F06AC] flex items-center justify-center text-xs font-bold">2</span>
                Financial Report: Dual-Tier Cost Breakdown
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Formula: Annual Recurring Cost × {fin.duration_years} Years + One-Time Costs
              </p>
            </div>
            <div className="px-3 py-1 rounded-lg bg-[#1F06AC]/5 border border-[#1F06AC]/15 text-xs font-mono text-[#1F06AC]">
              One-Time Expenses Never Multiplied by Duration
            </div>
          </div>

          {/* Top 3 Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs text-slate-500 font-semibold block mb-1">Annual Recurring Cost</span>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                ${fin.annual_recurring_cost.toLocaleString()}
              </div>
              <p className="text-xs text-slate-500 mt-1.5">
                Tuition, housing, food, transit, health insurance, study materials.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs text-slate-500 font-semibold block mb-1">One-Time Relocation & Admin</span>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                ${fin.one_time_costs.toLocaleString()}
              </div>
              <p className="text-xs text-slate-500 mt-1.5">
                Application, visa fee, initial flight, lease deposit, emergency buffer.
              </p>
            </div>

            <div className="bg-slate-50 p-5 rounded-2xl border border-[#1F06AC]/30 shadow-sm">
              <span className="text-xs text-[#1F06AC] font-semibold block mb-1">
                Estimated Total Cost ({fin.duration_years} {fin.duration_years === 1 ? 'Year' : 'Years'})
              </span>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#1F06AC]">
                ${fin.estimated_total_cost.toLocaleString()}
              </div>
              <p className="text-xs text-slate-500 mt-1.5">
                Monthly estimate: <span className="text-slate-900 font-bold">${Math.round(fin.monthly_estimate).toLocaleString()}/month</span>
              </p>
            </div>
          </div>

          {/* Charts Row: Donut Chart & Year-by-Year Stacked Bar Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 break-inside-avoid">
            
            {/* Donut Chart: Category Breakdown */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm break-inside-avoid">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <PieChartIcon className="w-4 h-4 text-[#1F06AC]" />
                  Category Expenditure Distribution
                </h3>
                <span className="text-xs text-slate-500">Total: ${fin.estimated_total_cost.toLocaleString()}</span>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={fin.category_breakdown}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={85}
                      paddingAngle={3}
                      dataKey="total"
                      nameKey="category"
                    >
                      {fin.category_breakdown.map((entry, idx) => (
                        <Cell key={`cell-${idx}`} fill={DONUT_COLORS[idx % DONUT_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(val) => `$${Number(val).toLocaleString()}`} 
                      contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', color: '#0f172a', fontSize: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Legend 
                      wrapperStyle={{ fontSize: '11px', color: '#475569' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Stacked Bar Chart: Year-by-Year Timeline */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm break-inside-avoid">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <BarChart2 className="w-4 h-4 text-[#5882E8]" />
                  Year-by-Year Cost Timeline
                </h3>
                <span className="text-xs text-slate-500 font-mono">Includes Year 1 setup costs</span>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={fin.timeline} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="year_label" stroke="#64748b" fontSize={11} />
                    <YAxis stroke="#64748b" fontSize={11} tickFormatter={(v) => `$${v / 1000}k`} />
                    <Tooltip 
                      formatter={(val) => `$${Number(val).toLocaleString()}`}
                      contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', color: '#0f172a', fontSize: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Legend wrapperStyle={{ fontSize: '11px', color: '#475569' }} />
                    <Bar dataKey="tuition" name="Tuition" fill="#1F06AC" stackId="a" />
                    <Bar dataKey="accommodation" name="Housing" fill="#5882E8" stackId="a" />
                    <Bar dataKey="living" name="Living Expenses" fill="#10b981" stackId="a" />
                    <Bar dataKey="other" name="Admin & Flights" fill="#f59e0b" stackId="a" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

          {/* Itemized Table */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm break-inside-avoid">
            <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-700">
              Itemized Financial Specification
            </div>
            <div className="divide-y divide-slate-200 text-xs">
              <div className="px-5 py-2.5 flex justify-between">
                <span className="text-slate-600">Annual Tuition (Direct Institution Rate)</span>
                <span className="font-semibold text-slate-900">${fin.annual_breakdown.tuition.toLocaleString()}/yr</span>
              </div>
              <div className="px-5 py-2.5 flex justify-between">
                <span className="text-slate-600">Annual Accommodation (12 Months Rent)</span>
                <span className="font-semibold text-slate-900">${fin.annual_breakdown.accommodation.toLocaleString()}/yr</span>
              </div>
              <div className="px-5 py-2.5 flex justify-between">
                <span className="text-slate-600">Annual Food & Groceries ($450/mo)</span>
                <span className="font-semibold text-slate-900">${fin.annual_breakdown.food.toLocaleString()}/yr</span>
              </div>
              <div className="px-5 py-2.5 flex justify-between">
                <span className="text-slate-600">Annual Utilities & Transit Pass</span>
                <span className="font-semibold text-slate-900">${(fin.annual_breakdown.utilities + fin.annual_breakdown.transport).toLocaleString()}/yr</span>
              </div>
              <div className="px-5 py-2.5 flex justify-between">
                <span className="text-slate-600">Annual Health Insurance (International Student Coverage)</span>
                <span className="font-semibold text-slate-900">${fin.annual_breakdown.insurance.toLocaleString()}/yr</span>
              </div>
              <div className="px-5 py-2.5 flex justify-between bg-slate-50">
                <span className="text-slate-800 font-bold">One-Time Non-Recurring Relocation Package</span>
                <span className="font-bold text-amber-700">${fin.one_time_costs.toLocaleString()} (Paid Once)</span>
              </div>
            </div>
          </div>
        </section>

      {/* =========================================================================
          SECTION 3: CAN I AFFORD IT? (OBJECTIVE BUFFER / GAP INDICATOR)
         ========================================================================= */}
      <section className={`${activeTab === 'affordability' || activeTab === 'all' ? 'block' : 'hidden print:block'} space-y-4 break-inside-avoid print:mt-6`}>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-[#1F06AC]/10 text-[#1F06AC] flex items-center justify-center text-xs font-bold">3</span>
              "Can I Actually Afford It?" — Objective Assessment
            </h2>
            <span className="text-[11px] text-slate-500 font-mono">
              Factual Comparison (No Prescriptive Biases)
            </span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div>
                <span className="text-xs text-slate-500 block mb-1">Total Estimated Expenditure</span>
                <div className="text-2xl font-extrabold text-slate-900">
                  ${aff.estimated_total_cost.toLocaleString()}
                </div>
                <span className="text-xs text-slate-500 mt-1 block">Full {fin.duration_years}-year academic cycle</span>
              </div>

              <div>
                <span className="text-xs text-slate-500 block mb-1">Total Available Funding</span>
                <div className="text-2xl font-extrabold text-emerald-700">
                  ${aff.total_available_funding.toLocaleString()}
                </div>
                <span className="text-xs text-slate-500 mt-1 block">Savings + Family + Scholarships</span>
              </div>

              <div>
                <span className="text-xs text-slate-500 block mb-1">Calculation Status</span>
                <div className={`text-2xl font-extrabold flex items-center gap-2 ${
                  isSurplus ? 'text-emerald-700' : 'text-amber-700'
                }`}>
                  {isSurplus ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  ) : (
                    <AlertTriangle className="w-6 h-6 text-amber-600" />
                  )}
                  <span>{aff.status}: ${aff.funding_difference.toLocaleString()}</span>
                </div>
                <span className="text-xs text-slate-500 mt-1 block">
                  {isSurplus ? 'Sufficient funding reserve' : 'Funding deficit to be resolved'}
                </span>
              </div>
            </div>

            {/* Funding Coverage Bar */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex justify-between text-xs mb-2">
                <span className="text-slate-700 font-semibold">Available Funding Coverage Ratio</span>
                <span className={`font-mono font-bold ${isSurplus ? 'text-emerald-700' : 'text-amber-700'}`}>
                  {aff.funding_coverage_percentage}% of total costs
                </span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${isSurplus ? 'bg-emerald-600' : 'bg-amber-500'}`}
                  style={{ width: `${Math.min(100, aff.funding_coverage_percentage)}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-slate-500 mt-2">
                <span>$0</span>
                <span>$ {aff.estimated_total_cost.toLocaleString()} (Break-Even)</span>
              </div>
            </div>

            {/* Objective Transparency Notice */}
            <div className="mt-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#1F06AC] flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-800">Objective Decision Guidance: </span>
                AbroBuddy does not advise whether you "should" or "should not" select this institution. These calculations reflect your stated funding versus dataset cost benchmarks. You may adjust funding or choose on-campus graduate assistantships to bridge gaps.
              </div>
            </div>
          </div>
        </section>

      {/* =========================================================================
          SECTION 4: YOUR FINANCIAL PROFILE
         ========================================================================= */}
      <section className={`${activeTab === 'profile' || activeTab === 'all' ? 'block' : 'hidden print:block'} space-y-4 break-inside-avoid print:mt-6`}>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-[#1F06AC]/10 text-[#1F06AC] flex items-center justify-center text-xs font-bold">4</span>
              Your Financial & Academic Profile
            </h2>
            <span className="text-[11px] text-slate-500 font-mono">
              Student Declared Information
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs text-slate-500 block mb-1">Liquid Student Savings</span>
              <div className="text-xl font-bold text-slate-900">
                ${Number(prof.savings || 0).toLocaleString()}
              </div>
              <span className="text-[11px] text-slate-500 mt-1 block">Self-contributed funds</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs text-slate-500 block mb-1">Family Financial Support</span>
              <div className="text-xl font-bold text-slate-900">
                ${Number(prof.family_contribution || 0).toLocaleString()}
              </div>
              <span className="text-[11px] text-slate-500 mt-1 block">Parental / family sponsorship</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs text-slate-500 block mb-1">Scholarships & Other Funding</span>
              <div className="text-xl font-bold text-slate-900">
                ${Number(prof.other_funding || 0).toLocaleString()}
              </div>
              <span className="text-[11px] text-slate-500 mt-1 block">Grants / external awards</span>
            </div>
          </div>

          {prof.academic_background && (
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm text-xs flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-slate-500 block">Prior Academic Background</span>
                <span className="font-semibold text-slate-900 text-sm">{prof.academic_background}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Reported Academic Score</span>
                <span className="font-semibold text-[#1F06AC] text-sm">{prof.academic_score || 'Not specified'}</span>
              </div>
            </div>
          )}
        </section>

      {/* =========================================================================
          SECTION 5: LIFE COMPATIBILITY (DATASET BENCHMARKS)
         ========================================================================= */}
      <section className={`${activeTab === 'lifestyle' || activeTab === 'all' ? 'block' : 'hidden print:block'} space-y-4 break-inside-avoid print:mt-6`}>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-[#1F06AC]/10 text-[#1F06AC] flex items-center justify-center text-xs font-bold">5</span>
              Life & Living Compatibility (Dataset Benchmarks)
            </h2>
            <span className="text-[11px] text-slate-500 font-mono">
              World Crime Index & Cities1 Datasets
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Safety & Crime */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-500">Safety / Crime Index</span>
                <Shield className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-2xl font-extrabold text-slate-900">
                {comp.indicators.safety.safety_index !== 'Data unavailable' 
                  ? `${comp.indicators.safety.safety_index} / 100` 
                  : 'Data unavailable'}
              </div>
              <div className="text-xs font-semibold text-emerald-700 mt-1">
                {comp.indicators.safety.band}
              </div>
              <span className="text-[10px] text-slate-400 block mt-2 font-mono">
                Source: {comp.indicators.safety.source}
              </span>
            </div>

            {/* Air Quality */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-500">Air Quality Benchmark</span>
                <Wind className="w-4 h-4 text-[#5882E8]" />
              </div>
              <div className="text-2xl font-extrabold text-slate-900">
                {comp.indicators.air_quality.value !== 'Data unavailable'
                  ? `${comp.indicators.air_quality.value} / 100`
                  : 'Data unavailable'}
              </div>
              <div className="text-xs font-semibold text-sky-700 mt-1">
                {comp.indicators.air_quality.band}
              </div>
              <span className="text-[10px] text-slate-400 block mt-2 font-mono">
                Source: {comp.indicators.air_quality.source}
              </span>
            </div>

            {/* Water Pollution */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-500">Water Pollution Index</span>
                <Activity className="w-4 h-4 text-[#1F06AC]" />
              </div>
              <div className="text-2xl font-extrabold text-slate-900">
                {comp.indicators.water_quality.pollution_value !== 'Data unavailable'
                  ? `${comp.indicators.water_quality.pollution_value} / 100`
                  : 'Data unavailable'}
              </div>
              <div className="text-xs font-semibold text-[#1F06AC] mt-1">
                {comp.indicators.water_quality.band}
              </div>
              <span className="text-[10px] text-slate-400 block mt-2 font-mono">
                Source: Cities1.csv (Dataset)
              </span>
            </div>

            {/* Happiness Score */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-500">National Happiness</span>
                <Smile className="w-4 h-4 text-amber-500" />
              </div>
              <div className="text-2xl font-extrabold text-slate-900">
                {comp.indicators.happiness.score !== 'Data unavailable'
                  ? `${comp.indicators.happiness.score} / 10`
                  : 'Data unavailable'}
              </div>
              <div className="text-xs font-semibold text-amber-700 mt-1">
                Global Rank: #{comp.indicators.happiness.global_rank}
              </div>
              <span className="text-[10px] text-slate-400 block mt-2 font-mono">
                Source: World Happiness Report
              </span>
            </div>

          </div>

          {/* Lifestyle Preferences Alignment */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
              Lifestyle & Urban Alignment Analysis
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {comp.lifestyle_alignment.map((item, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-slate-500 font-semibold block mb-1">{item.dimension}</span>
                  <div className="text-slate-900 font-bold mb-1">{item.destination_characteristic}</div>
                  <div className="text-slate-600 text-[11px]">
                    <span className="text-[#1F06AC] font-medium">Student Preference:</span> {item.student_preference}
                  </div>
                  <div className="text-slate-500 text-[11px] mt-1">{item.alignment_note}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

      {/* =========================================================================
          SECTION 6: DYNAMIC COUNTRY RISK & LIVE SOURCES
         ========================================================================= */}
      <section className={`${activeTab === 'risk' || activeTab === 'all' ? 'block' : 'hidden print:block'} space-y-4 break-inside-avoid print:mt-6`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-[#1F06AC]/10 text-[#1F06AC] flex items-center justify-center text-xs font-bold">6</span>
              Dynamic Country Risk & Live Hazard Feeds
            </h2>
            <StatusBadge 
              status={risk.natural_disasters.earthquakes.status} 
              source={risk.natural_disasters.earthquakes.source} 
            />
          </div>

          {/* Stability Card */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <span className="text-slate-500 block">Political Stability</span>
              <span className="font-bold text-slate-900 text-sm">{risk.geopolitical_stability.political_stability}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Armed Conflict Status</span>
              <span className="font-bold text-emerald-700 text-sm">{risk.geopolitical_stability.conflict_status}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Aviation & Travel Status</span>
              <span className="font-bold text-sky-700 text-sm">{risk.geopolitical_stability.aviation_status}</span>
            </div>
          </div>

          {/* Live Feeds Grid: USGS Earthquakes & Open-Meteo Live Air Quality */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            
            {/* Live USGS Earthquakes */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-amber-500" />
                  <h3 className="text-sm font-bold text-slate-900">Recent Seismic Activity</h3>
                </div>
                <StatusBadge status={risk.natural_disasters.earthquakes.status} />
              </div>
              <p className="text-xs text-slate-500 mb-3">
                Source: {risk.natural_disasters.earthquakes.source}
              </p>

              <div className="space-y-2 text-xs">
                {risk.natural_disasters.earthquakes.earthquakes?.slice(0, 3).map((eq, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-slate-900">
                        M {eq.magnitude} — {eq.place}
                      </div>
                      <span className="text-[11px] text-slate-500 font-mono">{eq.date}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                      {eq.country_relevance}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Live Open-Meteo Air Quality */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Wind className="w-4 h-4 text-[#5882E8]" />
                  <h3 className="text-sm font-bold text-slate-900">Live Atmospheric & AQI Feed</h3>
                </div>
                <StatusBadge status={risk.environmental_conditions.live_air_quality.status} />
              </div>
              <p className="text-xs text-slate-500 mb-3">
                Observation for {risk.environmental_conditions.live_air_quality.city}
              </p>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Current US AQI:</span>
                  <span className="font-bold text-slate-900 text-base">
                    {risk.environmental_conditions.live_air_quality.us_aqi ?? 'Data unavailable'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Fine Particulate (PM2.5):</span>
                  <span className="font-mono text-slate-800">
                    {risk.environmental_conditions.live_air_quality.pm2_5 ?? 'Data unavailable'} µg/m³
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Condition Category:</span>
                  <span className="font-bold text-emerald-700">
                    {risk.environmental_conditions.live_air_quality.category}
                  </span>
                </div>
                <div className="pt-2 border-t border-slate-200 text-[10px] text-slate-500 font-mono">
                  {risk.environmental_conditions.live_air_quality.source}
                </div>
              </div>
            </div>

          </div>
        </section>

      {/* =========================================================================
          SECTION 7: INDIA–COUNTRY RELATIONS (OFFICIAL MEA)
         ========================================================================= */}
      <section className={`${activeTab === 'relations' || activeTab === 'all' ? 'block' : 'hidden print:block'} space-y-4 break-inside-avoid print:mt-6`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-[#1F06AC]/10 text-[#1F06AC] flex items-center justify-center text-xs font-bold">7</span>
              India–{uni.country} Bilateral Relations & Consular Framework
            </h2>
            <StatusBadge status={rel.status_indicator} />
          </div>

          <p className="text-xs text-slate-500">
            Official diplomatic status: <span className="text-slate-900 font-semibold">{rel.overall_status}</span> • Source: {rel.source}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rel.key_areas?.map((item, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold text-[#1F06AC] px-2 py-0.5 rounded bg-[#1F06AC]/10 border border-[#1F06AC]/20">
                      {item.type}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">{item.date_updated}</span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-sm mb-2">{item.topic}</h3>
                  <p className="text-xs text-slate-700 leading-relaxed mb-4">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200 text-[10px] text-slate-500 font-mono flex items-center justify-between">
                  <span>Source: {item.source}</span>
                  <span>{item.nature}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

      {/* =========================================================================
          SECTION 8: DYNAMIC ALERTS (GDACS / USGS / ADVISORIES)
         ========================================================================= */}
      <section className={`${activeTab === 'alerts' || activeTab === 'all' ? 'block' : 'hidden print:block'} space-y-4 break-inside-avoid print:mt-6`}>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-[#1F06AC]/10 text-[#1F06AC] flex items-center justify-center text-xs font-bold">8</span>
              Dynamic Real-Time & Policy Alerts
            </h2>
            <span className="text-xs font-mono text-emerald-700 flex items-center gap-1 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
              {alerts.total_alerts} Active Notifications
            </span>
          </div>

          <div className="space-y-3">
            {alerts.alerts?.map((al) => (
              <div 
                key={al.id} 
                className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-slate-300 shadow-sm transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900">{al.title}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                      {al.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed max-w-3xl">
                    {al.description}
                  </p>
                  <div className="text-[10px] text-slate-500 font-mono flex items-center gap-3">
                    <span>Source: {al.source}</span>
                    <span>•</span>
                    <span>Date: {al.date}</span>
                  </div>
                </div>

                <div className="flex-shrink-0">
                  <StatusBadge status={al.status} />
                </div>
              </div>
            ))}
          </div>
        </section>

      {/* =========================================================================
          FOOTER / DATASET CITATION SUMMARY
         ========================================================================= */}
      <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-xs text-slate-600 text-center space-y-2">
        <p className="font-semibold text-slate-800">
          AbroBuddy Decision Intelligence Protocol • Academic Year 2025–2026
        </p>
        <p>
          Calculations reflect pure data integration across QS Rankings 2025, International Education Costs, Cities1 (Air & Water), World Crime Index, and World Happiness 2022. Live feeds provided by USGS and Open-Meteo.
        </p>
        <p className="text-[11px] text-slate-500">
          No automated prescriptive choice decisions are made on behalf of the applicant.
        </p>
      </div>

    </div>
  );
}
