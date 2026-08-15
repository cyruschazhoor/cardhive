import React, { useState } from 'react';
import { X, Radio, Smartphone, CheckCircle2, Zap, Share2, Copy, Check, Download } from 'lucide-react';
import { BusinessCardProfile } from '../types';

interface NfcShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: BusinessCardProfile;
  onNfcTapSuccess?: () => void;
}

export const NfcShareModal: React.FC<NfcShareModalProps> = ({
  isOpen,
  onClose,
  profile,
  onNfcTapSuccess,
}) => {
  const [isSimulatingTap, setIsSimulatingTap] = useState(false);
  const [tapSuccess, setTapSuccess] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  if (!isOpen) return null;

  const cardShareUrl = `${window.location.origin}/#card=${profile.id || 'card-001'}`;

  const handleSimulateNfcTap = () => {
    setIsSimulatingTap(true);
    setTapSuccess(false);

    setTimeout(() => {
      setIsSimulatingTap(false);
      setTapSuccess(true);
      if (onNfcTapSuccess) onNfcTapSuccess();
    }, 2000);
  };

  const handleCopyShareLink = () => {
    navigator.clipboard.writeText(cardShareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-white dark:bg-zinc-900 border border-[#E5E5E5] dark:border-zinc-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl relative text-center">
        {/* Header */}
        <div className="p-6 bg-[#F8F9FA] dark:bg-zinc-800/80 border-b border-[#E5E5E5] dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-emerald-600 dark:text-emerald-400 animate-pulse" />
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#1A1A1A] dark:text-white">
              NFC Instant Tap Share
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white dark:bg-zinc-900 border border-[#E5E5E5] dark:border-zinc-700 flex items-center justify-center text-[#A0A0A0] hover:text-[#1A1A1A] dark:hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div className="relative flex flex-col items-center justify-center py-4">
            {/* Animated Radar Pulse circles */}
            <div className="relative w-36 h-36 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 animate-ping" />
              <div className="absolute inset-2 rounded-full bg-emerald-500/15 dark:bg-emerald-500/30 animate-pulse" />
              <div className="w-24 h-24 rounded-full bg-black dark:bg-white text-white dark:text-black flex flex-col items-center justify-center shadow-xl z-10">
                <Smartphone className="w-8 h-8 stroke-[2.5]" />
                <span className="text-[9px] font-black uppercase tracking-widest mt-1">NFC BEAM</span>
              </div>
            </div>

            <h4 className="font-extrabold text-[#1A1A1A] dark:text-white text-sm uppercase tracking-wider mt-4">
              Hold Phone Near NFC Reader or Card
            </h4>
            <p className="text-xs text-[#707070] dark:text-zinc-400 max-w-xs mt-1 leading-relaxed">
              Touch your phone or NFC smart card to any iPhone or Android device to instantly transfer <span className="font-bold text-[#1A1A1A] dark:text-white">{profile.fullName}</span>'s business card.
            </p>
          </div>

          {/* Action Simulation Box */}
          <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-zinc-800 border border-[#E5E5E5] dark:border-zinc-700 space-y-3">
            {tapSuccess ? (
              <div className="space-y-2 animate-fadeIn">
                <div className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-extrabold text-xs uppercase tracking-wider">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Contact Transferred via NFC Beam!</span>
                </div>
                <p className="text-[11px] text-[#707070] dark:text-zinc-400">
                  {profile.fullName}'s vCard and contact details have been received and logged.
                </p>
              </div>
            ) : isSimulatingTap ? (
              <div className="flex flex-col items-center gap-2">
                <div className="w-5 h-5 border-2 border-black dark:border-white border-t-transparent rounded-full animate-spin" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] dark:text-white">
                  Beaming Contact via NFC...
                </span>
              </div>
            ) : (
              <button
                onClick={handleSimulateNfcTap}
                className="w-full py-3 rounded-xl bg-black text-white dark:bg-white dark:text-black font-extrabold text-xs uppercase tracking-[0.15em] hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-sm"
              >
                <Zap className="w-4 h-4" />
                <span>Simulate NFC Tap Exchange</span>
              </button>
            )}
          </div>

          {/* Quick Share Link */}
          <div className="pt-3 border-t border-[#E5E5E5] dark:border-zinc-800 space-y-2">
            <span className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0]">
              Direct Card Share Link
            </span>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={cardShareUrl}
                className="flex-1 px-3 py-2 text-xs font-mono rounded-xl bg-[#F8F9FA] dark:bg-zinc-800 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white"
              />
              <button
                onClick={handleCopyShareLink}
                className="px-3.5 py-2 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-extrabold uppercase tracking-wider flex items-center gap-1"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
