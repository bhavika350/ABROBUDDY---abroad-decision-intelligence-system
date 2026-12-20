import React from 'react';
import { Activity, Database, AlertCircle } from 'lucide-react';

export default function StatusBadge({ status, source, date }) {
  if (status === 'LIVE DATA AVAILABLE') {
    return (
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
        <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
        <Activity className="w-3 h-3 text-emerald-600" />
        <span>LIVE DATA AVAILABLE</span>
      </div>
    );
  }

  if (status === 'LATEST CACHED DATA') {
    return (
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200">
        <Database className="w-3 h-3 text-amber-600" />
        <span>LATEST CACHED DATA</span>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
      <AlertCircle className="w-3 h-3 text-slate-500" />
      <span>DATA UNAVAILABLE</span>
    </div>
  );
}
