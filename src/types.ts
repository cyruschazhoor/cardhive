export type FontPairing = 'sans-inter' | 'serif-editorial' | 'mono-tech' | 'sans-display' | 'slab-modern';

export type BorderStyle = 'hairline' | 'accent-left' | 'double' | 'rounded-subtle' | 'pill-badge';

export type TemplateId = 'swiss-minimal' | 'executive-editorial' | 'tech-mono' | 'nordic-slate' | 'high-contrast-dark' | 'tokyo-stripe';

export interface CardTemplate {
  id: TemplateId;
  name: string;
  description: string;
  fontPairing: FontPairing;
  borderStyle: BorderStyle;
  bgClass: string;
  cardBgClass: string;
  textPrimaryClass: string;
  textSecondaryClass: string;
  accentColorHex: string;
  accentBadgeClass: string;
  accentBorderClass: string;
  layoutDensity: 'spacious' | 'balanced' | 'compact';
}

export interface CustomField {
  id: string;
  label: string;
  value: string;
  iconName?: string;
}

export interface BusinessCardProfile {
  id: string;
  fullName: string;
  jobTitle: string;
  company: string;
  department: string;
  email: string;
  phone: string;
  workPhone?: string;
  website: string;
  address: string;
  bio: string;
  pronouns?: string;
  linkedin: string;
  twitter: string;
  github: string;
  customFields: CustomField[];
  templateId: TemplateId;
  accentColorHex: string;
  monogram: string; // Auto-derived from initials, e.g. "AV"
  cardLabel?: string; // e.g. "Work / Corporate", "Personal", "Consulting"
}

export interface UserAccount {
  id: string;
  email: string;
  password?: string;
  fullName: string;
  company?: string;
  jobTitle?: string;
  phone?: string;
  avatarUrl?: string;
  plan: 'Free' | 'Pro' | 'Enterprise';
  createdAt: string;
  cards: BusinessCardProfile[];
  activeCardId: string;
}

export interface ZohoConfig {
  domain: 'zoho.com' | 'zoho.eu' | 'zoho.in' | 'zoho.com.au' | 'zoho.jp' | 'zoho.ca';
  clientId: string;
  clientSecret: string;
  refreshToken: string;
  accessToken?: string;
  isConnected: boolean;
  autoSyncLeads: boolean;
  leadSource: string;
  lastSyncTime?: string;
}

export type LeadStatus = 'New Lead' | 'Contacted' | 'Qualified' | 'In Zoho CRM' | 'Archived';

export interface Lead {
  id: string;
  fullName: string;
  jobTitle: string;
  company: string;
  email: string;
  phone: string;
  notes: string;
  tags: string[];
  status: LeadStatus;
  zohoLeadId?: string;
  capturedAt: string;
  source: 'QR Scan Form' | 'Card Link Exchange' | 'Manual Import' | 'NFC Tap Share';
  syncedToZoho: boolean;
  syncedAt?: string;
}

export interface ZohoSyncLog {
  id: string;
  timestamp: string;
  leadName: string;
  status: 'Success' | 'Failed' | 'Pending';
  message: string;
  zohoLeadId?: string;
}

export interface CardAnalytics {
  viewsCount: number;
  qrScansCount: number;
  vcardDownloadsCount: number;
  walletPassSavedCount: number;
  leadsCapturedCount: number;
  nfcTapsCount: number;
}
