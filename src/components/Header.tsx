import React, { useState } from 'react';
import { CreditCard, Users, RefreshCw, BarChart3, QrCode, Wallet, Download, Share2, Radio, User, LogIn, ChevronDown, Settings, LogOut } from 'lucide-react';
import { UserAccount, BusinessCardProfile } from '../types';

interface HeaderProps {
  activeTab: 'editor' | 'leads' | 'zoho' | 'analytics' | 'public-view';
  setActiveTab: (tab: 'editor' | 'leads' | 'zoho' | 'analytics' | 'public-view') => void;
  zohoConnected: boolean;
  user: UserAccount | null;
  activeCard: BusinessCardProfile;
  onOpenQr: () => void;
  onOpenWallet: () => void;
  onDownloadVCard: () => void;
  onShareCard: () => void;
  onOpenAuthModal: () => void;
  onOpenAccountModal: () => void;
  onOpenNfcModal: () => void;
  onLogout: () => void;
  onSelectCard: (card: BusinessCardProfile) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  zohoConnected,
  user,
  activeCard,
  onOpenQr,
  onOpenWallet,
  onDownloadVCard,
  onShareCard,
  onOpenAuthModal,
  onOpenAccountModal,
  onOpenNfcModal,
  onLogout,
  onSelectCard,
}) => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F8F9FA]/95 dark:bg-zinc-950/95 backdrop-blur-md border-b border-[#E5E5E5] dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3">
            <div className="text-2xl sm:text-3xl font-black tracking-tighter uppercase text-[#1A1A1A] dark:text-white font-sans flex items-center gap-1.5">
              <span>CARDHIVE</span>
              <span className="text-[9px] font-mono font-black text-emerald-600 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800 px-2 py-0.5 rounded-full uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950/60">
                BLINQ
              </span>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-8 text-[11px] font-bold uppercase tracking-widest">
            <button
              onClick={() => setActiveTab('editor')}
              className={`transition-colors pb-1 ${
                activeTab === 'editor'
                  ? 'border-b-2 border-black dark:border-white text-black dark:text-white'
                  : 'text-[#707070] hover:text-black dark:hover:text-white'
              }`}
            >
              Templates & Editor
            </button>

            <button
              onClick={() => setActiveTab('leads')}
              className={`transition-colors pb-1 ${
                activeTab === 'leads'
                  ? 'border-b-2 border-black dark:border-white text-black dark:text-white'
                  : 'text-[#707070] hover:text-black dark:hover:text-white'
              }`}
            >
              CRM Pipeline
            </button>

            <button
              onClick={() => setActiveTab('zoho')}
              className={`flex items-center gap-1.5 transition-colors pb-1 ${
                activeTab === 'zoho'
                  ? 'border-b-2 border-black dark:border-white text-black dark:text-white'
                  : 'text-[#707070] hover:text-black dark:hover:text-white'
              }`}
            >
              <span>Zoho Sync</span>
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  zohoConnected ? 'bg-emerald-600' : 'bg-amber-500'
                }`}
              />
            </button>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`transition-colors pb-1 ${
                activeTab === 'analytics'
                  ? 'border-b-2 border-black dark:border-white text-black dark:text-white'
                  : 'text-[#707070] hover:text-black dark:hover:text-white'
              }`}
            >
              Analytics
            </button>
          </nav>

          {/* Action Quick Buttons */}
          <div className="flex items-center gap-2">
            {/* NFC Instant Share (Blinq style) */}
            <button
              onClick={onOpenNfcModal}
              title="Instant NFC Tap Share"
              className="px-3 py-2 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest rounded-full cursor-pointer hover:bg-emerald-700 transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              <span className="hidden sm:inline">NFC Tap</span>
            </button>

            <button
              onClick={onOpenQr}
              title="Show Business Card QR Code"
              className="px-3 py-2 bg-black text-white dark:bg-white dark:text-black text-[10px] font-extrabold uppercase tracking-widest rounded-full cursor-pointer hover:opacity-90 transition-opacity flex items-center gap-1.5 shadow-sm"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">QR</span>
            </button>

            <button
              onClick={onOpenWallet}
              title="Add to Phone Wallet"
              className="p-2 sm:px-3 sm:py-2 bg-white dark:bg-zinc-900 text-black dark:text-white border border-[#E5E5E5] dark:border-zinc-800 text-[10px] font-bold uppercase tracking-widest rounded-full hover:border-black dark:hover:border-white transition-colors flex items-center gap-1.5"
            >
              <Wallet className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Wallet</span>
            </button>

            <button
              onClick={onShareCard}
              title="Copy Business Card Link"
              className="p-2 text-black dark:text-white hover:bg-[#E5E5E5] dark:hover:bg-zinc-800 rounded-full transition-colors"
            >
              <Share2 className="w-4 h-4" />
            </button>

            {/* Divider */}
            <div className="h-6 w-px bg-[#E5E5E5] dark:bg-zinc-800 mx-1 hidden sm:block" />

            {/* Account Registration & Auth Pill */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center gap-2 p-1.5 pl-2.5 rounded-full bg-white dark:bg-zinc-900 border border-[#E5E5E5] dark:border-zinc-800 hover:border-black dark:hover:border-white transition-all shadow-sm"
                >
                  <div className="w-6 h-6 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-black text-[10px] uppercase">
                    {user.fullName.substring(0, 2).toUpperCase()}
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1A1A1A] dark:text-white hidden sm:inline max-w-[90px] truncate">
                    {user.fullName.split(' ')[0]}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#A0A0A0]" />
                </button>

                {/* Profile Dropdown */}
                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-zinc-900 border border-[#E5E5E5] dark:border-zinc-800 rounded-2xl shadow-xl p-2 z-50 animate-fadeIn space-y-1">
                    <div className="p-3 border-b border-[#E5E5E5] dark:border-zinc-800">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black uppercase text-[#1A1A1A] dark:text-white truncate block">
                          {user.fullName}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[8px] font-mono font-bold uppercase tracking-widest bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                          {user.plan}
                        </span>
                      </div>
                      <span className="text-[10px] text-[#A0A0A0] truncate block mt-0.5">
                        {user.email}
                      </span>
                    </div>

                    {/* Cards Switcher Section */}
                    {user.cards && user.cards.length > 0 && (
                      <div className="py-2 border-b border-[#E5E5E5] dark:border-zinc-800">
                        <span className="px-3 block text-[9px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1">
                          Switch Card ({user.cards.length})
                        </span>
                        {user.cards.map((c) => (
                          <button
                            key={c.id}
                            onClick={() => {
                              onSelectCard(c);
                              setShowDropdown(false);
                            }}
                            className={`w-full text-left px-3 py-1.5 rounded-xl text-xs flex items-center justify-between ${
                              c.id === activeCard.id
                                ? 'bg-black text-white dark:bg-white dark:text-black font-extrabold'
                                : 'text-[#1A1A1A] dark:text-zinc-300 hover:bg-[#F8F9FA] dark:hover:bg-zinc-800'
                            }`}
                          >
                            <span className="truncate">{c.cardLabel || c.company || 'Business Card'}</span>
                            {c.id === activeCard.id && (
                              <span className="text-[8px] font-mono uppercase tracking-widest">Active</span>
                            )}
                          </button>
                        ))}
                      </div>
                    )}

                    <button
                      onClick={() => {
                        onOpenAccountModal();
                        setShowDropdown(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-[#1A1A1A] dark:text-zinc-200 hover:bg-[#F8F9FA] dark:hover:bg-zinc-800 flex items-center gap-2"
                    >
                      <Settings className="w-3.5 h-3.5 text-[#A0A0A0]" />
                      <span>Account Personal Info</span>
                    </button>

                    <button
                      onClick={() => {
                        onLogout();
                        setShowDropdown(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 flex items-center gap-2"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenAuthModal}
                className="px-3.5 py-2 bg-black text-white dark:bg-white dark:text-black font-black text-[10px] uppercase tracking-widest rounded-full hover:opacity-90 transition-opacity flex items-center gap-1.5 shadow-sm"
              >
                <LogIn className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Register / Sign In</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Sub-Navigation Bar */}
        <div className="flex lg:hidden items-center justify-around py-3 border-t border-[#E5E5E5] dark:border-zinc-800 text-[10px] font-bold uppercase tracking-widest">
          <button
            onClick={() => setActiveTab('editor')}
            className={activeTab === 'editor' ? 'text-black dark:text-white font-black underline' : 'text-[#707070]'}
          >
            Templates
          </button>
          <button
            onClick={() => setActiveTab('leads')}
            className={activeTab === 'leads' ? 'text-black dark:text-white font-black underline' : 'text-[#707070]'}
          >
            Pipeline
          </button>
          <button
            onClick={() => setActiveTab('zoho')}
            className={activeTab === 'zoho' ? 'text-black dark:text-white font-black underline' : 'text-[#707070]'}
          >
            Zoho
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={activeTab === 'analytics' ? 'text-black dark:text-white font-black underline' : 'text-[#707070]'}
          >
            Analytics
          </button>
        </div>
      </div>
    </header>
  );
};
