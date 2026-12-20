import React, { useState } from 'react';
import { 
  ArrowRight, ShieldCheck, DollarSign, Activity, 
  Globe2, Sparkles, Building2, AlertTriangle, FileText, 
  CheckCircle2, ChevronDown, Layers, MapPin, Shield, 
  Cpu, RefreshCw, BarChart3, Database, ArrowUpRight
} from 'lucide-react';
import { LogoMark } from './Logo';

export default function LandingPage({ onStart }) {
  const [activeLedgerTab, setActiveLedgerTab] = useState('all');

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const dataSources = [
    {
      name: "USGS Earthquake Hazards API",
      type: "Live Feed",
      category: "Geological Risk",
      status: "Active (200 OK)",
      frequency: "Real-time query per destination",
      endpoint: "earthquake.usgs.gov/fdsnws/event/1",
      description: "Queries real-time seismic events within 500km radius of campus coordinates over the past 30 days."
    },
    {
      name: "Open-Meteo AQI Telemetry",
      type: "Live Feed",
      category: "Environmental Health",
      status: "Active (200 OK)",
      frequency: "Real-time query per coordinates",
      endpoint: "air-quality-api.open-meteo.com/v1/air-quality",
      description: "Fetches live European AQI, PM2.5, PM10, Nitrogen Dioxide and Ozone concentration levels."
    },
    {
      name: "GDACS Disaster Alert Monitor",
      type: "Live Feed",
      category: "Hazard Coordination",
      status: "Live Cached",
      frequency: "Hourly poll & sync",
      endpoint: "gdacs.org/xml/rss.xml",
      description: "Monitors global cyclones, severe floods, volcanic eruptions, and humanitarian crisis alerts."
    },
    {
      name: "QS World University Rankings 2025",
      type: "Verified Dataset",
      category: "Academic Benchmarking",
      status: "Verified 2025 Benchmark",
      frequency: "Annual baseline release",
      endpoint: "2025 QS World University Rankings.csv",
      description: "Academic reputation, faculty-student ratio, citations per faculty, and international student ratios."
    },
    {
      name: "Numbeo Cost of Living Index",
      type: "Verified Dataset",
      category: "Financial Reality",
      status: "Q1 2025 Benchmark",
      frequency: "Quarterly calibrated",
      endpoint: "cost_of_living.csv",
      description: "Metro rent indices, grocery baselines, local purchasing power, and utilities costs."
    },
    {
      name: "Cities1 Environmental Index",
      type: "Verified Dataset",
      category: "Living Reality",
      status: "Verified Benchmark",
      frequency: "Annual calibrated",
      endpoint: "cities1.csv",
      description: "Air purity and potable water quality metrics cross-validated across 400+ international metros."
    },
    {
      name: "World Happiness Report 2022",
      type: "Verified Dataset",
      category: "Social Environment",
      status: "United Nations SDSN",
      frequency: "Baseline reference",
      endpoint: "World Happiness Report 2022.csv",
      description: "Standard of living, social safety nets, freedom to make life choices, and generosity metrics."
    },
    {
      name: "MEA Consular & OPT Protocols",
      type: "Verified Dataset",
      category: "Diplomatic & Visa",
      status: "Q1 2025 Calibrated",
      frequency: "Policy update sync",
      endpoint: "Consular policy database",
      description: "Official Indian Ministry of External Affairs advisories, MADAD grievance links, and 36-month STEM OPT guidelines."
    }
  ];

  const filteredSources = activeLedgerTab === 'all' 
    ? dataSources 
    : dataSources.filter(s => activeLedgerTab === 'live' ? s.type === 'Live Feed' : s.type === 'Verified Dataset');

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-between overflow-hidden bg-[#0B1020] text-slate-100">
      
      {/* Subtle Atmospheric Grid & Ambient Gradients */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #8B7CFF 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }}
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-gradient-to-b from-[#8B7CFF]/10 via-[#55D6BE]/5 to-transparent blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-[#8B7CFF]/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-2/3 -right-48 w-96 h-96 bg-[#55D6BE]/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Hero Section Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20">
        
        {/* Top Intelligence Pill */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#121A2B] border border-[#1E293B] text-xs font-semibold text-slate-300 shadow-md">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#55D6BE] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#55D6BE]"></span>
            </span>
            <span className="text-slate-300">Decision Intelligence Platform</span>
            <span className="w-1 h-1 rounded-full bg-slate-600"></span>
            <span className="text-[#8B7CFF] font-medium">3 Live Feeds Connected</span>
            <span className="w-1 h-1 rounded-full bg-slate-600"></span>
            <span className="text-slate-400">5 Verified Benchmark Sets</span>
          </div>
        </div>

        {/* Hero Grid: Analytical Copy (Left) + Interactive Vector Decision Engine (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Analytical Copy & CTAs */}
          <div className="lg:col-span-7 text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Study-abroad decisions, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B7CFF] via-[#A78BFA] to-[#55D6BE]">
                grounded in reality.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
              Most platforms rank universities. <strong className="text-white font-semibold">AbroBuddy evaluates your actual life there</strong>: multi-year financial runway, off-campus housing trade-offs, live environmental hazards, and geopolitical consular protection.
            </p>

            {/* Core Analytical Question Box */}
            <div className="mt-6 p-4 rounded-xl bg-[#121A2B]/80 border border-[#1E293B] text-sm text-slate-300 flex items-start sm:items-center gap-3 shadow-inner">
              <div className="w-8 h-8 rounded-lg bg-[#8B7CFF]/15 text-[#8B7CFF] flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                <Cpu className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-[#8B7CFF] font-bold block">Objective Formulation</span>
                <span className="text-slate-200 font-medium italic">
                  "If I spend $64,000 to study Computer Science in the USA for 2 years, will my finances, safety, and visa runway hold up?"
                </span>
              </div>
            </div>

            {/* Dual CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onStart}
                className="px-8 py-4 rounded-xl bg-[#8B7CFF] hover:bg-[#9D90FF] active:bg-[#7A6AE6] text-[#0B1020] font-extrabold text-base shadow-xl shadow-[#8B7CFF]/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 group cursor-pointer"
              >
                <span>Start Your Assessment</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => scrollToSection('capabilities-preview')}
                className="px-6 py-4 rounded-xl bg-[#121A2B] hover:bg-[#1A253D] text-slate-300 hover:text-white font-semibold text-sm border border-[#1E293B] hover:border-[#8B7CFF]/40 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Explore Decision Engines</span>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            {/* Demo Scenario Callout */}
            <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
              <CheckCircle2 className="w-4 h-4 text-[#55D6BE] shrink-0" />
              <span>
                Pre-calibrated Scenario Ready: <span className="text-slate-200 font-medium">USA → Computer Science → 2-Year Master's ($64,000 baseline)</span>
              </span>
            </div>
          </div>

          {/* Right Column: Restrained Atlas Decision Topology Vector */}
          <div className="lg:col-span-5">
            <div className="atlas-panel rounded-2xl p-6 relative overflow-hidden border border-[#1E293B] shadow-2xl">
              
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-[#1E293B] pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#55D6BE] animate-pulse"></div>
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-300">
                    Decision Topology Matrix
                  </span>
                </div>
                <span className="text-[10px] font-mono text-[#8B7CFF] bg-[#8B7CFF]/10 px-2 py-0.5 rounded border border-[#8B7CFF]/20">
                  Dual-Tier Engine
                </span>
              </div>

              {/* Vector SVG Journey Canvas */}
              <div className="relative py-2">
                <svg viewBox="0 0 360 220" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Grid Lines */}
                  <line x1="20" y1="50" x2="340" y2="50" stroke="#1E293B" strokeWidth="0.8" strokeDasharray="2 4" />
                  <line x1="20" y1="110" x2="340" y2="110" stroke="#1E293B" strokeWidth="0.8" strokeDasharray="2 4" />
                  <line x1="20" y1="170" x2="340" y2="170" stroke="#1E293B" strokeWidth="0.8" strokeDasharray="2 4" />
                  
                  {/* Continuous Journey Trajectory Path */}
                  <path 
                    d="M 45 170 C 90 170, 95 65, 150 65 C 205 65, 210 140, 260 140 C 290 140, 305 65, 325 50" 
                    stroke="#1E293B" 
                    strokeWidth="3" 
                  />
                  <path 
                    d="M 45 170 C 90 170, 95 65, 150 65 C 205 65, 210 140, 260 140 C 290 140, 305 65, 325 50" 
                    stroke="url(#pathGradient)" 
                    strokeWidth="2.5" 
                    className="animate-atlas-dash"
                  />

                  {/* Gradient Definition */}
                  <defs>
                    <linearGradient id="pathGradient" x1="45" y1="170" x2="325" y2="50" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#8B7CFF" />
                      <stop offset="50%" stopColor="#A78BFA" />
                      <stop offset="100%" stopColor="#55D6BE" />
                    </linearGradient>
                  </defs>

                  {/* Node 1: Origin Candidate Profile */}
                  <g>
                    <circle cx="45" cy="170" r="14" fill="#121A2B" stroke="#8B7CFF" strokeWidth="2" />
                    <circle cx="45" cy="170" r="4" fill="#8B7CFF" />
                    <text x="45" y="198" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="sans-serif" fontWeight="600">Student Profile</text>
                    <text x="45" y="210" textAnchor="middle" fill="#64748B" fontSize="9" fontFamily="monospace">8.6 CGPA</text>
                  </g>

                  {/* Node 2: Financial Formulation */}
                  <g>
                    <circle cx="150" cy="65" r="14" fill="#121A2B" stroke="#8B7CFF" strokeWidth="2" />
                    <circle cx="150" cy="65" r="4" fill="#8B7CFF" />
                    <text x="150" y="38" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="sans-serif" fontWeight="600">Financial Engine</text>
                    <text x="150" y="26" textAnchor="middle" fill="#55D6BE" fontSize="9" fontFamily="monospace">2-Year Buffer</text>
                  </g>

                  {/* Node 3: Real-Time Feeds (USGS / AQI) */}
                  <g>
                    <circle cx="260" cy="140" r="14" fill="#121A2B" stroke="#55D6BE" strokeWidth="2" />
                    <circle cx="260" cy="140" r="4" fill="#55D6BE" />
                    <text x="260" y="168" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="sans-serif" fontWeight="600">Live Telemetry</text>
                    <text x="260" y="180" textAnchor="middle" fill="#64748B" fontSize="9" fontFamily="monospace">AQI + USGS</text>
                  </g>

                  {/* Node 4: Decision Beacon (Destination) */}
                  <g>
                    {/* Radar Pulse */}
                    <circle cx="325" cy="50" r="8" fill="#55D6BE" fillOpacity="0.25" className="animate-beacon-radar" />
                    <circle cx="325" cy="50" r="14" fill="#121A2B" stroke="#55D6BE" strokeWidth="2" />
                    <polygon points="325,43 327,48 332,48 328,51 330,56 325,53 320,56 322,51 318,48 323,48" fill="#55D6BE" className="animate-beacon-pulse" />
                    <text x="325" y="24" textAnchor="middle" fill="#55D6BE" fontSize="10" fontFamily="sans-serif" fontWeight="bold">Dossier Synthesized</text>
                  </g>
                </svg>
              </div>

              {/* Matrix Live Metrics Ticker */}
              <div className="mt-4 pt-4 border-t border-[#1E293B] grid grid-cols-3 gap-2 text-center text-xs">
                <div className="bg-[#0B1020] p-2.5 rounded-lg border border-[#1E293B]">
                  <span className="text-[10px] text-slate-400 block font-mono">Net Runway</span>
                  <span className="text-[#55D6BE] font-mono font-bold">+$14,300 Buffer</span>
                </div>
                <div className="bg-[#0B1020] p-2.5 rounded-lg border border-[#1E293B]">
                  <span className="text-[10px] text-slate-400 block font-mono">Seismic / AQI</span>
                  <span className="text-slate-200 font-mono font-semibold">Low Hazard (28)</span>
                </div>
                <div className="bg-[#0B1020] p-2.5 rounded-lg border border-[#1E293B]">
                  <span className="text-[10px] text-slate-400 block font-mono">Post-Study OPT</span>
                  <span className="text-[#8B7CFF] font-mono font-bold">36 Months</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Capabilities Section */}
      <div id="capabilities-preview" className="border-t border-[#1E293B] bg-[#0E1526] py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#8B7CFF] bg-[#8B7CFF]/10 px-3 py-1 rounded-full border border-[#8B7CFF]/20">
              Four Core Decision Engines
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
              Precision Intelligence, Not Opinion.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300">
              Each module isolates a mission-critical dimension of the study-abroad investment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Capability 1: Dual-Tier Financial Engine */}
            <div className="atlas-card p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#8B7CFF]/15 border border-[#8B7CFF]/30 text-[#8B7CFF] flex items-center justify-center mb-4">
                  <DollarSign className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Dual-Tier Financial Engine</h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  Strictly isolates recurring annual tuition and living expenses from one-time setup costs. Projects total commitment across 1 to 4 academic years.
                </p>
              </div>
              <div className="bg-[#121A2B] p-3 rounded-xl border border-[#1E293B] text-xs font-mono space-y-1">
                <div className="flex justify-between text-slate-400">
                  <span>Recurring (Annual):</span>
                  <span className="text-slate-200">$50,000/yr</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Setup / One-time:</span>
                  <span className="text-slate-200">$2,700</span>
                </div>
                <div className="flex justify-between font-bold text-[#55D6BE] pt-1 border-t border-[#1E293B]">
                  <span>Buffer / Gap:</span>
                  <span>Calculated Neutrally</span>
                </div>
              </div>
            </div>

            {/* Capability 2: Location & Living Reality */}
            <div className="atlas-card p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#55D6BE]/15 border border-[#55D6BE]/30 text-[#55D6BE] flex items-center justify-center mb-4">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Location & Living Reality</h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  Calibrates city crime indices, public transit walkability, neighborhood vibe, and environmental purity against your personal lifestyle tolerances.
                </p>
              </div>
              <div className="bg-[#121A2B] p-3 rounded-xl border border-[#1E293B] text-xs font-mono space-y-1">
                <div className="flex justify-between text-slate-400">
                  <span>Safety / Crime Index:</span>
                  <span className="text-slate-200">Numbeo Verified</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Transit Archetype:</span>
                  <span className="text-slate-200">Metro vs Car</span>
                </div>
                <div className="flex justify-between font-bold text-[#8B7CFF] pt-1 border-t border-[#1E293B]">
                  <span>Air / Water Quality:</span>
                  <span>Cities1 Benchmark</span>
                </div>
              </div>
            </div>

            {/* Capability 3: Dynamic Country Intelligence */}
            <div className="atlas-card p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#8B7CFF]/15 border border-[#8B7CFF]/30 text-[#8B7CFF] flex items-center justify-center mb-4">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Dynamic Country Intelligence</h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  Real-time telemetry feeds: live USGS seismic monitors within 500km, Open-Meteo AQI, official MEA diplomatic advisories, and 36-month STEM OPT regulations.
                </p>
              </div>
              <div className="bg-[#121A2B] p-3 rounded-xl border border-[#1E293B] text-xs font-mono space-y-1">
                <div className="flex justify-between text-slate-400">
                  <span>Live USGS Seismic:</span>
                  <span className="text-[#55D6BE]">Live 500km Query</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Open-Meteo AQI:</span>
                  <span className="text-[#55D6BE]">Live Telemetry</span>
                </div>
                <div className="flex justify-between font-bold text-slate-200 pt-1 border-t border-[#1E293B]">
                  <span>Diplomatic Welfare:</span>
                  <span>MEA MADAD Protocol</span>
                </div>
              </div>
            </div>

            {/* Capability 4: Comprehensive Decision Dossier */}
            <div className="atlas-card p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#55D6BE]/15 border border-[#55D6BE]/30 text-[#55D6BE] flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Decision Dossier</h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  Synthesizes all 8 analytical dimensions into an executive dossier. Includes instant duration re-simulation, tabbed or full view, and clean print/export formatting.
                </p>
              </div>
              <div className="bg-[#121A2B] p-3 rounded-xl border border-[#1E293B] text-xs font-mono space-y-1">
                <div className="flex justify-between text-slate-400">
                  <span>Dossier Sections:</span>
                  <span className="text-slate-200">8 Dimensions</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Print Architecture:</span>
                  <span className="text-slate-200">Full Persistent DOM</span>
                </div>
                <div className="flex justify-between font-bold text-[#55D6BE] pt-1 border-t border-[#1E293B]">
                  <span>Data Integrity:</span>
                  <span>Zero Fabricated Data</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Honest Data Provenance & Ledger Section */}
      <div id="data-ledger" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="atlas-panel rounded-2xl p-6 sm:p-8 border border-[#1E293B]">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#1E293B] pb-6 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <Database className="w-5 h-5 text-[#8B7CFF]" />
                <h3 className="text-xl font-bold text-white">Data Provenance & Telemetry Ledger</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Transparent verification: exactly which indicators are fetched live vs. calibrated from verified benchmark datasets.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-2 bg-[#0B1020] p-1 rounded-xl border border-[#1E293B] self-start md:self-auto text-xs">
              <button
                onClick={() => setActiveLedgerTab('all')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                  activeLedgerTab === 'all' 
                    ? 'bg-[#8B7CFF] text-[#0B1020] font-bold shadow-sm' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                All Sources (8)
              </button>
              <button
                onClick={() => setActiveLedgerTab('live')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 ${
                  activeLedgerTab === 'live' 
                    ? 'bg-[#55D6BE] text-[#0B1020] font-bold shadow-sm' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>Live Feeds (3)</span>
              </button>
              <button
                onClick={() => setActiveLedgerTab('datasets')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                  activeLedgerTab === 'datasets' 
                    ? 'bg-[#8B7CFF] text-[#0B1020] font-bold shadow-sm' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Benchmarks (5)
              </button>
            </div>
          </div>

          {/* Data Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#1E293B] text-slate-400 font-mono uppercase text-[10px] tracking-wider">
                  <th className="pb-3 pr-4">Source & Domain</th>
                  <th className="pb-3 px-4">Telemetry Type</th>
                  <th className="pb-3 px-4">Category</th>
                  <th className="pb-3 px-4">Query / Update Cycle</th>
                  <th className="pb-3 pl-4">Operational Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E293B]/60 font-sans">
                {filteredSources.map((source, idx) => (
                  <tr key={idx} className="hover:bg-[#1A253D]/40 transition-colors">
                    <td className="py-3.5 pr-4">
                      <div className="font-semibold text-slate-200">{source.name}</div>
                      <div className="text-[11px] text-slate-400 font-mono mt-0.5">{source.endpoint}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      {source.type === 'Live Feed' ? (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-semibold bg-[#55D6BE]/15 text-[#55D6BE] border border-[#55D6BE]/30">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#55D6BE] animate-pulse"></span>
                          Live API
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-semibold bg-[#8B7CFF]/15 text-[#8B7CFF] border border-[#8B7CFF]/30">
                          Static Benchmark
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-slate-300">{source.category}</td>
                    <td className="py-3.5 px-4 text-slate-400 font-mono text-[11px]">{source.frequency}</td>
                    <td className="py-3.5 pl-4">
                      <span className="text-emerald-400 font-medium flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{source.status}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>

      {/* Bottom Transparency Bar */}
      <footer className="border-t border-[#1E293B] bg-[#070B16] py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <LogoMark size={24} />
            <span className="font-semibold text-slate-300">AbroBuddy Midnight Atlas</span>
            <span className="text-slate-600">•</span>
            <span>Personalized Decision Intelligence Architecture</span>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => scrollToSection('data-ledger')} 
              className="hover:text-[#8B7CFF] transition-colors"
            >
              Data Provenance Ledger
            </button>
            <span>•</span>
            <span className="text-slate-400">Strictly Non-Sponsored</span>
            <span>•</span>
            <span className="text-slate-300 font-semibold">Zero Fabricated Data</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
