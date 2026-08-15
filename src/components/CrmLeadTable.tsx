import React, { useState } from 'react';
import { Lead, LeadStatus } from '../types';
import { Search, Plus, RefreshCw, CheckCircle2, Download, Filter, Tag, Trash2, Mail, Phone, Building, ArrowUpDown, ChevronRight, User } from 'lucide-react';

interface CrmLeadTableProps {
  leads: Lead[];
  onSyncLeadToZoho: (lead: Lead) => Promise<void>;
  onAddLead: (lead: Lead) => void;
  onDeleteLead: (id: string) => void;
  onUpdateLeadStatus: (id: string, status: LeadStatus) => void;
}

export const CrmLeadTable: React.FC<CrmLeadTableProps> = ({
  leads,
  onSyncLeadToZoho,
  onAddLead,
  onDeleteLead,
  onUpdateLeadStatus,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [syncingId, setSyncingId] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // New Lead Form State
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newNotes, setNewNotes] = useState('');

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.notes.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = selectedStatus === 'All' || lead.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  const handleSyncSingle = async (lead: Lead) => {
    setSyncingId(lead.id);
    try {
      await onSyncLeadToZoho(lead);
    } finally {
      setSyncingId(null);
    }
  };

  const handleCreateLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newEmail.trim()) return;

    const created: Lead = {
      id: `lead-${Date.now()}`,
      fullName: newName,
      email: newEmail,
      phone: newPhone,
      company: newCompany || 'Individual',
      jobTitle: newTitle || 'Professional',
      notes: newNotes,
      tags: ['Manual Add'],
      status: 'New Lead',
      capturedAt: new Date().toLocaleString([], { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }),
      source: 'Manual Import',
      syncedToZoho: false,
    };

    onAddLead(created);
    setShowAddModal(false);

    // Reset Form
    setNewName('');
    setNewEmail('');
    setNewPhone('');
    setNewCompany('');
    setNewTitle('');
    setNewNotes('');
  };

  const exportToCsv = () => {
    const headers = ['Full Name', 'Job Title', 'Company', 'Email', 'Phone', 'Status', 'Zoho Synced', 'Source', 'Notes', 'Captured At'];
    const rows = leads.map((l) => [
      `"${l.fullName}"`,
      `"${l.jobTitle}"`,
      `"${l.company}"`,
      `"${l.email}"`,
      `"${l.phone}"`,
      `"${l.status}"`,
      `"${l.syncedToZoho ? 'Yes' : 'No'}"`,
      `"${l.source}"`,
      `"${l.notes.replace(/"/g, '""')}"`,
      `"${l.capturedAt}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `CardSync_CRM_Leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-[#E5E5E5] dark:border-zinc-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-[#1A1A1A] dark:text-white">
              Contact Pipeline & Lead Sync
            </h2>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest bg-[#F8F9FA] dark:bg-zinc-800 text-[#1A1A1A] dark:text-zinc-200 border border-[#E5E5E5] dark:border-zinc-700">
              {leads.length} Contacts
            </span>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mt-0.5">
            Manage leads captured from card scans, wallet passes & direct links
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-black text-white dark:bg-white dark:text-black font-extrabold text-[10px] uppercase tracking-widest hover:opacity-90 transition-opacity shadow-sm"
          >
            <Plus className="w-3.5 h-3.5 stroke-[3]" />
            <span>Add Contact</span>
          </button>

          <button
            onClick={exportToCsv}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F8F9FA] text-[#1A1A1A] dark:bg-zinc-800 dark:text-zinc-200 font-extrabold text-[10px] uppercase tracking-widest hover:bg-[#E5E5E5] dark:hover:bg-zinc-700 transition-colors border border-[#E5E5E5] dark:border-zinc-700"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-[#E5E5E5] dark:border-zinc-800 shadow-sm">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#A0A0A0] absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search contacts by name, company, email..."
            className="w-full pl-10 pr-3.5 py-2 text-xs font-medium rounded-xl bg-[#F8F9FA] dark:bg-zinc-800 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors"
          />
        </div>

        <div className="flex items-center gap-1 overflow-x-auto text-[10px] font-bold uppercase tracking-widest">
          {['All', 'New Lead', 'Contacted', 'Qualified', 'In Zoho CRM'].map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStatus(st)}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap ${
                selectedStatus === st
                  ? 'bg-black text-white dark:bg-white dark:text-black font-extrabold'
                  : 'text-[#A0A0A0] hover:text-[#1A1A1A] dark:hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Lead Table */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-[#E5E5E5] dark:border-zinc-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8F9FA] dark:bg-zinc-800/80 text-[#A0A0A0] uppercase tracking-[0.2em] font-bold text-[9px] border-b border-[#E5E5E5] dark:border-zinc-800">
              <tr>
                <th className="px-5 py-3.5">Lead Contact</th>
                <th className="px-5 py-3.5">Company & Role</th>
                <th className="px-5 py-3.5">Contact Detail</th>
                <th className="px-5 py-3.5">Pipeline Stage</th>
                <th className="px-5 py-3.5">Zoho CRM Sync</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5E5] dark:divide-zinc-800/60 text-[#1A1A1A] dark:text-zinc-200">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-[#A0A0A0] italic uppercase tracking-wider text-[11px]">
                    No contacts match your filter criteria.
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-[#F8F9FA] dark:hover:bg-zinc-800/50 transition-colors">
                    {/* Contact Name */}
                    <td className="px-5 py-3.5 font-semibold">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-black text-xs shrink-0 tracking-wider">
                          {lead.fullName.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <span className="block text-[#1A1A1A] dark:text-white font-bold text-xs uppercase tracking-wide">
                            {lead.fullName}
                          </span>
                          <span className="text-[10px] text-[#A0A0A0] font-mono font-medium">
                            {lead.source} • {lead.capturedAt}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Company & Role */}
                    <td className="px-5 py-3.5">
                      <span className="font-bold block text-[#1A1A1A] dark:text-white text-xs">
                        {lead.company || 'N/A'}
                      </span>
                      <span className="text-[#707070] dark:text-zinc-400 text-[11px] block font-medium">
                        {lead.jobTitle || 'N/A'}
                      </span>
                    </td>

                    {/* Email & Phone */}
                    <td className="px-5 py-3.5 space-y-0.5 text-[11px]">
                      <div className="flex items-center gap-1.5 text-[#1A1A1A] dark:text-zinc-300 font-medium">
                        <Mail className="w-3 h-3 text-[#A0A0A0]" />
                        <span className="truncate max-w-[160px]">{lead.email}</span>
                      </div>
                      {lead.phone && (
                        <div className="flex items-center gap-1.5 text-[#707070] font-medium">
                          <Phone className="w-3 h-3 text-[#A0A0A0]" />
                          <span>{lead.phone}</span>
                        </div>
                      )}
                    </td>

                    {/* Pipeline Stage */}
                    <td className="px-5 py-3.5">
                      <select
                        value={lead.status}
                        onChange={(e) => onUpdateLeadStatus(lead.id, e.target.value as LeadStatus)}
                        className="px-2.5 py-1 rounded-lg bg-[#F8F9FA] dark:bg-zinc-800 border border-[#E5E5E5] dark:border-zinc-700 font-bold text-[10px] uppercase tracking-wider text-[#1A1A1A] dark:text-white focus:outline-none"
                      >
                        <option value="New Lead">New Lead</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Qualified">Qualified</option>
                        <option value="In Zoho CRM">In Zoho CRM</option>
                      </select>
                    </td>

                    {/* Zoho Sync Status */}
                    <td className="px-5 py-3.5">
                      {lead.syncedToZoho ? (
                        <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300 font-mono text-[10px] font-bold uppercase tracking-wider border border-emerald-200 dark:border-emerald-800">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Synced #{lead.zohoLeadId?.substring(0, 8)}</span>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleSyncSingle(lead)}
                          disabled={syncingId === lead.id}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1A1A1A] text-white hover:bg-black transition-colors font-mono text-[10px] font-bold uppercase tracking-wider"
                        >
                          <RefreshCw
                            className={`w-3 h-3 ${syncingId === lead.id ? 'animate-spin' : ''}`}
                          />
                          <span>Push to Zoho</span>
                        </button>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-3.5 text-right">
                      <button
                        onClick={() => onDeleteLead(lead.id)}
                        title="Delete lead"
                        className="p-1.5 text-[#A0A0A0] hover:text-red-600 dark:hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Lead Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
              Add New Networking Contact
            </h3>

            <form onSubmit={handleCreateLeadSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Elena Rostova"
                  className="w-full px-3 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div>
                <label className="block font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="elena@ apexbio.org"
                  className="w-full px-3 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                    Phone (Optional)
                  </label>
                  <input
                    type="tel"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="+1 555-0192"
                    className="w-full px-3 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
                  />
                </div>
                <div>
                  <label className="block font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                    Company
                  </label>
                  <input
                    type="text"
                    value={newCompany}
                    onChange={(e) => setNewCompany(e.target.value)}
                    placeholder="Apex Bio"
                    className="w-full px-3 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Job Title
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Head of Research"
                  className="w-full px-3 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div>
                <label className="block font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Notes / Follow up
                </label>
                <textarea
                  rows={2}
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="Met at tech conference..."
                  className="w-full px-3 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3 py-1.5 rounded-lg text-zinc-600 dark:text-zinc-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-semibold"
                >
                  Save Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
