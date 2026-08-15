import React, { useState, useEffect } from 'react';
import { BusinessCardProfile, CardTemplate, ZohoConfig, Lead, ZohoSyncLog, CardAnalytics, LeadStatus, UserAccount } from './types';
import { INITIAL_PROFILE, TEMPLATES, INITIAL_ZOHO_CONFIG, INITIAL_LEADS, INITIAL_ANALYTICS, INITIAL_USER_ACCOUNT } from './data/defaultCard';
import { downloadVCard } from './utils/vcard';
import { Header } from './components/Header';
import { CardEditor } from './components/CardEditor';
import { TemplateSelector } from './components/TemplateSelector';
import { CardPreview } from './components/CardPreview';
import { QrCodeModal } from './components/QrCodeModal';
import { WalletModal } from './components/WalletModal';
import { PublicConnectModal } from './components/PublicConnectModal';
import { ZohoCrmManager } from './components/ZohoCrmManager';
import { CrmLeadTable } from './components/CrmLeadTable';
import { AnalyticsPanel } from './components/AnalyticsPanel';
import { AuthModal } from './components/AuthModal';
import { AccountSettingsModal } from './components/AccountSettingsModal';
import { NfcShareModal } from './components/NfcShareModal';

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<'editor' | 'leads' | 'zoho' | 'analytics' | 'public-view'>('editor');

  // Client User Account State
  const [user, setUser] = useState<UserAccount | null>(() => {
    const saved = localStorage.getItem('cardhive_current_user');
    return saved ? JSON.parse(saved) : INITIAL_USER_ACCOUNT;
  });

  // Business Card Profile State
  const [profile, setProfile] = useState<BusinessCardProfile>(() => {
    const saved = localStorage.getItem('cardsync_profile');
    if (saved) return JSON.parse(saved);
    if (user && user.cards && user.cards.length > 0) {
      return user.cards.find((c) => c.id === user.activeCardId) || user.cards[0];
    }
    return INITIAL_PROFILE;
  });

  // Active Template
  const [activeTemplate, setActiveTemplate] = useState<CardTemplate>(() => {
    return TEMPLATES.find((t) => t.id === profile.templateId) || TEMPLATES[0];
  });

  // Zoho Config State
  const [zohoConfig, setZohoConfig] = useState<ZohoConfig>(() => {
    const saved = localStorage.getItem('cardsync_zoho_config');
    return saved ? JSON.parse(saved) : INITIAL_ZOHO_CONFIG;
  });

  // Leads State
  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem('cardsync_leads');
    return saved ? JSON.parse(saved) : INITIAL_LEADS;
  });

  // Sync Logs
  const [syncLogs, setSyncLogs] = useState<ZohoSyncLog[]>([
    {
      id: 'log-1',
      timestamp: '2026-07-23 18:15',
      leadName: 'Marcus Sterling',
      status: 'Success',
      message: 'Created Lead #489201938201 in Zoho CRM Leads module',
      zohoLeadId: '489201938201',
    },
  ]);

  // Analytics State
  const [analytics, setAnalytics] = useState<CardAnalytics>(INITIAL_ANALYTICS);

  // Modals State
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [isWalletOpen, setIsWalletOpen] = useState(false);
  const [isConnectOpen, setIsConnectOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isNfcOpen, setIsNfcOpen] = useState(false);

  // Persist User Session
  useEffect(() => {
    if (user) {
      localStorage.setItem('cardhive_current_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('cardhive_current_user');
    }
  }, [user]);

  // Persist Profile and sync to active card in user account
  useEffect(() => {
    localStorage.setItem('cardsync_profile', JSON.stringify(profile));
    if (user) {
      setUser((prevUser) => {
        if (!prevUser) return null;
        const updatedCards = prevUser.cards.map((c) =>
          c.id === profile.id ? profile : c
        );
        return {
          ...prevUser,
          cards: updatedCards,
        };
      });
    }
  }, [profile]);

  // Persist Zoho Config
  useEffect(() => {
    localStorage.setItem('cardsync_zoho_config', JSON.stringify(zohoConfig));
  }, [zohoConfig]);

  // Persist Leads
  useEffect(() => {
    localStorage.setItem('cardsync_leads', JSON.stringify(leads));
  }, [leads]);

  // Auth Callbacks
  const handleLoginSuccess = (loggedInUser: UserAccount) => {
    setUser(loggedInUser);
    if (loggedInUser.cards && loggedInUser.cards.length > 0) {
      const activeCardObj =
        loggedInUser.cards.find((c) => c.id === loggedInUser.activeCardId) ||
        loggedInUser.cards[0];
      setProfile(activeCardObj);
      const t = TEMPLATES.find((tpl) => tpl.id === activeCardObj.templateId) || TEMPLATES[0];
      setActiveTemplate(t);
    }
  };

  const handleRegisterSuccess = (registeredUser: UserAccount) => {
    setUser(registeredUser);
    if (registeredUser.cards && registeredUser.cards.length > 0) {
      setProfile(registeredUser.cards[0]);
    }
  };

  const handleUpdateUser = (updatedUser: UserAccount) => {
    setUser(updatedUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleSelectCard = (card: BusinessCardProfile) => {
    setProfile(card);
    const t = TEMPLATES.find((tpl) => tpl.id === card.templateId) || TEMPLATES[0];
    setActiveTemplate(t);
    if (user) {
      setUser({
        ...user,
        activeCardId: card.id,
      });
    }
  };

  // Handle Template Selection
  const handleSelectTemplate = (template: CardTemplate) => {
    setActiveTemplate(template);
    setProfile((prev) => ({
      ...prev,
      templateId: template.id,
      accentColorHex: template.accentColorHex,
    }));
  };

  // Handle Accent Color Change
  const handleAccentColorChange = (hex: string) => {
    setProfile((prev) => ({ ...prev, accentColorHex: hex }));
    setActiveTemplate((prev) => ({ ...prev, accentColorHex: hex }));
  };

  // Trigger Single Lead Sync to Zoho CRM via Backend Endpoint
  const handleSyncLeadToZoho = async (leadToSync: Lead) => {
    try {
      const res = await fetch('/api/zoho/sync-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lead: leadToSync, zohoConfig }),
      });

      const data = await res.json();

      if (data.success) {
        setLeads((prev) =>
          prev.map((l) =>
            l.id === leadToSync.id
              ? {
                  ...l,
                  syncedToZoho: true,
                  zohoLeadId: data.zohoLeadId,
                  status: 'In Zoho CRM',
                  syncedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                }
              : l
          )
        );

        const newLog: ZohoSyncLog = {
          id: `log-${Date.now()}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          leadName: leadToSync.fullName,
          status: 'Success',
          message: data.message,
          zohoLeadId: data.zohoLeadId,
        };
        setSyncLogs((prev) => [newLog, ...prev]);
      }
    } catch (err) {
      console.error('Failed to sync lead to Zoho CRM', err);
    }
  };

  // Sync All Unsynced Leads
  const handleSyncAllLeads = async () => {
    const unsynced = leads.filter((l) => !l.syncedToZoho);
    for (const lead of unsynced) {
      await handleSyncLeadToZoho(lead);
    }
  };

  // Handle Lead Submitted from Connect Exchange Modal or NFC Tap
  const handleSubmitLead = async (leadData: Partial<Lead>): Promise<{ zohoSynced: boolean; message: string }> => {
    const newLead: Lead = {
      id: `lead-${Date.now()}`,
      fullName: leadData.fullName || 'Anonymous Contact',
      email: leadData.email || '',
      phone: leadData.phone || '',
      company: leadData.company || 'Self-Employed',
      jobTitle: leadData.jobTitle || 'Professional',
      notes: leadData.notes || '',
      tags: ['Digital Card Exchange', leadData.source || 'Blinq NFC'],
      status: zohoConfig.autoSyncLeads ? 'In Zoho CRM' : 'New Lead',
      capturedAt: new Date().toLocaleString([], { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }),
      source: leadData.source || 'Card Link Exchange',
      syncedToZoho: false,
    };

    let zohoSynced = false;
    let message = 'Contact detail saved to CRM Pipeline.';

    setLeads((prev) => [newLead, ...prev]);
    setAnalytics((prev) => ({
      ...prev,
      leadsCapturedCount: prev.leadsCapturedCount + 1,
    }));

    if (zohoConfig.autoSyncLeads) {
      try {
        const res = await fetch('/api/zoho/sync-lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ lead: newLead, zohoConfig }),
        });

        const data = await res.json();
        if (data.success) {
          zohoSynced = true;
          message = `Contact captured & automatically pushed to Zoho CRM (ID #${data.zohoLeadId})!`;

          setLeads((prev) =>
            prev.map((l) =>
              l.id === newLead.id
                ? { ...l, syncedToZoho: true, zohoLeadId: data.zohoLeadId }
                : l
            )
          );

          setSyncLogs((prev) => [
            {
              id: `log-${Date.now()}`,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              leadName: newLead.fullName,
              status: 'Success',
              message: data.message,
              zohoLeadId: data.zohoLeadId,
            },
            ...prev,
          ]);
        }
      } catch (err) {
        console.error('Auto sync error', err);
      }
    }

    return { zohoSynced, message };
  };

  const handleDownloadVCardClick = () => {
    downloadVCard(profile);
    setAnalytics((prev) => ({
      ...prev,
      vcardDownloadsCount: prev.vcardDownloadsCount + 1,
    }));
  };

  const handleOpenQrClick = () => {
    setIsQrOpen(true);
    setAnalytics((prev) => ({
      ...prev,
      qrScansCount: prev.qrScansCount + 1,
    }));
  };

  const handleOpenWalletClick = () => {
    setIsWalletOpen(true);
    setAnalytics((prev) => ({
      ...prev,
      walletPassSavedCount: prev.walletPassSavedCount + 1,
    }));
  };

  const handleNfcTapSuccess = () => {
    setAnalytics((prev) => ({
      ...prev,
      nfcTapsCount: (prev.nfcTapsCount || 0) + 1,
      viewsCount: prev.viewsCount + 1,
    }));
  };

  const handleAddLead = (lead: Lead) => {
    setLeads((prev) => [lead, ...prev]);
  };

  const handleDeleteLead = (id: string) => {
    setLeads((prev) => prev.filter((l) => l.id !== id));
  };

  const handleUpdateLeadStatus = (id: string, status: LeadStatus) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status } : l))
    );
  };

  const unsyncedLeadsCount = leads.filter((l) => !l.syncedToZoho).length;

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 flex flex-col font-sans antialiased">
      {/* Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        zohoConnected={zohoConfig.isConnected}
        user={user}
        activeCard={profile}
        onOpenQr={handleOpenQrClick}
        onOpenWallet={handleOpenWalletClick}
        onDownloadVCard={handleDownloadVCardClick}
        onShareCard={() => {
          navigator.clipboard.writeText(window.location.href);
          alert('Business Card URL copied to clipboard!');
        }}
        onOpenAuthModal={() => setIsAuthOpen(true)}
        onOpenAccountModal={() => setIsAccountOpen(true)}
        onOpenNfcModal={() => setIsNfcOpen(true)}
        onLogout={handleLogout}
        onSelectCard={handleSelectCard}
      />

      {/* Main App Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* TAB 1: Card Builder (Editor + Live Preview) */}
        {activeTab === 'editor' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Text-Focused Profile & Style Editor */}
            <div className="lg:col-span-7 space-y-6">
              <TemplateSelector
                selectedTemplateId={profile.templateId}
                onSelectTemplate={handleSelectTemplate}
                accentColorHex={profile.accentColorHex}
                onAccentColorChange={handleAccentColorChange}
              />
              <CardEditor profile={profile} onChangeProfile={setProfile} />
            </div>

            {/* Right Column: Live Card Preview Sticky Panel */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500">
                  Blinq Interactive Business Card Preview
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Auto-updated
                </span>
              </div>

              <CardPreview
                profile={profile}
                template={activeTemplate}
                onOpenQr={handleOpenQrClick}
                onOpenWallet={handleOpenWalletClick}
                onDownloadVCard={handleDownloadVCardClick}
                onOpenConnectModal={() => setIsConnectOpen(true)}
                onOpenNfcModal={() => setIsNfcOpen(true)}
              />
            </div>
          </div>
        )}

        {/* TAB 2: CRM Lead Pipeline */}
        {activeTab === 'leads' && (
          <CrmLeadTable
            leads={leads}
            onSyncLeadToZoho={handleSyncLeadToZoho}
            onAddLead={handleAddLead}
            onDeleteLead={handleDeleteLead}
            onUpdateLeadStatus={handleUpdateLeadStatus}
          />
        )}

        {/* TAB 3: Zoho CRM Manager */}
        {activeTab === 'zoho' && (
          <ZohoCrmManager
            config={zohoConfig}
            onUpdateConfig={setZohoConfig}
            syncLogs={syncLogs}
            unsyncedLeadsCount={unsyncedLeadsCount}
            onSyncAllLeads={handleSyncAllLeads}
          />
        )}

        {/* TAB 4: Analytics */}
        {activeTab === 'analytics' && (
          <AnalyticsPanel analytics={analytics} leads={leads} />
        )}

        {/* TAB 5: Standalone Public View */}
        {activeTab === 'public-view' && (
          <div className="max-w-xl mx-auto py-8">
            <CardPreview
              profile={profile}
              template={activeTemplate}
              onOpenQr={handleOpenQrClick}
              onOpenWallet={handleOpenWalletClick}
              onDownloadVCard={handleDownloadVCardClick}
              onOpenConnectModal={() => setIsConnectOpen(true)}
              onOpenNfcModal={() => setIsNfcOpen(true)}
              isStandaloneView={true}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-6 text-xs text-zinc-500 dark:text-zinc-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© 2026 CardHive Blinq — Client Accounts, Digital Cards & Zoho CRM Integration.</p>
          <div className="flex items-center gap-4 font-mono text-[11px]">
            <span>NFC Beam Ready</span>
            <span>Apple & Google Wallet</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Zoho CRM Sync</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <QrCodeModal
        isOpen={isQrOpen}
        onClose={() => setIsQrOpen(false)}
        profile={profile}
      />

      <WalletModal
        isOpen={isWalletOpen}
        onClose={() => setIsWalletOpen(false)}
        profile={profile}
      />

      <PublicConnectModal
        isOpen={isConnectOpen}
        onClose={() => setIsConnectOpen(false)}
        cardOwnerName={profile.fullName}
        zohoConfig={zohoConfig}
        onSubmitLead={handleSubmitLead}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        onRegisterSuccess={handleRegisterSuccess}
      />

      {user && (
        <AccountSettingsModal
          isOpen={isAccountOpen}
          onClose={() => setIsAccountOpen(false)}
          user={user}
          onUpdateUser={handleUpdateUser}
          onSelectCard={handleSelectCard}
        />
      )}

      <NfcShareModal
        isOpen={isNfcOpen}
        onClose={() => setIsNfcOpen(false)}
        profile={profile}
        onNfcTapSuccess={handleNfcTapSuccess}
      />
    </div>
  );
}
