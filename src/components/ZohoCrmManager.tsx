import React, { useState } from 'react';
import { ZohoConfig, ZohoSyncLog, Lead } from '../types';
import { RefreshCw, CheckCircle2, AlertCircle, Key, Globe, Layers, ArrowUpRight, Check, Zap, Database } from 'lucide-react';

interface ZohoCrmManagerProps {
  config: ZohoConfig;
  onUpdateConfig: (updated: ZohoConfig) => void;
  syncLogs: ZohoSyncLog[];
  unsyncedLeadsCount: number;
  onSyncAllLeads: () => Promise<void>;
}

export const ZohoCrmManager: React.FC<ZohoCrmManagerProps> = ({
  config,
  onUpdateConfig,
  syncLogs,
  unsyncedLeadsCount,
  onSyncAllLeads,
}) => {
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);
  const [isSyncingAll, setIsSyncingAll] = useState(false);

  const handleTestConnection = async () => {
    setIsTesting(true);
    setTestResult(null);

    try {
      const res = await fetch('/api/zoho/test-connection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      });

      const data = await res.json();
      if (data.success) {
        setTestResult({
          success: true,
          message: data.message || 'Zoho CRM API Connection Verified!',
        });
        onUpdateConfig({ ...config, isConnected: true, lastSyncTime: new Date().toLocaleString() });
      } else {
        setTestResult({
          success: false,
          message: data.message || 'Connection test failed.',
        });
      }
    } catch (err) {
      setTestResult({
        success: false,
        message: 'Network error verifying Zoho CRM connection.',
      });
    } finally {
      setIsTesting(false);
    }
  };

  const handlePushAll = async () => {
    setIsSyncingAll(true);
    try {
      await onSyncAllLeads();
    } finally {
      setIsSyncingAll(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Quick Sync Action */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold font-mono ${
                config.isConnected
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                  : 'bg-amber-50 text-amber-700 dark:bg-amber-950/80 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  config.isConnected ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
              />
              {config.isConnected ? 'Zoho CRM Connected' : 'Sync Disconnected'}
            </span>
            <span className="text-xs text-zinc-400 font-mono">
              Module: Leads | Domain: {config.domain}
            </span>
          </div>

          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
            Zoho CRM Contact Management & Auto Lead Sync
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-xl">
            Automatically map networking leads gathered via QR scans, card link exchanges, and phone contact downloads directly into your Zoho CRM Leads pipeline.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {unsyncedLeadsCount > 0 && (
            <button
              onClick={handlePushAll}
              disabled={isSyncingAll}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white font-semibold text-xs hover:bg-blue-700 transition-colors shadow-sm disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncingAll ? 'animate-spin' : ''}`} />
              <span>Sync {unsyncedLeadsCount} Pending Leads</span>
            </button>
          )}

          <button
            onClick={handleTestConnection}
            disabled={isTesting}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-semibold text-xs hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shadow-sm disabled:opacity-50"
          >
            {isTesting ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Zap className="w-3.5 h-3.5" />
            )}
            <span>Test Connection</span>
          </button>
        </div>
      </div>

      {testResult && (
        <div
          className={`p-4 rounded-xl border text-xs flex items-center justify-between ${
            testResult.success
              ? 'bg-emerald-50 text-emerald-900 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-800'
              : 'bg-red-50 text-red-900 border-red-200 dark:bg-red-950/60 dark:text-red-200 dark:border-red-800'
          }`}
        >
          <div className="flex items-center gap-2">
            {testResult.success ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
            )}
            <span>{testResult.message}</span>
          </div>
          {config.lastSyncTime && (
            <span className="font-mono text-[11px] opacity-75">
              Verified: {config.lastSyncTime}
            </span>
          )}
        </div>
      )}

      {/* API Configuration Form */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <Key className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm tracking-tight">
              Zoho OAuth Credentials & Lead Mapping
            </h3>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <label className="text-zinc-600 dark:text-zinc-400 font-medium cursor-pointer">
              Auto Sync New Leads:
            </label>
            <button
              type="button"
              onClick={() => onUpdateConfig({ ...config, autoSyncLeads: !config.autoSyncLeads })}
              className={`w-10 h-5 flex items-center rounded-full p-1 transition-colors ${
                config.autoSyncLeads ? 'bg-blue-600 justify-end' : 'bg-zinc-300 dark:bg-zinc-700 justify-start'
              }`}
            >
              <span className="w-3.5 h-3.5 rounded-full bg-white shadow-sm" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-medium text-zinc-700 dark:text-zinc-300 mb-1">
              Zoho Data Center Domain
            </label>
            <div className="relative">
              <Globe className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5" />
              <select
                value={config.domain}
                onChange={(e) => onUpdateConfig({ ...config, domain: e.target.value as any })}
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="zoho.com">zoho.com (United States & Global)</option>
                <option value="zoho.eu">zoho.eu (Europe)</option>
                <option value="zoho.in">zoho.in (India)</option>
                <option value="zoho.com.au">zoho.com.au (Australia)</option>
                <option value="zoho.jp">zoho.jp (Japan)</option>
                <option value="zoho.ca">zoho.ca (Canada)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-medium text-zinc-700 dark:text-zinc-300 mb-1">
              Zoho Lead Source Tag
            </label>
            <div className="relative">
              <Layers className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={config.leadSource}
                onChange={(e) => onUpdateConfig({ ...config, leadSource: e.target.value })}
                placeholder="Digital Business Card QR"
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block font-medium text-zinc-700 dark:text-zinc-300 mb-1">
              Zoho OAuth Client ID
            </label>
            <input
              type="text"
              value={config.clientId}
              onChange={(e) => onUpdateConfig({ ...config, clientId: e.target.value })}
              placeholder="1000.XXXXXX..."
              className="w-full px-3 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 font-mono text-[11px] focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-medium text-zinc-700 dark:text-zinc-300 mb-1">
              Zoho OAuth Client Secret
            </label>
            <input
              type="password"
              value={config.clientSecret}
              onChange={(e) => onUpdateConfig({ ...config, clientSecret: e.target.value })}
              placeholder="••••••••••••••••"
              className="w-full px-3 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 font-mono text-[11px] focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block font-medium text-zinc-700 dark:text-zinc-300 mb-1">
              Zoho Refresh Token / Grant Authorization Token
            </label>
            <input
              type="text"
              value={config.refreshToken}
              onChange={(e) => onUpdateConfig({ ...config, refreshToken: e.target.value })}
              placeholder="1000.8a92b3c4d5e6f7a8b9c0d1e2f3a4b5c6..."
              className="w-full px-3 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 font-mono text-[11px] focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Sync Activity Logs */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm tracking-tight">
              Live Zoho Sync Logs & Audits
            </h3>
          </div>
          <span className="text-xs text-zinc-500 font-mono">
            {syncLogs.length} Total Sync Events
          </span>
        </div>

        {syncLogs.length === 0 ? (
          <p className="text-xs text-zinc-500 text-center py-6 italic">
            No sync activity recorded yet. Sync leads from the CRM tab to view live audits.
          </p>
        ) : (
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {syncLogs.map((log) => (
              <div
                key={log.id}
                className="flex items-center justify-between p-3 rounded-lg bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80 text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      log.status === 'Success' ? 'bg-emerald-500' : 'bg-red-500'
                    }`}
                  />
                  <div>
                    <span className="font-bold text-zinc-900 dark:text-zinc-100 block">
                      {log.leadName}
                    </span>
                    <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      {log.message}
                    </span>
                  </div>
                </div>

                <div className="text-right font-mono text-[11px] text-zinc-400">
                  {log.zohoLeadId && (
                    <span className="block text-blue-600 dark:text-blue-400">
                      ID: #{log.zohoLeadId}
                    </span>
                  )}
                  <span>{log.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
