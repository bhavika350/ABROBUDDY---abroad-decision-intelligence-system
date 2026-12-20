import React, { useState, useEffect } from 'react';
import { 
  X, Shield, Users, BookOpen, MessageSquare, Star, 
  CheckCircle2, AlertCircle, RefreshCw, UserCheck, UserX, 
  Archive, Eye, BarChart3, TrendingUp 
} from 'lucide-react';

export default function AdminDashboard({ 
  isOpen, 
  onClose, 
  currentUser, 
  authToken, 
  apiBase = 'http://localhost:8000' 
}) {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [feedbackList, setFeedbackList] = useState([]);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'users', 'feedback'
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [actionSuccess, setActionSuccess] = useState(null);

  useEffect(() => {
    if (isOpen && authToken && currentUser?.role === 'admin') {
      loadDashboardData();
    }
  }, [isOpen, authToken, currentUser]);

  const loadDashboardData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const headers = { 'Authorization': `Bearer ${authToken}` };

      // 1. Fetch Stats
      const resStats = await fetch(`${apiBase}/api/admin/stats`, { headers });
      const dataStats = await resStats.json();
      if (!resStats.ok) throw new Error(dataStats.detail || 'Failed to fetch admin stats');
      setStats(dataStats.stats);

      // 2. Fetch Users
      const resUsers = await fetch(`${apiBase}/api/admin/users`, { headers });
      const dataUsers = await resUsers.json();
      if (!resUsers.ok) throw new Error(dataUsers.detail || 'Failed to fetch users');
      setUsers(dataUsers.users || []);

      // 3. Fetch Feedback
      const resFb = await fetch(`${apiBase}/api/admin/feedback`, { headers });
      const dataFb = await resFb.json();
      if (!resFb.ok) throw new Error(dataFb.detail || 'Failed to fetch feedback');
      setFeedbackList(dataFb.feedback || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleUserStatus = async (user) => {
    if (user.id === currentUser.id) {
      alert("You cannot change the status of your own administrator account.");
      return;
    }
    const newStatus = !user.is_active;
    try {
      const res = await fetch(`${apiBase}/api/admin/users/${user.id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({ is_active: newStatus })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'Failed to update user status');
      setActionSuccess(`User ${user.email} is now ${newStatus ? 'Active' : 'Deactivated'}.`);
      setTimeout(() => setActionSuccess(null), 3000);
      loadDashboardData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggleUserRole = async (user) => {
    if (user.id === currentUser.id) {
      alert("You cannot change the role of your own administrator account.");
      return;
    }
    const newRole = user.role === 'admin' ? 'user' : 'admin';
    try {
      const res = await fetch(`${apiBase}/api/admin/users/${user.id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({ role: newRole })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'Failed to update user role');
      setActionSuccess(`User ${user.email} is now ${newRole === 'admin' ? 'an Administrator' : 'a Regular User'}.`);
      setTimeout(() => setActionSuccess(null), 3000);
      loadDashboardData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggleFeedbackStatus = async (fb) => {
    const newStatus = fb.status === 'published' ? 'archived' : 'published';
    try {
      const res = await fetch(`${apiBase}/api/admin/feedback/${fb.id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'Failed to update feedback status');
      setActionSuccess(`Feedback #${fb.id} changed to ${newStatus}.`);
      setTimeout(() => setActionSuccess(null), 3000);
      loadDashboardData();
    } catch (err) {
      setError(err.message);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
      <div 
        className="w-full max-w-4xl p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-2xl relative max-h-[90vh] flex flex-col"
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
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#1F06AC]/10 border border-[#1F06AC]/20 text-[#1F06AC] flex items-center justify-center">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-extrabold text-[#1F06AC]">AbroBuddy Administrator Console</h2>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#1F06AC]/10 text-[#1F06AC] border border-[#1F06AC]/20">
                  REAL DATABASE BACKED
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Authenticated administrative management of users, persistent dossiers, and community feedback.
              </p>
            </div>
          </div>

          <button
            onClick={loadDashboardData}
            disabled={isLoading}
            className="p-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:text-[#1F06AC] hover:border-[#1F06AC]/30 transition-colors"
            title="Refresh Data"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-[#1F06AC]' : ''}`} />
          </button>
        </div>

        {/* Action / Error Alerts */}
        {actionSuccess && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-600" />
            <span>{actionSuccess}</span>
          </div>
        )}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 mb-6 border-b border-slate-200">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-2.5 px-3 text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'overview'
                ? 'border-[#1F06AC] text-[#1F06AC]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Metrics & Statistics</span>
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`pb-2.5 px-3 text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'users'
                ? 'border-[#1F06AC] text-[#1F06AC]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Registered Users ({users.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('feedback')}
            className={`pb-2.5 px-3 text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'feedback'
                ? 'border-[#1F06AC] text-[#1F06AC]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Moderate Feedback ({feedbackList.length})</span>
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto space-y-6 pr-1">
          {activeTab === 'overview' && stats && (
            <div className="space-y-6">
              {/* Stat Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <div className="flex items-center justify-between text-slate-500 mb-2">
                    <span className="text-xs font-semibold">Total Accounts</span>
                    <Users className="w-4 h-4 text-[#1F06AC]" />
                  </div>
                  <div className="text-2xl font-black text-slate-900">{stats.total_users}</div>
                  <div className="text-[11px] text-emerald-600 mt-1 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>{stats.active_users} Active</span>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <div className="flex items-center justify-between text-slate-500 mb-2">
                    <span className="text-xs font-semibold">Saved Reports</span>
                    <BookOpen className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div className="text-2xl font-black text-slate-900">{stats.total_saved_reports}</div>
                  <div className="text-[11px] text-slate-500 mt-1">Persistent History</div>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <div className="flex items-center justify-between text-slate-500 mb-2">
                    <span className="text-xs font-semibold">Feedbacks</span>
                    <MessageSquare className="w-4 h-4 text-[#5882E8]" />
                  </div>
                  <div className="text-2xl font-black text-slate-900">{stats.total_feedbacks}</div>
                  <div className="text-[11px] text-slate-500 mt-1">{stats.published_feedbacks} Published</div>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <div className="flex items-center justify-between text-slate-500 mb-2">
                    <span className="text-xs font-semibold">Avg Rating</span>
                    <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  </div>
                  <div className="text-2xl font-black text-slate-900">{stats.average_rating} / 5.0</div>
                  <div className="text-[11px] text-amber-600 mt-1">Community Score</div>
                </div>
              </div>

              {/* Category Breakdown */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                  Feedback Distribution by Category
                </h3>
                {Object.keys(stats.category_distribution || {}).length === 0 ? (
                  <p className="text-xs text-slate-500">No feedback category data available yet.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {Object.entries(stats.category_distribution).map(([cat, count]) => (
                      <div key={cat} className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200">
                        <span className="text-xs font-medium text-slate-700">{cat}</span>
                        <span className="text-xs font-bold text-[#1F06AC] bg-[#1F06AC]/10 px-2 py-0.5 rounded-full border border-[#1F06AC]/20">
                          {count}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-3">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200">
                    <tr>
                      <th className="pb-3 pl-2">User Details</th>
                      <th className="pb-3">Role</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3">Saved Reports</th>
                      <th className="pb-3">Registered</th>
                      <th className="pb-3 text-right pr-2">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {users.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-3 pl-2">
                          <div className="font-bold text-slate-900">{u.full_name}</div>
                          <div className="text-slate-500 font-mono text-[11px]">{u.email}</div>
                        </td>
                        <td className="py-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            u.role === 'admin' 
                              ? 'bg-[#1F06AC]/10 text-[#1F06AC] border border-[#1F06AC]/20'
                              : 'bg-slate-100 text-slate-700 border border-slate-200'
                          }`}>
                            {u.role?.toUpperCase()}
                          </span>
                        </td>
                        <td className="py-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            u.is_active
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-rose-50 text-rose-700 border border-rose-200'
                          }`}>
                            {u.is_active ? 'Active' : 'Deactivated'}
                          </span>
                        </td>
                        <td className="py-3 text-slate-700 font-medium">
                          {u.saved_reports_count}
                        </td>
                        <td className="py-3 text-slate-500 text-[11px]">
                          {u.created_at ? new Date(u.created_at).toLocaleDateString() : '-'}
                        </td>
                        <td className="py-3 text-right pr-2">
                          {u.id !== currentUser.id ? (
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => handleToggleUserRole(u)}
                                className={`px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors border ${
                                  u.role === 'admin'
                                    ? 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200'
                                    : 'bg-[#1F06AC]/10 text-[#1F06AC] border-[#1F06AC]/20 hover:bg-[#1F06AC] hover:text-white'
                                }`}
                                title={u.role === 'admin' ? 'Demote to regular user' : 'Promote to administrator'}
                              >
                                {u.role === 'admin' ? 'Demote' : 'Make Admin'}
                              </button>
                              <button
                                onClick={() => handleToggleUserStatus(u)}
                                className={`px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors border ${
                                  u.is_active
                                    ? 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                                    : 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                                }`}
                              >
                                {u.is_active ? 'Deactivate' : 'Activate'}
                              </button>
                            </div>
                          ) : (
                            <span className="text-[11px] text-slate-400 italic">Current Admin</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'feedback' && (
            <div className="space-y-3">
              {feedbackList.length === 0 ? (
                <p className="text-xs text-slate-500 py-8 text-center">No feedback entries found in the database.</p>
              ) : (
                feedbackList.map((fb) => (
                  <div key={fb.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-xs">{fb.user_name}</span>
                        <span className="text-slate-500 text-[11px]">({fb.user_email})</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          fb.status === 'published' 
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-slate-200 text-slate-600 border border-slate-300'
                        }`}>
                          {fb.status?.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700">"{fb.message}"</p>
                      <div className="text-[10px] text-slate-500 flex items-center gap-2">
                        <span>Category: {fb.category}</span>
                        <span>•</span>
                        <span>Rating: {fb.rating}/5</span>
                        <span>•</span>
                        <span>{fb.comments?.length || 0} Comments</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleToggleFeedbackStatus(fb)}
                      className={`self-end sm:self-center px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors border ${
                        fb.status === 'published'
                          ? 'bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100'
                          : 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                      }`}
                    >
                      {fb.status === 'published' ? 'Archive' : 'Publish'}
                    </button>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
