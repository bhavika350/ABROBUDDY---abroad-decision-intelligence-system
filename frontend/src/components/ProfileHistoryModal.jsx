import React, { useState, useEffect } from 'react';
import { 
  X, User, GraduationCap, Clock, Trash2, ExternalLink, 
  CheckCircle2, AlertCircle, Save, Calendar, DollarSign, Award, BookOpen, MapPin, Shield
} from 'lucide-react';

export default function ProfileHistoryModal({ 
  isOpen, 
  onClose, 
  currentUser, 
  authToken, 
  onUpdateUser, 
  onLoadSavedReport,
  onOpenAdmin,
  apiBase = 'http://localhost:8000'
}) {
  const [activeTab, setActiveTab] = useState('history'); // 'history' or 'profile'
  
  // Profile edit state
  const [fullName, setFullName] = useState('');
  const [academicBackground, setAcademicBackground] = useState('');
  const [academicScore, setAcademicScore] = useState('');
  const [primaryInterest, setPrimaryInterest] = useState('');
  const [climatePreference, setClimatePreference] = useState('');
  const [transitPreference, setTransitPreference] = useState('');
  const [housingPreference, setHousingPreference] = useState('');
  
  // History state
  const [historyList, setHistoryList] = useState([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  // Sync profile when opened or user changes
  useEffect(() => {
    if (currentUser) {
      setFullName(currentUser.full_name || '');
      const prof = currentUser.profile || {};
      setAcademicBackground(prof.academic_background || '');
      setAcademicScore(prof.academic_score || '');
      setPrimaryInterest(prof.primary_interest || '');
      setClimatePreference(prof.climate_preference || '');
      setTransitPreference(prof.transit_preference || '');
      setHousingPreference(prof.housing_preference || '');
    }
  }, [currentUser]);

  // Fetch history when modal opened
  useEffect(() => {
    if (isOpen && authToken) {
      fetchHistory();
    }
  }, [isOpen, authToken]);

  const fetchHistory = async () => {
    setIsLoadingHistory(true);
    setError(null);
    try {
      const res = await fetch(`${apiBase}/api/user/history`, {
        headers: { 'Authorization': `Bearer ${authToken}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'Failed to fetch history');
      setHistoryList(data.reports || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoadingHistory(false);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setIsSavingProfile(true);
    setMessage(null);
    setError(null);
    try {
      const res = await fetch(`${apiBase}/api/user/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          full_name: fullName,
          academic_background: academicBackground,
          academic_score: academicScore,
          primary_interest: primaryInterest,
          climate_preference: climatePreference,
          transit_preference: transitPreference,
          housing_preference: housingPreference
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'Failed to update profile');
      onUpdateUser(data.user);
      setMessage('Profile updated successfully!');
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleOpenReport = async (reportId) => {
    try {
      const res = await fetch(`${apiBase}/api/user/history/${reportId}`, {
        headers: { 'Authorization': `Bearer ${authToken}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'Failed to load report');
      if (data.report && data.report.report_data) {
        onLoadSavedReport(data.report.report_data, data.report.duration_years);
        onClose();
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteReport = async (reportId) => {
    if (!window.confirm('Are you sure you want to delete this saved dossier?')) return;
    try {
      const res = await fetch(`${apiBase}/api/user/history/${reportId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${authToken}` }
      });
      if (!res.ok) throw new Error('Failed to delete report');
      setHistoryList(prev => prev.filter(r => r.id !== reportId));
    } catch (err) {
      setError(err.message);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-white w-full max-w-3xl p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-2xl relative max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#1F06AC]/10 border border-[#1F06AC]/20 text-[#1F06AC] flex items-center justify-center font-bold text-lg">
              {currentUser?.full_name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-extrabold text-[#1F06AC]">{currentUser?.full_name}</h2>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#1F06AC]/10 text-[#1F06AC] border border-[#1F06AC]/20 uppercase">
                  {currentUser?.role || 'User'}
                </span>
              </div>
              <p className="text-xs text-slate-500 font-mono mt-0.5">{currentUser?.email}</p>
            </div>
          </div>

          {currentUser?.role === 'admin' && onOpenAdmin && (
            <button
              onClick={() => {
                onClose();
                onOpenAdmin();
              }}
              className="mr-8 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#1F06AC]/10 text-[#1F06AC] border border-[#1F06AC]/20 hover:bg-[#1F06AC] hover:text-white transition-all shadow-sm"
              title="Open Admin Console"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin Console</span>
            </button>
          )}
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 mb-6 border-b border-slate-200">
          <button
            onClick={() => setActiveTab('history')}
            className={`pb-2.5 px-3 text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'history'
                ? 'border-[#1F06AC] text-[#1F06AC]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Clock className="w-4 h-4 text-[#1F06AC]" />
            <span>Saved Dossiers ({historyList.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`pb-2.5 px-3 text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'profile'
                ? 'border-[#1F06AC] text-[#1F06AC]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <User className="w-4 h-4 text-[#5882E8]" />
            <span>Profile & Preferences</span>
          </button>
        </div>

        {/* Feedback Message */}
        {message && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-600" />
            <span>{message}</span>
          </div>
        )}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto pr-1">
          {activeTab === 'history' ? (
            <div>
              {isLoadingHistory ? (
                <div className="py-12 text-center text-slate-500 text-xs">
                  <div className="w-6 h-6 border-2 border-[#1F06AC] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                  Loading your saved study-abroad dossier records...
                </div>
              ) : historyList.length === 0 ? (
                <div className="py-12 text-center text-slate-500 text-xs">
                  <BookOpen className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <p className="font-semibold text-slate-700">No saved dossiers yet</p>
                  <p className="mt-1 max-w-sm mx-auto text-slate-500">
                    When you run an assessment and generate a report, click "Save Dossier" in the report dashboard to store it in your persistent history.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {historyList.map((item) => (
                    <div 
                      key={item.id}
                      className="glass-card p-4 rounded-2xl border border-slate-200 hover:border-[#5882E8] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            item.affordability_status?.toLowerCase().includes('surplus')
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-rose-50 text-rose-700 border border-rose-200'
                          }`}>
                            {item.affordability_status || 'Analyzed'}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs text-slate-500">
                          <span className="flex items-center gap-1 text-slate-700">
                            <MapPin className="w-3.5 h-3.5 text-[#1F06AC]" />
                            {item.country} • {item.duration_years} Years
                          </span>
                          <span>•</span>
                          <span className="text-[#1F06AC] font-semibold">
                            Est. Total: ${item.estimated_total_cost?.toLocaleString()}
                          </span>
                          <span>•</span>
                          <span className="text-[11px] text-slate-400">
                            Saved {new Date(item.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center">
                        <button
                          onClick={() => handleOpenReport(item.id)}
                          className="px-3 py-1.5 rounded-xl bg-[#1F06AC]/10 text-[#1F06AC] hover:bg-[#1F06AC] hover:text-white transition-colors border border-[#1F06AC]/20 text-xs font-semibold flex items-center gap-1.5 shadow-sm"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>View Dossier</span>
                        </button>
                        <button
                          onClick={() => handleDeleteReport(item.id)}
                          className="p-1.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Delete from history"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#1F06AC] focus:ring-1 focus:ring-[#1F06AC] shadow-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Academic Degree / Background
                  </label>
                  <input
                    type="text"
                    value={academicBackground}
                    onChange={(e) => setAcademicBackground(e.target.value)}
                    placeholder="e.g. B.Tech Computer Science"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#1F06AC] focus:ring-1 focus:ring-[#1F06AC] shadow-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Score / CGPA
                  </label>
                  <input
                    type="text"
                    value={academicScore}
                    onChange={(e) => setAcademicScore(e.target.value)}
                    placeholder="e.g. 8.6 CGPA / 3.7 GPA"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#1F06AC] focus:ring-1 focus:ring-[#1F06AC] shadow-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Primary Specialization Interest
                  </label>
                  <input
                    type="text"
                    value={primaryInterest}
                    onChange={(e) => setPrimaryInterest(e.target.value)}
                    placeholder="e.g. Machine Learning, Cloud Systems"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#1F06AC] focus:ring-1 focus:ring-[#1F06AC] shadow-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Climate Preference
                  </label>
                  <select
                    value={climatePreference}
                    onChange={(e) => setClimatePreference(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#1F06AC] focus:ring-1 focus:ring-[#1F06AC] shadow-sm"
                  >
                    <option value="">Select climate preference</option>
                    <option value="Temperate / Four-Season">Temperate / Four-Season</option>
                    <option value="Warm / Sunny Climate">Warm / Sunny Climate</option>
                    <option value="Cold / Snowy Climate">Cold / Snowy Climate</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Transit Preference
                  </label>
                  <select
                    value={transitPreference}
                    onChange={(e) => setTransitPreference(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#1F06AC] focus:ring-1 focus:ring-[#1F06AC] shadow-sm"
                  >
                    <option value="">Select transit preference</option>
                    <option value="Public Transit & Walkable Metro">Public Transit & Walkable Metro</option>
                    <option value="Car Dependent / Suburban">Car Dependent / Suburban</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Housing Preference
                  </label>
                  <input
                    type="text"
                    value={housingPreference}
                    onChange={(e) => setHousingPreference(e.target.value)}
                    placeholder="e.g. Off-Campus Shared Apartment, On-Campus Dorm"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#1F06AC] focus:ring-1 focus:ring-[#1F06AC] shadow-sm"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={isSavingProfile}
                  className="px-5 py-2.5 rounded-xl bg-[#1F06AC] hover:bg-[#19058e] active:bg-[#140473] text-white font-bold text-xs shadow-md shadow-[#1F06AC]/20 transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  {isSavingProfile ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      <span>Save Profile Changes</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
