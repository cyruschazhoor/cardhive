import React, { useState } from 'react';
import { BusinessCardProfile } from '../types';
import { downloadApplePassFile, generateGoogleWalletLink, generateApplePassJson } from '../utils/wallet';
import { X, Wallet, Smartphone, Download, ExternalLink, QrCode, Check, Copy, Code } from 'lucide-react';

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: BusinessCardProfile;
}

export const WalletModal: React.FC<WalletModalProps> = ({ isOpen, onClose, profile }) => {
  const [activeWallet, setActiveWallet] = useState<'apple' | 'google'>('apple');
  const [showJson, setShowJson] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  if (!isOpen) return null;

  const googleWalletUrl = generateGoogleWalletLink(profile);
  const applePassJson = generateApplePassJson(profile);

  const handleCopyGoogleLink = () => {
    navigator.clipboard.writeText(googleWalletUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative space-y-5 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-1">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 mx-auto mb-1">
            <Wallet className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
            Digital Phone Wallet Pass
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Keep your business card readily accessible in Apple Wallet or Google Wallet for tap & QR sharing.
          </p>
        </div>

        {/* Wallet Type Switcher */}
        <div className="grid grid-cols-2 gap-2 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl text-xs font-medium">
          <button
            onClick={() => setActiveWallet('apple')}
            className={`flex items-center justify-center gap-2 py-2 rounded-lg transition-all ${
              activeWallet === 'apple'
                ? 'bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100 shadow-sm font-semibold'
                : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>Apple Wallet (.pkpass)</span>
          </button>

          <button
            onClick={() => setActiveWallet('google')}
            className={`flex items-center justify-center gap-2 py-2 rounded-lg transition-all ${
              activeWallet === 'google'
                ? 'bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100 shadow-sm font-semibold'
                : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            <Wallet className="w-4 h-4 text-emerald-600" />
            <span>Google Wallet</span>
          </button>
        </div>

        {/* Wallet Visual Card Mockup */}
        <div className="p-5 rounded-2xl bg-zinc-950 text-white space-y-4 border border-zinc-800 shadow-xl font-sans">
          {/* Top Bar */}
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800 text-xs text-zinc-400 font-mono">
            <span>{activeWallet === 'apple' ? 'APPLE WALLET PASS' : 'GOOGLE WALLET PASS'}</span>
            <span className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 font-bold">
              {profile.monogram || 'AV'}
            </span>
          </div>

          {/* Card Body */}
          <div className="space-y-1">
            <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-mono block">
              {profile.company || 'ORGANIZATION'}
            </span>
            <h3 className="text-xl font-bold text-white tracking-tight">{profile.fullName}</h3>
            <p className="text-xs text-zinc-300 font-medium">{profile.jobTitle}</p>
          </div>

          {/* Details Row */}
          <div className="grid grid-cols-2 gap-2 text-[11px] pt-2 border-t border-zinc-800/80 text-zinc-300 font-mono">
            <div>
              <span className="text-zinc-500 block text-[9px] uppercase">EMAIL</span>
              <span className="truncate block">{profile.email}</span>
            </div>
            <div>
              <span className="text-zinc-500 block text-[9px] uppercase">PHONE</span>
              <span className="truncate block">{profile.phone}</span>
            </div>
          </div>

          {/* Barcode Area */}
          <div className="pt-3 border-t border-zinc-800 flex flex-col items-center justify-center bg-zinc-900/90 rounded-xl p-3">
            <QrCode className="w-16 h-16 text-zinc-200" />
            <span className="text-[10px] text-zinc-400 font-mono mt-1">
              SCAN TO VIEW DIGITAL CARD
            </span>
          </div>
        </div>

        {/* Actions per Wallet */}
        {activeWallet === 'apple' ? (
          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-lg bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 space-y-1">
              <span className="font-semibold text-zinc-900 dark:text-zinc-100 block">
                How to install on iPhone:
              </span>
              <ol className="list-decimal pl-4 space-y-0.5 text-[11px]">
                <li>Download the Apple Wallet pass file below.</li>
                <li>Tap the downloaded file in Safari or Files app.</li>
                <li>Tap <strong>Add</strong> in the top-right corner to save to Apple Wallet.</li>
              </ol>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => downloadApplePassFile(profile)}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-semibold hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>Download Apple Pass (.json / .pkpass)</span>
              </button>

              <button
                onClick={() => setShowJson(!showJson)}
                title="View Pass JSON Schema"
                className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <Code className="w-4 h-4" />
              </button>
            </div>

            {showJson && (
              <div className="p-3 bg-zinc-950 text-emerald-400 rounded-xl text-[10px] font-mono overflow-x-auto max-h-40 border border-zinc-800">
                <pre>{JSON.stringify(applePassJson, null, 2)}</pre>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-lg bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 space-y-1">
              <span className="font-semibold text-zinc-900 dark:text-zinc-100 block">
                Save to Google Wallet:
              </span>
              <p className="text-[11px] leading-relaxed">
                Use the Google Wallet deep-link payload URL below or save directly via Google Pay services.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={googleWalletUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors shadow-sm"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Save to Google Wallet</span>
              </a>

              <button
                onClick={handleCopyGoogleLink}
                className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                title="Copy Google Wallet Link"
              >
                {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
