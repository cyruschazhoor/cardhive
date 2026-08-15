import React, { useState } from 'react';
import { X, User, Mail, Building, Briefcase, Phone, CreditCard, Shield, Plus, Check, Trash2, Edit2, Sparkles, Layers } from 'lucide-react';
import { UserAccount, BusinessCardProfile } from '../types';
import { INITIAL_PROFILE } from '../data/defaultCard';

interface AccountSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserAccount;
  onUpdateUser: (updatedUser: UserAccount) => void;
  onSelectCard: (card: BusinessCardProfile) => void;
}

export const AccountSettingsModal: React.FC<AccountSettingsModalProps> = ({
  isOpen,
  onClose,
  user,
  onUpdateUser,
  onSelectCard,
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'cards' | 'plan'>('profile');

  // Edit profile form
  const [fullName, setFullName] = useState(user.fullName);
  const [email, setEmail] = useState(user.email);
  const [company, setCompany] = useState(user.company || '');
  const [jobTitle, setJobTitle] = useState(user.jobTitle || '');
  const [phone, setPhone] = useState(user.phone || '');
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl || '');

  // New card modal/form
  const [newCardName, setNewCardName] = useState('');
  const [showAddCardForm, setShowAddCardForm] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();

    // Update user personal info and update active card's contact info
    const updatedCards = user.cards.map((c) => {
      if (c.id === user.activeCardId) {
        return {
          ...c,
          fullName: fullName,
          email: email,
          company: company,
          jobTitle: jobTitle,
          phone: phone,
          monogram: fullName
            .split(' ')
            .map((n) => n[0])
            .join('')
            .substring(0, 2)
            .toUpperCase(),
        };
      }
      return c;
    });

    const updatedUser: UserAccount = {
      ...user,
      fullName,
      email,
      company,
      jobTitle,
      phone,
      avatarUrl,
      cards: updatedCards,
    };

    onUpdateUser(updatedUser);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleCreateNewCard = () => {
    if (!newCardName.trim()) return;

    const initials = fullName
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase() || 'BC';

    const newCard: BusinessCardProfile = {
      ...INITIAL_PROFILE,
      id: `card-${Date.now()}`,
      cardLabel: newCardName.trim(),
      fullName: fullName,
      jobTitle: jobTitle || 'Professional',
      company: company || 'Company',
      email: email,
      phone: phone || '+1 (555) 019-2834',
      monogram: initials,
    };

    const updatedUser: UserAccount = {
      ...user,
      cards: [...user.cards, newCard],
      activeCardId: newCard.id,
    };

    onUpdateUser(updatedUser);
    onSelectCard(newCard);
    setNewCardName('');
    setShowAddCardForm(false);
  };

  const handleDeleteCard = (cardId: string) => {
    if (user.cards.length <= 1) {
      alert('You must keep at least one digital business card in your account.');
      return;
    }

    const filtered = user.cards.filter((c) => c.id !== cardId);
    const newActiveId = user.activeCardId === cardId ? filtered[0].id : user.activeCardId;

    const updatedUser: UserAccount = {
      ...user,
      cards: filtered,
      activeCardId: newActiveId,
    };

    onUpdateUser(updatedUser);
    const activeCardObj = filtered.find((c) => c.id === newActiveId) || filtered[0];
    onSelectCard(activeCardObj);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
      <div className="bg-white dark:bg-zinc-900 border border-[#E5E5E5] dark:border-zinc-800 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative">
        {/* Header */}
        <div className="p-6 bg-[#F8F9FA] dark:bg-zinc-800/80 border-b border-[#E5E5E5] dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-black text-sm uppercase tracking-wider">
              {user.fullName.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xs font-black uppercase tracking-[0.2em] text-[#1A1A1A] dark:text-white">
                  Client Account & Cards
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-widest bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                  {user.plan} Account
                </span>
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mt-0.5">
                {user.email} • {user.cards.length} Digital Cards Saved
              </p>
            </div>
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
            onClick={() => setActiveTab('profile')}
            className={`flex-1 py-3 text-center text-xs font-black uppercase tracking-[0.15em] transition-all border-b-2 flex items-center justify-center gap-2 ${
              activeTab === 'profile'
                ? 'border-black dark:border-white text-[#1A1A1A] dark:text-white bg-[#F8F9FA] dark:bg-zinc-800/50'
                : 'border-transparent text-[#A0A0A0] hover:text-[#1A1A1A] dark:hover:text-white'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Personal Information</span>
          </button>

          <button
            onClick={() => setActiveTab('cards')}
            className={`flex-1 py-3 text-center text-xs font-black uppercase tracking-[0.15em] transition-all border-b-2 flex items-center justify-center gap-2 ${
              activeTab === 'cards'
                ? 'border-black dark:border-white text-[#1A1A1A] dark:text-white bg-[#F8F9FA] dark:bg-zinc-800/50'
                : 'border-transparent text-[#A0A0A0] hover:text-[#1A1A1A] dark:hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Digital Cards ({user.cards.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('plan')}
            className={`flex-1 py-3 text-center text-xs font-black uppercase tracking-[0.15em] transition-all border-b-2 flex items-center justify-center gap-2 ${
              activeTab === 'plan'
                ? 'border-black dark:border-white text-[#1A1A1A] dark:text-white bg-[#F8F9FA] dark:bg-zinc-800/50'
                : 'border-transparent text-[#A0A0A0] hover:text-[#1A1A1A] dark:hover:text-white'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>Subscription Tier</span>
          </button>
        </div>

        {/* Saved Toast */}
        {savedSuccess && (
          <div className="m-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 flex items-center gap-2 text-xs text-emerald-800 dark:text-emerald-300 font-bold uppercase tracking-wider">
            <Check className="w-4 h-4" />
            <span>Client profile information updated and synced!</span>
          </div>
        )}

        {/* Tab Content */}
        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-6">
          {activeTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#A0A0A0] absolute left-3.5 top-3" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs font-semibold rounded-xl bg-[#F8F9FA] dark:bg-zinc-800 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1.5">
                    Email Endpoint
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#A0A0A0] absolute left-3.5 top-3" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs font-semibold rounded-xl bg-[#F8F9FA] dark:bg-zinc-800 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1.5">
                    Company / Organization
                  </label>
                  <div className="relative">
                    <Building className="w-4 h-4 text-[#A0A0A0] absolute left-3.5 top-3" />
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs font-semibold rounded-xl bg-[#F8F9FA] dark:bg-zinc-800 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1.5">
                    Job Title / Role
                  </label>
                  <div className="relative">
                    <Briefcase className="w-4 h-4 text-[#A0A0A0] absolute left-3.5 top-3" />
                    <input
                      type="text"
                      value={jobTitle}
                      onChange={(e) => setJobTitle(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs font-semibold rounded-xl bg-[#F8F9FA] dark:bg-zinc-800 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1.5">
                    Mobile Phone (Optional)
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#A0A0A0] absolute left-3.5 top-3" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs font-semibold rounded-xl bg-[#F8F9FA] dark:bg-zinc-800 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1.5">
                    Avatar Photo Image URL
                  </label>
                  <input
                    type="url"
                    value={avatarUrl}
                    onChange={(e) => setAvatarUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3.5 py-2.5 text-xs font-semibold rounded-xl bg-[#F8F9FA] dark:bg-zinc-800 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-[#E5E5E5] dark:border-zinc-800 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-black text-white dark:bg-white dark:text-black font-extrabold text-[10px] uppercase tracking-widest hover:opacity-90 transition-opacity"
                >
                  Save Personal Information
                </button>
              </div>
            </form>
          )}

          {activeTab === 'cards' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#1A1A1A] dark:text-white">
                    Multiple Card Manager (Blinq Style)
                  </h3>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mt-0.5">
                    Create distinct cards for Work, Personal, Consulting, or Conferences
                  </p>
                </div>

                {!showAddCardForm && (
                  <button
                    onClick={() => setShowAddCardForm(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black text-white dark:bg-white dark:text-black font-extrabold text-[10px] uppercase tracking-widest hover:opacity-90 transition-opacity"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[3]" />
                    <span>Create Card</span>
                  </button>
                )}
              </div>

              {/* Add Card Form */}
              {showAddCardForm && (
                <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-zinc-800 border border-[#E5E5E5] dark:border-zinc-700 space-y-3">
                  <span className="block text-xs font-black uppercase tracking-wider text-[#1A1A1A] dark:text-white">
                    Add New Digital Card Label
                  </span>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={newCardName}
                      onChange={(e) => setNewCardName(e.target.value)}
                      placeholder="e.g. Advisory Card, Personal, Event Card"
                      className="flex-1 px-3.5 py-2 text-xs font-medium rounded-xl bg-white dark:bg-zinc-900 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white focus:outline-none"
                    />
                    <button
                      onClick={handleCreateNewCard}
                      className="px-4 py-2 rounded-xl bg-black text-white dark:bg-white dark:text-black font-extrabold text-[10px] uppercase tracking-widest"
                    >
                      Save Card
                    </button>
                    <button
                      onClick={() => setShowAddCardForm(false)}
                      className="px-3 py-2 text-xs text-[#A0A0A0] hover:text-[#1A1A1A] dark:hover:text-white"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Card List */}
              <div className="grid grid-cols-1 gap-3">
                {user.cards.map((card) => {
                  const isActive = card.id === user.activeCardId;
                  return (
                    <div
                      key={card.id}
                      className={`p-4 rounded-2xl border transition-all flex items-center justify-between ${
                        isActive
                          ? 'border-2 border-black dark:border-white bg-[#F8F9FA] dark:bg-zinc-800 shadow-sm'
                          : 'border-[#E5E5E5] dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-black'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-2xl flex items-center justify-center font-black text-xs text-white shadow-sm"
                          style={{ backgroundColor: card.accentColorHex || '#1A1A1A' }}
                        >
                          {card.monogram}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-xs uppercase tracking-wide text-[#1A1A1A] dark:text-white">
                              {card.cardLabel || card.company || 'Business Card'}
                            </span>
                            {isActive && (
                              <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-widest bg-black text-white dark:bg-white dark:text-black">
                                ACTIVE
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-[#707070] dark:text-zinc-400 mt-0.5">
                            {card.fullName} • {card.jobTitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {!isActive && (
                          <button
                            onClick={() => {
                              onUpdateUser({ ...user, activeCardId: card.id });
                              onSelectCard(card);
                            }}
                            className="px-3 py-1.5 rounded-full bg-[#F8F9FA] dark:bg-zinc-800 border border-[#E5E5E5] dark:border-zinc-700 text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] dark:text-white hover:bg-black hover:text-white transition-colors"
                          >
                            Switch To
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteCard(card.id)}
                          className="p-1.5 text-[#A0A0A0] hover:text-red-600 transition-colors"
                          title="Delete Card"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'plan' && (
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-[#F8F9FA] dark:bg-zinc-800 border border-[#E5E5E5] dark:border-zinc-700 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] block">
                    Current Client Subscription
                  </span>
                  <h3 className="text-sm font-black uppercase tracking-wider text-[#1A1A1A] dark:text-white mt-0.5">
                    {user.plan} Account Plan
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest bg-black text-white dark:bg-white dark:text-black">
                  ACTIVE
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { title: 'Free Tier', price: '$0/mo', features: ['1 Digital Card', 'Standard QR Code', 'Basic vCard Download'] },
                  { title: 'Pro Tier', price: '$9/mo', features: ['Unlimited Digital Cards', 'Zoho CRM Auto-Sync', 'NFC Tap Share', 'Apple/Google Wallet Pass'] },
                  { title: 'Enterprise', price: '$29/mo', features: ['Team Member Portal', 'Custom Brand Domain', 'Advanced Lead Analytics', 'Dedicated Support'] },
                ].map((p) => (
                  <div
                    key={p.title}
                    className={`p-4 rounded-2xl border space-y-3 ${
                      user.plan.toLowerCase() === p.title.toLowerCase().split(' ')[0]
                        ? 'border-2 border-black dark:border-white bg-[#F8F9FA] dark:bg-zinc-800'
                        : 'border-[#E5E5E5] dark:border-zinc-800 bg-white dark:bg-zinc-900'
                    }`}
                  >
                    <div>
                      <span className="font-extrabold text-xs uppercase tracking-wide text-[#1A1A1A] dark:text-white block">
                        {p.title}
                      </span>
                      <span className="text-base font-black text-[#1A1A1A] dark:text-white block mt-1">
                        {p.price}
                      </span>
                    </div>

                    <ul className="space-y-1.5 text-[10px] text-[#707070] dark:text-zinc-400">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-center gap-1.5">
                          <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => {
                        const newPlan = p.title.split(' ')[0] as 'Free' | 'Pro' | 'Enterprise';
                        onUpdateUser({ ...user, plan: newPlan });
                      }}
                      className="w-full py-2 rounded-xl bg-black text-white dark:bg-white dark:text-black text-[10px] font-extrabold uppercase tracking-widest hover:opacity-90 transition-opacity"
                    >
                      {user.plan.toLowerCase() === p.title.toLowerCase().split(' ')[0] ? 'Current Tier' : 'Upgrade Plan'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
