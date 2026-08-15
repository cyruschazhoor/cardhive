import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { BusinessCardProfile } from '../types';
import { generateVCardString } from '../utils/vcard';
import { X, Download, Copy, Check, QrCode as QrIcon, Link, UserCheck, Phone, Printer } from 'lucide-react';

interface QrCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: BusinessCardProfile;
}

export const QrCodeModal: React.FC<QrCodeModalProps> = ({ isOpen, onClose, profile }) => {
  const [payloadType, setPayloadType] = useState<'url' | 'vcard' | 'phone'>('url');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const getPayloadString = () => {
    if (payloadType === 'vcard') {
      return generateVCardString(profile);
    }
    if (payloadType === 'phone') {
      return `tel:${profile.phone || ''}`;
    }
    // URL payload
    return window.location.href;
  };

  useEffect(() => {
    if (!isOpen) return;

    const payload = getPayloadString();
    
    QRCode.toDataURL(payload, {
      width: 320,
      margin: 2,
      color: {
        dark: '#18181b',
        light: '#ffffff',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        setQrDataUrl(url);
      })
      .catch((err) => {
        console.error('Failed to generate QR code', err);
      });
  }, [isOpen, payloadType, profile]);

  if (!isOpen) return null;

  const handleDownloadPng = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = `${profile.fullName.replace(/\s+/g, '_')}_QRCode.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl max-w-md w-full p-6 shadow-2xl relative space-y-5">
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
            <QrIcon className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
            Digital Business Card QR Code
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Scan with any phone camera for instant contact retrieval & networking.
          </p>
        </div>

        {/* Payload Mode Switcher */}
        <div className="grid grid-cols-3 gap-1 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl text-xs font-medium">
          <button
            onClick={() => setPayloadType('url')}
            className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg transition-all ${
              payloadType === 'url'
                ? 'bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100 shadow-sm font-semibold'
                : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            <Link className="w-3.5 h-3.5" />
            <span>Card Link</span>
          </button>

          <button
            onClick={() => setPayloadType('vcard')}
            className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg transition-all ${
              payloadType === 'vcard'
                ? 'bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100 shadow-sm font-semibold'
                : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>Offline vCard</span>
          </button>

          <button
            onClick={() => setPayloadType('phone')}
            className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg transition-all ${
              payloadType === 'phone'
                ? 'bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100 shadow-sm font-semibold'
                : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Direct Call</span>
          </button>
        </div>

        {/* QR Display Frame */}
        <div className="flex flex-col items-center justify-center p-6 bg-zinc-50 dark:bg-zinc-950 rounded-2xl border border-zinc-200/80 dark:border-zinc-800">
          {qrDataUrl ? (
            <div className="p-3 bg-white rounded-xl shadow-md border border-zinc-200">
              <img src={qrDataUrl} alt="Digital Business Card QR" className="w-48 h-48 rounded" />
            </div>
          ) : (
            <div className="w-48 h-48 flex items-center justify-center text-xs text-zinc-400">
              Generating QR Code...
            </div>
          )}

          <div className="mt-3 text-center space-y-0.5">
            <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 block">
              {profile.fullName}
            </span>
            <span className="text-[11px] text-zinc-500 font-mono block">
              {payloadType === 'url' && 'Opens Digital Card in Browser'}
              {payloadType === 'vcard' && 'Direct Offline Native Contact Import'}
              {payloadType === 'phone' && `Direct Call: ${profile.phone}`}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-3 gap-2 text-xs">
          <button
            onClick={handleDownloadPng}
            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-semibold hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download</span>
          </button>

          <button
            onClick={handleCopyLink}
            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 font-medium transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy Link'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 font-medium transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Badge</span>
          </button>
        </div>
      </div>
    </div>
  );
};
