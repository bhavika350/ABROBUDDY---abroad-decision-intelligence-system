import React from 'react';
import { 
  RotateCcw, ShieldCheck, User, LogIn, 
  LogOut, Shield, MessageSquare, Clock, Sparkles 
} from 'lucide-react';
import Logo from './Logo';

export default function Navbar({ 
  step, 
  onRestart,
  currentUser,
  onOpenAuth,
  onLogout,
  onOpenProfileHistory,
  onOpenFeedback,
  onOpenAdmin
}) {
  const steps = [
    "Destination",
    "Category",
    "University",
    "Student Profile",
    "Study Duration",
    "Financial Planning",
    "Dossier Report"
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0B1020]/95 backdrop-blur-md border-b border-[#1E293B] shadow-lg shadow-black/20 print:hidden text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand */}
        <div 
          onClick={onRestart}
          className="cursor-pointer group flex items-center transition-transform hover:opacity-95"
          title="Return to AbroBuddy Overview"
        >
          <Logo variant="full" size={38} />
        </div>

        {/* Step Progress Pills (Shown when in assessment flow) */}
        {step > 0 && (
          <div className="hidden lg:flex items-center gap-2 text-xs">
            <span className="text-slate-400 font-medium">Step {step} of 7:</span>
            <span className="text-[#8B7CFF] font-semibold px-2.5 py-1 rounded-full bg-[#8B7CFF]/10 border border-[#8B7CFF]/30">
              {steps[step - 1] || "Assessment"}
            </span>
          </div>
        )}

        {/* Action Controls & Authentication Navigation */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Community Feedback Button */}
          <button
            onClick={onOpenFeedback}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#121A2B] text-slate-300 border border-[#1E293B] hover:text-[#8B7CFF] hover:border-[#8B7CFF]/40 transition-all"
            title="Read Community Reviews & Feedback"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#55D6BE]" />
            <span className="hidden sm:inline">Feedback</span>
          </button>

          {/* User Logged In state */}
          {currentUser ? (
            <div className="flex items-center gap-2">
              {/* Admin Dashboard shortcut if admin */}
              {currentUser.role === 'admin' && (
                <button
                  onClick={onOpenAdmin}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#8B7CFF]/15 text-[#8B7CFF] border border-[#8B7CFF]/30 hover:bg-[#8B7CFF] hover:text-[#0B1020] transition-all shadow-sm"
                  title="Open Admin Dashboard (/#admin)"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>Admin Console</span>
                </button>
              )}

              {/* My Profile & History button */}
              <button
                onClick={onOpenProfileHistory}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#121A2B] border border-[#1E293B] hover:border-[#8B7CFF]/40 text-slate-200 transition-all"
                title="View Saved Dossiers & Profile"
              >
                <div className="w-5 h-5 rounded-full bg-[#8B7CFF] text-[#0B1020] flex items-center justify-center text-[10px] font-extrabold">
                  {currentUser.full_name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <span className="hidden md:inline max-w-[100px] truncate">{currentUser.full_name}</span>
                <Clock className="w-3.5 h-3.5 text-[#55D6BE]" />
              </button>

              {/* Sign Out Button */}
              <button
                onClick={onLogout}
                className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors border border-transparent hover:border-rose-500/20"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpenAuth('login')}
                className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#121A2B] border border-[#1E293B] text-slate-200 hover:text-[#8B7CFF] hover:border-[#8B7CFF]/40 transition-all flex items-center gap-1.5"
              >
                <LogIn className="w-3.5 h-3.5 text-[#8B7CFF]" />
                <span>Sign In</span>
              </button>
              <button
                onClick={() => onOpenAuth('register')}
                className="hidden sm:flex items-center gap-1 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#8B7CFF] hover:bg-[#9D90FF] active:bg-[#7A6AE6] text-[#0B1020] shadow-sm shadow-[#8B7CFF]/20 transition-all"
              >
                <span>Sign Up</span>
              </button>
            </div>
          )}

          {/* Reset Assessment Button */}
          {step > 0 && (
            <button
              onClick={onRestart}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#121A2B] text-slate-300 hover:bg-[#1A253D] hover:text-white transition-colors border border-[#1E293B]"
              title="Restart Assessment"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Reset</span>
            </button>
          )}

        </div>

      </div>
    </header>
  );
}
