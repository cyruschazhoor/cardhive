import React, { useState } from 'react';
import { BusinessCardProfile, CardTemplate } from '../types';
import { TEMPLATES } from '../data/defaultCard';
import { Mail, Phone, Globe, MapPin, Linkedin, Twitter, Github, Download, QrCode, Wallet, Share2, ExternalLink, UserPlus, Check, Calendar, Award, ShieldCheck, Hash, Radio, Smartphone, Layers } from 'lucide-react';

interface CardPreviewProps {
  profile: BusinessCardProfile;
  template?: CardTemplate;
  onOpenQr: () => void;
  onOpenWallet: () => void;
  onDownloadVCard: () => void;
  onOpenConnectModal: () => void;
  onOpenNfcModal?: () => void;
  isStandaloneView?: boolean;
}

export const CardPreview: React.FC<CardPreviewProps> = ({
  profile,
  template,
  onOpenQr,
  onOpenWallet,
  onDownloadVCard,
  onOpenConnectModal,
  onOpenNfcModal,
  isStandaloneView = false,
}) => {
  const activeTemplate =
    template || TEMPLATES.find((t) => t.id === profile.templateId) || TEMPLATES[0];

  const [copied, setCopied] = useState(false);
  const [usePhoneFrame, setUsePhoneFrame] = useState(false);

  const handleShare = async () => {
    const cardUrl = window.location.href;
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(cardUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const getFontFamilyClass = (pairing: string) => {
    switch (pairing) {
      case 'serif-editorial':
        return 'font-serif';
      case 'mono-tech':
        return 'font-mono';
      case 'slab-modern':
        return 'font-serif';
      case 'sans-display':
        return 'font-sans tracking-tight';
      default:
        return 'font-sans';
    }
  };

  const fontClass = getFontFamilyClass(activeTemplate.fontPairing);

  // Helper for custom field icon
  const renderCustomIcon = (iconName?: string) => {
    switch (iconName) {
      case 'Calendar':
        return <Calendar className="w-3.5 h-3.5" />;
      case 'Award':
        return <Award className="w-3.5 h-3.5" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-3.5 h-3.5" />;
      default:
        return <Hash className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="space-y-4">
      {/* Blinq Phone View Frame Toggle Bar */}
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
          {profile.cardLabel && (
            <span className="px-2.5 py-1 rounded-full text-[9px] font-mono font-bold uppercase tracking-widest bg-black text-white dark:bg-white dark:text-black">
              {profile.cardLabel}
            </span>
          )}
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0]">
            Blinq Digital Business Card
          </span>
        </div>

        <button
          onClick={() => setUsePhoneFrame(!usePhoneFrame)}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F8F9FA] dark:bg-zinc-800 border border-[#E5E5E5] dark:border-zinc-700 text-[9px] font-extrabold uppercase tracking-widest text-[#1A1A1A] dark:text-white hover:border-black dark:hover:border-white transition-colors"
        >
          <Smartphone className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>{usePhoneFrame ? 'Flat View' : 'Phone Mockup'}</span>
        </button>
      </div>

      {/* Container holding card rendering */}
      <div className={usePhoneFrame ? 'max-w-md mx-auto p-4 rounded-[40px] bg-black dark:bg-zinc-950 border-[6px] border-zinc-800 shadow-2xl relative' : ''}>
        {usePhoneFrame && (
          <div className="w-24 h-4 bg-zinc-800 rounded-full mx-auto mb-4 relative flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-zinc-900 border border-zinc-700 absolute right-3" />
          </div>
        )}

        <div
          className={`w-full transition-all duration-300 rounded-2xl p-6 sm:p-8 border border-[#E5E5E5] dark:border-zinc-800 ${activeTemplate.cardBgClass} ${fontClass} ${
            activeTemplate.borderStyle === 'accent-left'
              ? activeTemplate.accentBorderClass
              : ''
          }`}
        >
          {/* Top Header Row: Eyebrow category & Monogram badge */}
          <div className="flex items-center justify-between pb-6 border-b border-[#E5E5E5] dark:border-zinc-800">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A0A0A0]">
                TEMPLATE: {activeTemplate.name}
              </div>
              <div className="text-[12px] font-black uppercase tracking-wider text-[#1A1A1A] dark:text-zinc-200 mt-0.5">
                {profile.company || 'NEXUS ARCHITECTURE'}
              </div>
            </div>

            <div className="flex items-center gap-3">
              {profile.pronouns && (
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] px-2.5 py-1 rounded-full border border-[#E5E5E5] dark:border-zinc-800">
                  {profile.pronouns}
                </span>
              )}
              <span
                className="inline-flex items-center justify-center w-10 h-10 rounded-full text-xs font-black tracking-widest uppercase text-white dark:text-zinc-900 shadow-sm"
                style={{ backgroundColor: profile.accentColorHex || activeTemplate.accentColorHex }}
              >
                {profile.monogram || 'AR'}
              </span>
            </div>
          </div>

          {/* Main Identity Info: Ultra-Bold Display Typography */}
          <div className="py-8 space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl leading-[0.88] font-black tracking-tighter uppercase text-[#1A1A1A] dark:text-white font-sans break-words">
              {profile.fullName || 'ALEXANDER ROUSSOV'}
            </h1>
            <p className="text-lg sm:text-xl font-light tracking-tight text-[#404040] dark:text-zinc-300 pt-1">
              {profile.jobTitle || 'Principal Architect'}
            </p>
            {profile.department && (
              <p className="text-xs font-bold uppercase tracking-widest text-[#A0A0A0] pt-1">
                {profile.department}
              </p>
            )}

            {profile.bio && (
              <p className="text-xs sm:text-sm text-[#707070] dark:text-zinc-400 pt-4 leading-relaxed max-w-2xl border-t border-dashed border-[#E5E5E5] dark:border-zinc-800 mt-4 italic">
                "{profile.bio}"
              </p>
            )}
          </div>

          {/* Direct Contact Grid with Bold Divider */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t-2 border-black dark:border-white pt-6 text-sm">
            <div className="space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] block">
                Direct Contact
              </span>
              {profile.phone && (
                <div
                  className="flex items-center gap-2 text-sm sm:text-base font-medium tracking-tight text-[#1A1A1A] dark:text-white"
                >
                  <Phone className="w-4 h-4 text-[#A0A0A0] shrink-0" />
                  <span className="truncate">{profile.phone}</span>
                </div>
              )}
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-2 text-sm sm:text-base font-medium tracking-tight text-[#1A1A1A] dark:text-white underline block"
                >
                  <Mail className="w-4 h-4 text-[#A0A0A0] shrink-0" />
                  <span className="truncate">{profile.email}</span>
                </a>
              )}
            </div>

            <div className="space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] block">
                Digital Presence
              </span>
              {profile.website && (
                <a
                  href={profile.website.startsWith('http') ? profile.website : `https://${profile.website}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm sm:text-base font-medium tracking-tight text-[#1A1A1A] dark:text-white underline block"
                >
                  <Globe className="w-4 h-4 text-[#A0A0A0] shrink-0" />
                  <span className="truncate">{profile.website.replace(/^https?:\/\//, '')}</span>
                </a>
              )}
              {profile.address && (
                <div className="flex items-start gap-2 text-xs font-medium tracking-tight text-[#1A1A1A] dark:text-white">
                  <MapPin className="w-4 h-4 text-[#A0A0A0] shrink-0 mt-0.5" />
                  <span>{profile.address}</span>
                </div>
              )}
            </div>
          </div>

          {/* Social Networks Row */}
          {(profile.linkedin || profile.twitter || profile.github) && (
            <div className="mt-6 pt-4 border-t border-[#E5E5E5] dark:border-zinc-800 flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
              {profile.linkedin && (
                <a
                  href={profile.linkedin.startsWith('http') ? profile.linkedin : `https://${profile.linkedin}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-black dark:border-white text-[#1A1A1A] dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              )}

              {profile.twitter && (
                <a
                  href={profile.twitter.startsWith('http') ? profile.twitter : `https://${profile.twitter}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-black dark:border-white text-[#1A1A1A] dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                >
                  <Twitter className="w-3.5 h-3.5" />
                  <span>X / Twitter</span>
                </a>
              )}

              {profile.github && (
                <a
                  href={profile.github.startsWith('http') ? profile.github : `https://${profile.github}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-black dark:border-white text-[#1A1A1A] dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          )}

          {/* Custom Fields Highlights */}
          {profile.customFields && profile.customFields.length > 0 && (
            <div className="mt-4 pt-4 border-t border-[#E5E5E5] dark:border-zinc-800 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {profile.customFields.map((field) => (
                <div
                  key={field.id}
                  className="p-3 rounded-xl bg-[#F8F9FA] dark:bg-zinc-900 border border-[#E5E5E5] dark:border-zinc-800 flex items-center justify-between"
                >
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] flex items-center gap-1.5">
                    {renderCustomIcon(field.iconName)}
                    {field.label}
                  </span>
                  <span className="font-bold text-[#1A1A1A] dark:text-white font-mono">
                    {field.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Interactive Action Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {onOpenNfcModal && (
          <button
            onClick={onOpenNfcModal}
            className="py-3 px-3 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-wider rounded-xl hover:bg-emerald-700 transition-colors flex items-center justify-center gap-1.5 shadow-sm col-span-2 sm:col-span-1"
          >
            <Radio className="w-4 h-4 animate-pulse" />
            <span>NFC Tap</span>
          </button>
        )}

        <button
          onClick={onDownloadVCard}
          className="py-3 px-3 bg-black text-white dark:bg-white dark:text-black text-[10px] font-black uppercase tracking-wider rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5"
        >
          <Download className="w-4 h-4" />
          <span>vCard</span>
        </button>

        <button
          onClick={onOpenConnectModal}
          className="py-3 px-3 bg-[#1A1A1A] text-white dark:bg-zinc-100 dark:text-black text-[10px] font-black uppercase tracking-wider rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5 border border-black dark:border-white"
        >
          <UserPlus className="w-4 h-4" />
          <span>Exchange Contact</span>
        </button>

        <button
          onClick={onOpenQr}
          className="py-3 px-3 bg-white dark:bg-zinc-900 text-[#1A1A1A] dark:text-white border border-[#E5E5E5] dark:border-zinc-800 text-[10px] font-black uppercase tracking-wider rounded-xl hover:border-black dark:hover:border-white transition-colors flex items-center justify-center gap-1.5"
        >
          <QrCode className="w-4 h-4 text-[#707070]" />
          <span>QR</span>
        </button>

        <button
          onClick={onOpenWallet}
          className="py-3 px-3 bg-white dark:bg-zinc-900 text-[#1A1A1A] dark:text-white border border-[#E5E5E5] dark:border-zinc-800 text-[10px] font-black uppercase tracking-wider rounded-xl hover:border-black dark:hover:border-white transition-colors flex items-center justify-center gap-1.5"
        >
          <Wallet className="w-4 h-4 text-[#707070]" />
          <span>Wallet</span>
        </button>
      </div>
    </div>
  );
};
