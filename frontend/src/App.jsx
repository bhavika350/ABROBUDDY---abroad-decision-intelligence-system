import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import StepCountry from './components/StepCountry';
import StepCategory from './components/StepCategory';
import StepUniversity from './components/StepUniversity';
import StepProfile from './components/StepProfile';
import StepDuration from './components/StepDuration';
import StepFinancials from './components/StepFinancials';
import ReportDashboard from './components/ReportDashboard';

import AuthModal from './components/AuthModal';
import ProfileHistoryModal from './components/ProfileHistoryModal';
import FeedbackSection from './components/FeedbackSection';
import AdminDashboard from './components/AdminDashboard';

const API_BASE = 'http://localhost:8000';

export default function App() {
  // Step state: 0 = Landing, 1 = Country, 2 = Category, 3 = University, 4 = Profile, 5 = Duration, 6 = Financials, 7 = Report
  const [step, setStep] = useState(0);

  // Authentication & User State
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('abrobuddy_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });
  const [authToken, setAuthToken] = useState(() => {
    return localStorage.getItem('abrobuddy_token') || null;
  });

  // Modal Visibility States
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login');
  const [profileHistoryModalOpen, setProfileHistoryModalOpen] = useState(false);
  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);

  // Data fetching states
  const [countries, setCountries] = useState([]);
  const [categories, setCategories] = useState([]);
  const [universities, setUniversities] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [apiError, setApiError] = useState(null);

  // User selections
  const [selectedCountry, setSelectedCountry] = useState('USA');
  const [selectedCategory, setSelectedCategory] = useState('computer_science');
  const [selectedUni, setSelectedUni] = useState(null);

  // Profile
  const [profile, setProfile] = useState({
    academic_background: "Bachelor of Technology in Computer Science & Engineering",
    academic_score: "8.6 CGPA / 3.7 Equivalent",
    primary_interest: "Machine Learning & Distributed Systems",
    climate_preference: "Temperate / Four-Season",
    transit_preference: "Public Transit & Walkable Metro",
    housing_preference: "Off-Campus Shared Apartment"
  });

  // Duration: 2 years (required demo scenario)
  const [durationYears, setDurationYears] = useState(2.0);

  // Financial inputs
  const [financials, setFinancials] = useState({
    savings: 45000,
    family_contribution: 65000,
    other_funding: 15000,
    custom_flight: 1200,
    custom_deposit: 1500
  });

  // Generated Report Data
  const [reportData, setReportData] = useState(null);

  // Validate active token on mount
  useEffect(() => {
    if (authToken) {
      fetch(`${API_BASE}/api/auth/me`, {
        headers: { 'Authorization': `Bearer ${authToken}` }
      })
        .then(res => res.json())
        .then(data => {
          if (data.user) {
            setCurrentUser(data.user);
            localStorage.setItem('abrobuddy_user', JSON.stringify(data.user));
            // Sync saved user profile if available
            if (data.user.profile) {
              syncProfileFromUser(data.user.profile);
            }
          } else {
            handleLogout();
          }
        })
        .catch(() => {
          // Keep cached user if offline or server momentarily starting
        });
    }
  }, [authToken]);

  // Check URL route or hash for admin direct access (e.g. /#admin or /admin)
  useEffect(() => {
    const handleUrlRoute = () => {
      const isTargetingAdmin = window.location.hash === '#admin' || window.location.pathname.endsWith('/admin');
      if (isTargetingAdmin) {
        if (currentUser?.role === 'admin') {
          setAdminModalOpen(true);
        } else if (!currentUser && !authToken) {
          // If unauthenticated user navigates directly to #admin, prompt sign in
          openAuthModal('login');
        }
      }
    };

    handleUrlRoute();
    window.addEventListener('hashchange', handleUrlRoute);
    window.addEventListener('popstate', handleUrlRoute);
    return () => {
      window.removeEventListener('hashchange', handleUrlRoute);
      window.removeEventListener('popstate', handleUrlRoute);
    };
  }, [currentUser, authToken]);

  // Fetch initial countries and categories
  useEffect(() => {
    fetchCountries();
    fetchCategories('USA');
  }, []);

  // Fetch universities when country or category changes
  useEffect(() => {
    if (selectedCountry && selectedCategory) {
      fetchUniversities(selectedCountry, selectedCategory);
    }
  }, [selectedCountry, selectedCategory]);

  const syncProfileFromUser = (userProf) => {
    setProfile(prev => ({
      academic_background: userProf.academic_background || prev.academic_background,
      academic_score: userProf.academic_score || prev.academic_score,
      primary_interest: userProf.primary_interest || prev.primary_interest,
      climate_preference: userProf.climate_preference || prev.climate_preference,
      transit_preference: userProf.transit_preference || prev.transit_preference,
      housing_preference: userProf.housing_preference || prev.housing_preference
    }));
  };

  const handleAuthSuccess = (userData, token) => {
    setCurrentUser(userData);
    setAuthToken(token);
    localStorage.setItem('abrobuddy_user', JSON.stringify(userData));
    localStorage.setItem('abrobuddy_token', token);
    if (userData.profile) {
      syncProfileFromUser(userData.profile);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setAuthToken(null);
    localStorage.removeItem('abrobuddy_user');
    localStorage.removeItem('abrobuddy_token');
    fetch(`${API_BASE}/api/auth/logout`, { method: 'POST' }).catch(() => {});
  };

  const handleUpdateUser = (updatedUser) => {
    setCurrentUser(updatedUser);
    localStorage.setItem('abrobuddy_user', JSON.stringify(updatedUser));
    if (updatedUser.profile) {
      syncProfileFromUser(updatedUser.profile);
    }
  };

  const handleLoadSavedReport = (savedReportData, savedDuration) => {
    setReportData(savedReportData);
    if (savedDuration) setDurationYears(savedDuration);
    setStep(7); // Jump directly to Report Dashboard
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAuthModal = (mode = 'login') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const fetchCountries = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/countries`);
      const data = await res.json();
      if (data.countries) {
        setCountries(data.countries);
      }
    } catch (err) {
      console.warn("Using fallback countries", err);
      setCountries([
        { id: "USA", name: "United States of America", code: "US", flag: "🇺🇸", available_in_demo: true, currency: "USD", currency_symbol: "$" },
        { id: "UK", name: "United Kingdom", code: "GB", flag: "🇬🇧", available_in_demo: true, currency: "GBP", currency_symbol: "£" },
        { id: "Canada", name: "Canada", code: "CA", flag: "🇨🇦", available_in_demo: true, currency: "CAD", currency_symbol: "C$" },
        { id: "Australia", name: "Australia", code: "AU", flag: "🇦🇺", available_in_demo: true, currency: "AUD", currency_symbol: "A$" },
        { id: "Germany", name: "Germany", code: "DE", flag: "🇩🇪", available_in_demo: true, currency: "EUR", currency_symbol: "€" }
      ]);
    }
  };

  const fetchCategories = async (country) => {
    try {
      const res = await fetch(`${API_BASE}/api/categories?country=${country}`);
      const data = await res.json();
      if (data.categories) {
        setCategories(data.categories);
      }
    } catch (err) {
      console.warn("Using fallback categories", err);
      setCategories([
        { id: "computer_science", name: "Computer Science", icon: "Code", description: "Software Systems & AI", available: true, demo_focus: true },
        { id: "data_science", name: "Data Science & Analytics", icon: "BarChart3", description: "Big Data & Machine Learning", available: true, demo_focus: false }
      ]);
    }
  };

  const fetchUniversities = async (country, category) => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/universities?country=${country}&category=${category}`);
      const data = await res.json();
      if (data.universities && data.universities.length > 0) {
        setUniversities(data.universities);
        // Default select top institution if none selected
        if (!selectedUni || selectedUni.country !== country) {
          setSelectedUni(data.universities[0]);
        }
      }
    } catch (err) {
      console.error("Error loading universities", err);
    } finally {
      setIsLoading(false);
    }
  };

  const generateReportForPayload = async (overrideDuration = null) => {
    const dur = overrideDuration !== null ? overrideDuration : durationYears;
    setIsGenerating(true);
    setApiError(null);

    const payload = {
      country: selectedCountry,
      category: selectedCategory,
      university_id: selectedUni?.id || 'mit_cambridge',
      university_name: selectedUni?.name || 'MIT',
      city: selectedUni?.city || 'Cambridge',
      program: selectedUni?.program || 'Computer Science',
      level: selectedUni?.level || 'Master',
      duration_years: dur,
      annual_tuition: selectedUni?.annual_tuition_usd || 58000,
      monthly_rent: selectedUni?.monthly_rent_usd || 2100,
      savings: Number(financials.savings || 0),
      family_contribution: Number(financials.family_contribution || 0),
      other_funding: Number(financials.other_funding || 0),
      custom_flight: Number(financials.custom_flight || 1200),
      custom_deposit: Number(financials.custom_deposit || 1500),
      academic_background: profile.academic_background,
      academic_score: profile.academic_score,
      climate_preference: profile.climate_preference,
      transit_preference: profile.transit_preference,
      living_cost_index: selectedUni?.living_cost_index
    };

    try {
      const res = await fetch(`${API_BASE}/api/report/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        throw new Error(`Report generation failed: ${res.statusText}`);
      }

      const data = await res.json();
      setReportData(data);
      setDurationYears(dur);
      setStep(7); // Jump to Report view
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error("Generate error:", err);
      setApiError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDurationRecalculate = (newDur) => {
    generateReportForPayload(newDur);
  };

  const restartAssessment = () => {
    setStep(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAdmin = () => {
    if (currentUser?.role === 'admin') {
      setAdminModalOpen(true);
      window.location.hash = 'admin';
    } else if (!currentUser) {
      openAuthModal('login');
    }
  };

  const handleCloseAdmin = () => {
    setAdminModalOpen(false);
    if (window.location.hash === '#admin') {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans selection:bg-[#8B7CFF] selection:text-[#0B1020] ${
      step === 0 ? 'bg-[#0B1020] text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Top Navbar */}
      <Navbar 
        step={step} 
        onRestart={restartAssessment}
        currentUser={currentUser}
        onOpenAuth={openAuthModal}
        onLogout={handleLogout}
        onOpenProfileHistory={() => setProfileHistoryModalOpen(true)}
        onOpenFeedback={() => setFeedbackModalOpen(true)}
        onOpenAdmin={handleOpenAdmin}
      />

      {/* Main Flow Content */}
      <main className="flex-1">
        {step === 0 && (
          <LandingPage onStart={() => setStep(1)} />
        )}

        {step === 1 && (
          <StepCountry
            countries={countries}
            selectedCountry={selectedCountry}
            onSelectCountry={(c) => setSelectedCountry(c)}
            onNext={() => setStep(2)}
            onBack={() => setStep(0)}
          />
        )}

        {step === 2 && (
          <StepCategory
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={(cat) => setSelectedCategory(cat)}
            onNext={() => setStep(3)}
            onBack={() => setStep(1)}
            country={selectedCountry}
          />
        )}

        {step === 3 && (
          <StepUniversity
            universities={universities}
            selectedUni={selectedUni}
            onSelectUni={(u) => setSelectedUni(u)}
            onNext={() => setStep(4)}
            onBack={() => setStep(2)}
            country={selectedCountry}
            category={selectedCategory}
          />
        )}

        {step === 4 && (
          <StepProfile
            profile={profile}
            onChangeProfile={setProfile}
            onNext={() => setStep(5)}
            onBack={() => setStep(3)}
            selectedUni={selectedUni}
          />
        )}

        {step === 5 && (
          <StepDuration
            durationYears={durationYears}
            onChangeDuration={setDurationYears}
            onNext={() => setStep(6)}
            onBack={() => setStep(4)}
            selectedUni={selectedUni}
          />
        )}

        {step === 6 && (
          <StepFinancials
            financials={financials}
            onChangeFinancials={setFinancials}
            selectedUni={selectedUni}
            durationYears={durationYears}
            onGenerateReport={() => generateReportForPayload()}
            onBack={() => setStep(5)}
            isGenerating={isGenerating}
          />
        )}

        {step === 7 && reportData && (
          <ReportDashboard
            reportData={reportData}
            onDurationChange={handleDurationRecalculate}
            onBackToEdit={() => setStep(6)}
            onRestart={restartAssessment}
            currentUser={currentUser}
            authToken={authToken}
            onOpenAuth={openAuthModal}
            apiBase={API_BASE}
          />
        )}

        {/* Global Loading Overlay */}
        {isGenerating && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-4">
            <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 shadow-xl flex items-center justify-center mb-4">
              <div className="w-8 h-8 border-3 border-[#1F06AC] border-t-transparent rounded-full animate-spin"></div>
            </div>
            <div className="bg-white px-6 py-4 rounded-2xl shadow-xl border border-slate-200 text-center max-w-sm">
              <h3 className="text-base font-bold text-[#1F06AC] mb-1">Synthesizing Decision Intelligence Dossier</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Fetching live USGS seismic feeds, Open-Meteo AQI, cross-referencing QS 2025 and calculating dual-tier finances...
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Global Modals */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
        initialMode={authModalMode}
        apiBase={API_BASE}
      />

      <ProfileHistoryModal
        isOpen={profileHistoryModalOpen}
        onClose={() => setProfileHistoryModalOpen(false)}
        currentUser={currentUser}
        authToken={authToken}
        onUpdateUser={handleUpdateUser}
        onLoadSavedReport={handleLoadSavedReport}
        onOpenAdmin={handleOpenAdmin}
        apiBase={API_BASE}
      />

      <FeedbackSection
        isOpen={feedbackModalOpen}
        onClose={() => setFeedbackModalOpen(false)}
        currentUser={currentUser}
        authToken={authToken}
        onOpenAuth={openAuthModal}
        apiBase={API_BASE}
      />

      {currentUser?.role === 'admin' && (
        <AdminDashboard
          isOpen={adminModalOpen}
          onClose={handleCloseAdmin}
          currentUser={currentUser}
          authToken={authToken}
          apiBase={API_BASE}
        />
      )}
    </div>
  );
}
