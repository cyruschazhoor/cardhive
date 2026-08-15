import { BusinessCardProfile } from '../types';

/**
 * Generates a standard vCard v3.0 string from a BusinessCardProfile.
 */
export function generateVCardString(profile: BusinessCardProfile): string {
  const nameParts = profile.fullName.trim().split(' ');
  const lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : '';
  const firstName = nameParts.length > 1 ? nameParts.slice(0, -1).join(' ') : nameParts[0] || '';

  const vCardLines: string[] = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN;CHARSET=UTF-8:${profile.fullName}`,
    `N;CHARSET=UTF-8:${lastName};${firstName};;;`,
  ];

  if (profile.company) {
    vCardLines.push(`ORG;CHARSET=UTF-8:${profile.company}${profile.department ? ';' + profile.department : ''}`);
  }

  if (profile.jobTitle) {
    vCardLines.push(`TITLE;CHARSET=UTF-8:${profile.jobTitle}`);
  }

  if (profile.email) {
    vCardLines.push(`EMAIL;TYPE=INTERNET,PREF:${profile.email}`);
  }

  if (profile.phone) {
    vCardLines.push(`TEL;TYPE=CELL,VOICE:${profile.phone}`);
  }

  if (profile.workPhone) {
    vCardLines.push(`TEL;TYPE=WORK,VOICE:${profile.workPhone}`);
  }

  if (profile.website) {
    vCardLines.push(`URL;TYPE=WORK:${profile.website}`);
  }

  if (profile.address) {
    // Standard ADR format: P.O. Box; Extended; Street; Locality; Region; Postal Code; Country
    vCardLines.push(`ADR;TYPE=WORK;CHARSET=UTF-8:;;${profile.address.replace(/,/g, '\\,')};;;;`);
  }

  if (profile.bio) {
    // Sanitize newlines for vCard NOTE
    const noteText = profile.bio.replace(/\r?\n/g, ' ');
    vCardLines.push(`NOTE;CHARSET=UTF-8:${noteText}`);
  }

  if (profile.linkedin) {
    const url = profile.linkedin.startsWith('http') ? profile.linkedin : `https://${profile.linkedin}`;
    vCardLines.push(`X-SOCIALPROFILE;TYPE=linkedin:${url}`);
  }

  if (profile.twitter) {
    const url = profile.twitter.startsWith('http') ? profile.twitter : `https://${profile.twitter}`;
    vCardLines.push(`X-SOCIALPROFILE;TYPE=twitter:${url}`);
  }

  if (profile.github) {
    const url = profile.github.startsWith('http') ? profile.github : `https://${profile.github}`;
    vCardLines.push(`X-SOCIALPROFILE;TYPE=github:${url}`);
  }

  if (profile.customFields && profile.customFields.length > 0) {
    profile.customFields.forEach((field) => {
      if (field.label && field.value) {
        vCardLines.push(`X-${field.label.toUpperCase().replace(/\s+/g, '-')}:${field.value}`);
      }
    });
  }

  vCardLines.push('END:VCARD');

  return vCardLines.join('\r\n');
}

/**
 * Downloads the profile as a .vcf contact file directly into user's phone or computer.
 */
export function downloadVCard(profile: BusinessCardProfile): void {
  const vCardData = generateVCardString(profile);
  const blob = new Blob([vCardData], { type: 'text/vcard;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const sanitizedName = profile.fullName.replace(/[^a-zA-Z0-9]/g, '_') || 'Contact';
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${sanitizedName}_BusinessCard.vcf`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
