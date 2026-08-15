import React, { useState } from 'react';
import { X, Mail, Lock, User, Building, Phone, Briefcase, ArrowRight, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { UserAccount, BusinessCardProfile } from '../types';
import { INITIAL_PROFILE } from '../data/defaultCard';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserAccount) => void;
  onRegisterSuccess: (user: UserAccount) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  onRegisterSuccess,
}) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('register');
  
  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Register form state
  const [regFullName, setRegFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regCompany, setRegCompany] = useState('');
  const [regJobTitle, setRegJobTitle] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPlan, setRegPlan] = useState<'Free' | 'Pro' | 'Enterprise'>('Pro');

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!loginEmail || !loginPassword) {
      setErrorMessage('Please enter your email and password');
      return;
    }

    // Check stored accounts or create user account
    const existingAccountsRaw = localStorage.getItem('cardhive_accounts');
    let accounts: UserAccount[] = existingAccountsRaw ? JSON.parse(existingAccountsRaw) : [];

    const matched = accounts.find(
      (acc) => acc.email.toLowerCase() === loginEmail.toLowerCase().trim()
    );

    if (matched) {
      onLoginSuccess(matched);
      onClose();
    } else {
      // Create user session directly if it's new email
      const initials = loginEmail.substring(0, 2).toUpperCase();
      const newCard: BusinessCardProfile = {
        ...INITIAL_PROFILE,
        id: `card-${Date.now()}`,
        cardLabel: 'Primary Work Card',
        fullName: loginEmail.split('@')[0].replace('.', ' '),
        email: loginEmail,
        monogram: initials,
      };

      const newUser: UserAccount = {
        id: `usr-${Date.now()}`,
        email: loginEmail,
        password: loginPassword,
        fullName: loginEmail.split('@')[0].replace('.', ' '),
        company: 'Independent Professional',
        jobTitle: 'Member',
        plan: 'Pro',
        createdAt: new Date().toISOString().split('T')[0],
        cards: [newCard],
        activeCardId: newCard.id,
      };

      accounts.push(newUser);
      localStorage.setItem('cardhive_accounts', JSON.stringify(accounts));
      onLoginSuccess(newUser);
      onClose();
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!regFullName.trim() || !regEmail.trim() || !regPassword.trim()) {
      setErrorMessage('Full name, email, and password are required');
      return;
    }

    const initials = regFullName
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase() || 'CH';

    const newCard: BusinessCardProfile = {
      ...INITIAL_PROFILE,
      id: `card-${Date.now()}`,
      cardLabel: 'Primary Work Card',
      fullName: regFullName,
      jobTitle: regJobTitle || 'Professional',
      company: regCompany || 'Company',
      email: regEmail,
      phone: regPhone || '+1 (555) 000-1122',
      monogram: initials,
    };

    const newUser: UserAccount = {
      id: `usr-${Date.now()}`,
      email: regEmail,
      password: regPassword,
      fullName: regFullName,
      company: regCompany,
      jobTitle: regJobTitle,
      phone: regPhone,
      plan: regPlan,
      createdAt: new Date().toISOString().split('T')[0],
      cards: [newCard],
      activeCardId: newCard.id,
    };

    const existingAccountsRaw = localStorage.getItem('cardhive_accounts');
    let accounts: UserAccount[] = existingAccountsRaw ? JSON.parse(existingAccountsRaw) : [];
    accounts.push(newUser);
    localStorage.setItem('cardhive_accounts', JSON.stringify(accounts));

    onRegisterSuccess(newUser);
    onClose();
  };

  const handleQuickDemoLogin = (email: string, name: string, title: string, company: string) => {
    const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    
    const demoCard: BusinessCardProfile = {
      ...INITIAL_PROFILE,
      id: `card-demo-${Date.now()}`,
      cardLabel: 'Executive Work Card',
      fullName: name,
      jobTitle: title,
      company: company,
      email: email,
      monogram: initials,
    };

    const demoUser: UserAccount = {
      id: `usr-demo-${Date.now()}`,
      email,
      fullName: name,
      company,
      jobTitle: title,
      plan: 'Pro',
      createdAt: new Date().toISOString().split('T')[0],
      cards: [demoCard],
      activeCardId: demoCard.id,
    };

    onLoginSuccess(demoUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
      <div className="bg-white dark:bg-zinc-900 border border-[#E5E5E5] dark:border-zinc-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative">
        {/* Header */}
        <div className="p-6 bg-[#F8F9FA] dark:bg-zinc-800/80 border-b border-[#E5E5E5] dark:border-zinc-800 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-[#1A1A1A] dark:text-white">
                CARDHIVE ID
              </span>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-widest bg-black text-white dark:bg-white dark:text-black">
                BLINQ STYLE
              </span>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mt-0.5">
              Client Login, Profile Sync & Multi-Card Account
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white dark:bg-zinc-900 border border-[#E5E5E5] dark:border-zinc-700 flex items-center justify-center text-[#A0A0A0] hover:text-[#1A1A1A] dark:hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-[#E5E5E5] dark:border-zinc-800 bg-white dark:bg-zinc-900">
          <button
            onClick={() => { setActiveTab('register'); setErrorMessage(null); }}
            className={`flex-1 py-3 text-center text-xs font-black uppercase tracking-[0.15em] transition-all border-b-2 ${
              activeTab === 'register'
                ? 'border-black dark:border-white text-[#1A1A1A] dark:text-white bg-[#F8F9FA] dark:bg-zinc-800/50'
                : 'border-transparent text-[#A0A0A0] hover:text-[#1A1A1A] dark:hover:text-white'
            }`}
          >
            Create Account
          </button>
          <button
            onClick={() => { setActiveTab('login'); setErrorMessage(null); }}
            className={`flex-1 py-3 text-center text-xs font-black uppercase tracking-[0.15em] transition-all border-b-2 ${
              activeTab === 'login'
                ? 'border-black dark:border-white text-[#1A1A1A] dark:text-white bg-[#F8F9FA] dark:bg-zinc-800/50'
                : 'border-transparent text-[#A0A0A0] hover:text-[#1A1A1A] dark:hover:text-white'
            }`}
          >
            Client Sign In
          </button>
        </div>

        {/* Error Banner */}
        {errorMessage && (
          <div className="m-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 flex items-center gap-2 text-xs text-red-700 dark:text-red-300 font-medium">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {activeTab === 'register' ? (
            /* REGISTER FORM */
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="space-y-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#A0A0A0] absolute left-3.5 top-3" />
                    <input
                      type="text"
                      required
                      value={regFullName}
                      onChange={(e) => setRegFullName(e.target.value)}
                      placeholder="e.g. Elena Rostova"
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs font-semibold rounded-xl bg-[#F8F9FA] dark:bg-zinc-800 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#A0A0A0] absolute left-3.5 top-3" />
                      <input
                        type="email"
                        required
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        placeholder="elena@company.com"
                        className="w-full pl-10 pr-3.5 py-2.5 text-xs font-semibold rounded-xl bg-[#F8F9FA] dark:bg-zinc-800 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1">
                      Password *
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-[#A0A0A0] absolute left-3.5 top-3" />
                      <input
                        type="password"
                        required
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-3.5 py-2.5 text-xs font-semibold rounded-xl bg-[#F8F9FA] dark:bg-zinc-800 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1">
                      Company / Organization
                    </label>
                    <div className="relative">
                      <Building className="w-4 h-4 text-[#A0A0A0] absolute left-3.5 top-3" />
                      <input
                        type="text"
                        value={regCompany}
                        onChange={(e) => setRegCompany(e.target.value)}
                        placeholder="e.g. Apex BioLabs"
                        className="w-full pl-10 pr-3.5 py-2.5 text-xs font-semibold rounded-xl bg-[#F8F9FA] dark:bg-zinc-800 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1">
                      Job Title / Role
                    </label>
                    <div className="relative">
                      <Briefcase className="w-4 h-4 text-[#A0A0A0] absolute left-3.5 top-3" />
                      <input
                        type="text"
                        value={regJobTitle}
                        onChange={(e) => setRegJobTitle(e.target.value)}
                        placeholder="e.g. Head of AI Research"
                        className="w-full pl-10 pr-3.5 py-2.5 text-xs font-semibold rounded-xl bg-[#F8F9FA] dark:bg-zinc-800 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1">
                    Direct Phone Number (Optional)
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#A0A0A0] absolute left-3.5 top-3" />
                    <input
                      type="tel"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      placeholder="+1 (555) 012-3456"
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs font-semibold rounded-xl bg-[#F8F9FA] dark:bg-zinc-800 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                    />
                  </div>
                </div>

                {/* Account Plan Tier */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1.5">
                    Select Account Plan Tier
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Free', 'Pro', 'Enterprise'] as const).map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setRegPlan(tier)}
                        className={`p-2.5 rounded-xl border text-center transition-all ${
                          regPlan === tier
                            ? 'border-2 border-black dark:border-white bg-[#F8F9FA] dark:bg-zinc-800 font-extrabold text-[#1A1A1A] dark:text-white'
                            : 'border-[#E5E5E5] dark:border-zinc-800 text-[#A0A0A0] font-medium hover:border-black'
                        }`}
                      >
                        <div className="text-[11px] uppercase tracking-wider">{tier}</div>
                        <div className="text-[9px] text-[#707070] dark:text-zinc-400 mt-0.5">
                          {tier === 'Free' ? '1 Card' : tier === 'Pro' ? 'Unlimited Cards' : 'Team / Admin'}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-black text-white dark:bg-white dark:text-black font-extrabold text-xs uppercase tracking-[0.2em] hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-md"
              >
                <span>Register Client Account</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            /* LOGIN FORM */
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="space-y-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1">
                    Client Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#A0A0A0] absolute left-3.5 top-3" />
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="alex.roussov@nexus.io"
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs font-semibold rounded-xl bg-[#F8F9FA] dark:bg-zinc-800 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1">
                    Account Password *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#A0A0A0] absolute left-3.5 top-3" />
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs font-semibold rounded-xl bg-[#F8F9FA] dark:bg-zinc-800 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-black text-white dark:bg-white dark:text-black font-extrabold text-xs uppercase tracking-[0.2em] hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-md"
              >
                <span>Sign In To Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* 1-Click Quick Demo Sign In */}
              <div className="pt-4 border-t border-[#E5E5E5] dark:border-zinc-800 space-y-2">
                <span className="block text-[9px] font-mono font-bold uppercase tracking-widest text-[#A0A0A0] text-center">
                  Or Test With 1-Click Client Accounts
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin('alex.roussov@nexus.io', 'Alexander Roussov', 'Principal Design Architect', 'Nexus Systems')}
                    className="p-2.5 rounded-xl bg-[#F8F9FA] dark:bg-zinc-800/80 border border-[#E5E5E5] dark:border-zinc-700 text-left hover:border-black dark:hover:border-white transition-all text-xs"
                  >
                    <span className="font-extrabold text-[#1A1A1A] dark:text-white block text-[11px]">
                      Alexander Roussov
                    </span>
                    <span className="text-[10px] text-[#A0A0A0] block">
                      Nexus Systems • Pro
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin('elena.rostova@apexbio.org', 'Dr. Elena Rostova', 'Head of AI Research', 'Apex BioLabs')}
                    className="p-2.5 rounded-xl bg-[#F8F9FA] dark:bg-zinc-800/80 border border-[#E5E5E5] dark:border-zinc-700 text-left hover:border-black dark:hover:border-white transition-all text-xs"
                  >
                    <span className="font-extrabold text-[#1A1A1A] dark:text-white block text-[11px]">
                      Dr. Elena Rostova
                    </span>
                    <span className="text-[10px] text-[#A0A0A0] block">
                      Apex BioLabs • Enterprise
                    </span>
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* Features badge */}
          <div className="pt-2 flex items-center justify-between text-[10px] font-mono text-[#A0A0A0]">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Encrypted Storage</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Zoho CRM Ready</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
