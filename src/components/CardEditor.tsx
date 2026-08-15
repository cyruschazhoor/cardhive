import React from 'react';
import { BusinessCardProfile, CustomField } from '../types';
import { Plus, Trash2, User, Building, Mail, Phone, Globe, MapPin, Linkedin, Twitter, Github, FileText, Sparkles, Hash } from 'lucide-react';

interface CardEditorProps {
  profile: BusinessCardProfile;
  onChangeProfile: (updated: BusinessCardProfile) => void;
}

export const CardEditor: React.FC<CardEditorProps> = ({ profile, onChangeProfile }) => {
  const handleChange = (field: keyof BusinessCardProfile, value: any) => {
    const updated = { ...profile, [field]: value };

    // Auto-update monogram if fullName changed and monogram wasn't manually overridden
    if (field === 'fullName') {
      const parts = (value as string).trim().split(' ');
      if (parts.length >= 2) {
        updated.monogram = (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
      } else if (parts[0]) {
        updated.monogram = parts[0].substring(0, 2).toUpperCase();
      }
    }

    onChangeProfile(updated);
  };

  const handleAddCustomField = () => {
    const newField: CustomField = {
      id: `field-${Date.now()}`,
      label: 'New Field',
      value: '',
      iconName: 'Hash',
    };
    onChangeProfile({
      ...profile,
      customFields: [...profile.customFields, newField],
    });
  };

  const handleUpdateCustomField = (id: string, label: string, value: string) => {
    const updatedFields = profile.customFields.map((f) =>
      f.id === id ? { ...f, label, value } : f
    );
    onChangeProfile({ ...profile, customFields: updatedFields });
  };

  const handleRemoveCustomField = (id: string) => {
    const updatedFields = profile.customFields.filter((f) => f.id !== id);
    onChangeProfile({ ...profile, customFields: updatedFields });
  };

  return (
    <div className="space-y-6">
      {/* Primary Identity Section */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-[#E5E5E5] dark:border-zinc-800 shadow-sm space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-[#E5E5E5] dark:border-zinc-800">
          <div>
            <h3 className="font-black text-[#1A1A1A] dark:text-white text-xs uppercase tracking-[0.2em]">
              Personal Identity
            </h3>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mt-0.5">
              Core profile information & display name
            </p>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0]">
            <span>Monogram:</span>
            <input
              type="text"
              maxLength={3}
              value={profile.monogram}
              onChange={(e) => handleChange('monogram', e.target.value.toUpperCase())}
              className="w-12 px-2 py-1 rounded-lg bg-[#F8F9FA] dark:bg-zinc-800 border border-[#E5E5E5] dark:border-zinc-700 font-black text-center text-[#1A1A1A] dark:text-white uppercase"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1.5">
              Full Name *
            </label>
            <input
              type="text"
              value={profile.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              placeholder="e.g. Alexander Roussov"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] dark:bg-zinc-800/80 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white font-medium focus:outline-none focus:border-black dark:focus:border-white transition-colors"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1.5">
              Job Title / Role *
            </label>
            <input
              type="text"
              value={profile.jobTitle}
              onChange={(e) => handleChange('jobTitle', e.target.value)}
              placeholder="e.g. Principal Design Architect"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] dark:bg-zinc-800/80 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white font-medium focus:outline-none focus:border-black dark:focus:border-white transition-colors"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1.5">
              Company / Organization
            </label>
            <div className="relative">
              <Building className="w-4 h-4 text-[#A0A0A0] absolute left-3.5 top-3" />
              <input
                type="text"
                value={profile.company}
                onChange={(e) => handleChange('company', e.target.value)}
                placeholder="e.g. Nexus Systems"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#F8F9FA] dark:bg-zinc-800/80 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white font-medium focus:outline-none focus:border-black dark:focus:border-white transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1.5">
              Department / Studio
            </label>
            <input
              type="text"
              value={profile.department}
              onChange={(e) => handleChange('department', e.target.value)}
              placeholder="e.g. Enterprise Architecture"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] dark:bg-zinc-800/80 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white font-medium focus:outline-none focus:border-black dark:focus:border-white transition-colors"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1.5">
              Pronouns (Optional)
            </label>
            <input
              type="text"
              value={profile.pronouns || ''}
              onChange={(e) => handleChange('pronouns', e.target.value)}
              placeholder="e.g. she/her, he/him, they/them"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] dark:bg-zinc-800/80 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white font-medium focus:outline-none focus:border-black dark:focus:border-white transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Contact Channels Section */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-[#E5E5E5] dark:border-zinc-800 shadow-sm space-y-5">
        <div className="pb-4 border-b border-[#E5E5E5] dark:border-zinc-800">
          <h3 className="font-black text-[#1A1A1A] dark:text-white text-xs uppercase tracking-[0.2em]">
            Contact Channels
          </h3>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mt-0.5">
            Direct communication numbers & email endpoints
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1.5">
              Primary Email *
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#A0A0A0] absolute left-3.5 top-3" />
              <input
                type="email"
                value={profile.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="alex.roussov@nexus.io"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#F8F9FA] dark:bg-zinc-800/80 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white font-medium focus:outline-none focus:border-black dark:focus:border-white transition-colors"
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
                value={profile.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="+1 (555) 012-8844"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#F8F9FA] dark:bg-zinc-800/80 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white font-medium focus:outline-none focus:border-black dark:focus:border-white transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1.5">
              Work Direct Phone (Optional)
            </label>
            <input
              type="tel"
              value={profile.workPhone || ''}
              onChange={(e) => handleChange('workPhone', e.target.value)}
              placeholder="+1 (555) 012-8800 ext 102"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] dark:bg-zinc-800/80 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white font-medium focus:outline-none focus:border-black dark:focus:border-white transition-colors"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1.5">
              Website / Portfolio
            </label>
            <div className="relative">
              <Globe className="w-4 h-4 text-[#A0A0A0] absolute left-3.5 top-3" />
              <input
                type="url"
                value={profile.website}
                onChange={(e) => handleChange('website', e.target.value)}
                placeholder="nexus.io/architect"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#F8F9FA] dark:bg-zinc-800/80 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white font-medium focus:outline-none focus:border-black dark:focus:border-white transition-colors"
              />
            </div>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1.5">
              Studio Location Address
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-[#A0A0A0] absolute left-3.5 top-3" />
              <input
                type="text"
                value={profile.address}
                onChange={(e) => handleChange('address', e.target.value)}
                placeholder="Palo Alto, CA 94301"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#F8F9FA] dark:bg-zinc-800/80 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white font-medium focus:outline-none focus:border-black dark:focus:border-white transition-colors"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Social Handles Section */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-[#E5E5E5] dark:border-zinc-800 shadow-sm space-y-5">
        <div className="pb-4 border-b border-[#E5E5E5] dark:border-zinc-800">
          <h3 className="font-black text-[#1A1A1A] dark:text-white text-xs uppercase tracking-[0.2em]">
            Professional Networks
          </h3>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mt-0.5">
            Social & developer presence handles
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1.5">
              LinkedIn
            </label>
            <div className="relative">
              <Linkedin className="w-4 h-4 text-[#A0A0A0] absolute left-3.5 top-3" />
              <input
                type="text"
                value={profile.linkedin}
                onChange={(e) => handleChange('linkedin', e.target.value)}
                placeholder="linkedin.com/in/alexroussov"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#F8F9FA] dark:bg-zinc-800/80 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white font-medium focus:outline-none focus:border-black dark:focus:border-white transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1.5">
              X / Twitter
            </label>
            <div className="relative">
              <Twitter className="w-4 h-4 text-[#A0A0A0] absolute left-3.5 top-3" />
              <input
                type="text"
                value={profile.twitter}
                onChange={(e) => handleChange('twitter', e.target.value)}
                placeholder="x.com/roussov"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#F8F9FA] dark:bg-zinc-800/80 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white font-medium focus:outline-none focus:border-black dark:focus:border-white transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1.5">
              GitHub
            </label>
            <div className="relative">
              <Github className="w-4 h-4 text-[#A0A0A0] absolute left-3.5 top-3" />
              <input
                type="text"
                value={profile.github}
                onChange={(e) => handleChange('github', e.target.value)}
                placeholder="github.com/roussov"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#F8F9FA] dark:bg-zinc-800/80 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white font-medium focus:outline-none focus:border-black dark:focus:border-white transition-colors"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bio / Summary */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-[#E5E5E5] dark:border-zinc-800 shadow-sm space-y-4">
        <div className="pb-3 border-b border-[#E5E5E5] dark:border-zinc-800">
          <h3 className="font-black text-[#1A1A1A] dark:text-white text-xs uppercase tracking-[0.2em]">
            Bio & Professional Focus
          </h3>
        </div>

        <div>
          <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mb-1.5">
            Tagline / Summary
          </label>
          <textarea
            rows={3}
            value={profile.bio}
            onChange={(e) => handleChange('bio', e.target.value)}
            placeholder="A concise summary of your design philosophy or technical specialization..."
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] dark:bg-zinc-800/80 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white font-medium focus:outline-none focus:border-black dark:focus:border-white transition-colors text-sm"
          />
        </div>
      </div>

      {/* Custom Fields */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-[#E5E5E5] dark:border-zinc-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#E5E5E5] dark:border-zinc-800">
          <div>
            <h3 className="font-black text-[#1A1A1A] dark:text-white text-xs uppercase tracking-[0.2em]">
              Custom Label Fields
            </h3>
          </div>
          <button
            onClick={handleAddCustomField}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-black text-white dark:bg-white dark:text-black hover:opacity-90 transition-opacity"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Field</span>
          </button>
        </div>

        {profile.customFields.length === 0 ? (
          <p className="text-xs text-[#A0A0A0] text-center py-4 italic">
            No custom fields added yet. Add booking links, license IDs, or studio notes.
          </p>
        ) : (
          <div className="space-y-3">
            {profile.customFields.map((field) => (
              <div
                key={field.id}
                className="flex items-center gap-2 p-3 bg-[#F8F9FA] dark:bg-zinc-800/50 rounded-xl border border-[#E5E5E5] dark:border-zinc-700"
              >
                <Hash className="w-4 h-4 text-[#A0A0A0] shrink-0" />
                <input
                  type="text"
                  value={field.label}
                  onChange={(e) =>
                    handleUpdateCustomField(field.id, e.target.value, field.value)
                  }
                  placeholder="Label (e.g. Studio)"
                  className="w-1/3 px-2.5 py-1.5 text-xs font-bold rounded-lg bg-white dark:bg-zinc-900 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white"
                />
                <input
                  type="text"
                  value={field.value}
                  onChange={(e) =>
                    handleUpdateCustomField(field.id, field.label, e.target.value)
                  }
                  placeholder="Value (e.g. Palo Alto)"
                  className="flex-1 px-2.5 py-1.5 text-xs rounded-lg bg-white dark:bg-zinc-900 border border-[#E5E5E5] dark:border-zinc-700 text-[#1A1A1A] dark:text-white"
                />
                <button
                  onClick={() => handleRemoveCustomField(field.id)}
                  title="Delete field"
                  className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
