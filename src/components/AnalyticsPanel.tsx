import React from 'react';
import { CardAnalytics, Lead } from '../types';
import { Eye, QrCode, Download, Wallet, Users, TrendingUp, RefreshCw, BarChart2 } from 'lucide-react';

interface AnalyticsPanelProps {
  analytics: CardAnalytics;
  leads: Lead[];
}

export const AnalyticsPanel: React.FC<AnalyticsPanelProps> = ({ analytics, leads }) => {
  const syncedLeadsCount = leads.filter((l) => l.syncedToZoho).length;
  const conversionRate = analytics.viewsCount > 0
    ? ((leads.length / analytics.viewsCount) * 100).toFixed(1)
    : '0';

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-zinc-500">
            <span className="text-xs font-medium">Card Views</span>
            <Eye className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-extrabold text-zinc-900 dark:text-zinc-100 font-mono">
            {analytics.viewsCount}
          </div>
          <span className="text-[10px] text-zinc-400 font-mono block">Total Impressions</span>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-zinc-500">
            <span className="text-xs font-medium">QR Code Scans</span>
            <QrCode className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-extrabold text-zinc-900 dark:text-zinc-100 font-mono">
            {analytics.qrScansCount}
          </div>
          <span className="text-[10px] text-zinc-400 font-mono block">Camera & Barcode Scans</span>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-zinc-500">
            <span className="text-xs font-medium">vCard Downloads</span>
            <Download className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-extrabold text-zinc-900 dark:text-zinc-100 font-mono">
            {analytics.vcardDownloadsCount}
          </div>
          <span className="text-[10px] text-zinc-400 font-mono block">Contacts Saved to Phone</span>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-zinc-500">
            <span className="text-xs font-medium">Wallet Passes Saved</span>
            <Wallet className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-extrabold text-zinc-900 dark:text-zinc-100 font-mono">
            {analytics.walletPassSavedCount}
          </div>
          <span className="text-[10px] text-zinc-400 font-mono block">Apple & Google Wallet</span>
        </div>

        <div className="col-span-2 lg:col-span-1 bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-zinc-500">
            <span className="text-xs font-medium">Zoho Synced Leads</span>
            <RefreshCw className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-extrabold text-zinc-900 dark:text-zinc-100 font-mono">
            {syncedLeadsCount}
          </div>
          <span className="text-[10px] text-zinc-400 font-mono block">Pushed to Zoho CRM</span>
        </div>
      </div>

      {/* Networking Funnel Metrics */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm tracking-tight">
              Networking Conversion Funnel
            </h3>
          </div>
          <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
            {conversionRate}% Lead Conversion Rate
          </span>
        </div>

        <div className="space-y-3 text-xs">
          <div>
            <div className="flex justify-between text-zinc-700 dark:text-zinc-300 font-medium mb-1">
              <span>Card Impressions ({analytics.viewsCount})</span>
              <span>100%</span>
            </div>
            <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-2.5 rounded-full overflow-hidden">
              <div className="bg-blue-600 h-full rounded-full" style={{ width: '100%' }} />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-zinc-700 dark:text-zinc-300 font-medium mb-1">
              <span>QR Scans ({analytics.qrScansCount})</span>
              <span>
                {analytics.viewsCount > 0
                  ? ((analytics.qrScansCount / analytics.viewsCount) * 100).toFixed(0)
                  : '0'}
                %
              </span>
            </div>
            <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-purple-600 h-full rounded-full"
                style={{
                  width: `${
                    analytics.viewsCount > 0
                      ? (analytics.qrScansCount / analytics.viewsCount) * 100
                      : 0
                  }%`,
                }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-zinc-700 dark:text-zinc-300 font-medium mb-1">
              <span>Contact Save (.vcf) ({analytics.vcardDownloadsCount})</span>
              <span>
                {analytics.viewsCount > 0
                  ? ((analytics.vcardDownloadsCount / analytics.viewsCount) * 100).toFixed(0)
                  : '0'}
                %
              </span>
            </div>
            <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-emerald-600 h-full rounded-full"
                style={{
                  width: `${
                    analytics.viewsCount > 0
                      ? (analytics.vcardDownloadsCount / analytics.viewsCount) * 100
                      : 0
                  }%`,
                }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-zinc-700 dark:text-zinc-300 font-medium mb-1">
              <span>Zoho CRM Lead Capture ({leads.length})</span>
              <span>{conversionRate}%</span>
            </div>
            <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-blue-700 h-full rounded-full"
                style={{ width: `${Math.min(Number(conversionRate), 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
