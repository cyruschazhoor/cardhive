import { BusinessCardProfile } from '../types';

/**
 * Generates an Apple Wallet pass JSON definition structure compliant with PKPass specs.
 */
export function generateApplePassJson(profile: BusinessCardProfile) {
  return {
    formatVersion: 1,
    passTypeIdentifier: 'pass.com.cardsync.businesscard',
    serialNumber: `PKPASS-${profile.id || '1001'}-${Date.now()}`,
    teamIdentifier: 'CARDSYNC99',
    organizationName: profile.company || 'CardSync Pro',
    description: `Digital Business Card for ${profile.fullName}`,
    logoText: profile.company || 'Digital Business Card',
    foregroundColor: 'rgb(255, 255, 255)',
    backgroundColor: 'rgb(24, 24, 27)', // Elegant dark theme matching text design
    labelColor: 'rgb(161, 161, 170)',
    barcode: {
      message: `${window.location.origin}/card/${profile.id}`,
      format: 'PKBarcodeFormatQR',
      messageEncoding: 'iso-8859-1',
    },
    generic: {
      headerFields: [
        {
          key: 'monogram',
          label: 'INITIALS',
          value: profile.monogram || profile.fullName.substring(0, 2).toUpperCase(),
        },
      ],
      primaryFields: [
        {
          key: 'name',
          label: 'NAME',
          value: profile.fullName,
        },
      ],
      secondaryFields: [
        {
          key: 'title',
          label: 'JOB TITLE',
          value: profile.jobTitle || 'Professional',
        },
        {
          key: 'company',
          label: 'ORGANIZATION',
          value: profile.company || 'Business',
        },
      ],
      auxiliaryFields: [
        {
          key: 'email',
          label: 'EMAIL',
          value: profile.email || 'N/A',
        },
        {
          key: 'phone',
          label: 'PHONE',
          value: profile.phone || 'N/A',
        },
      ],
      backFields: [
        {
          key: 'website',
          label: 'WEBSITE',
          value: profile.website || '',
        },
        {
          key: 'linkedin',
          label: 'LINKEDIN',
          value: profile.linkedin || '',
        },
        {
          key: 'address',
          label: 'OFFICE ADDRESS',
          value: profile.address || '',
        },
        {
          key: 'bio',
          label: 'ABOUT',
          value: profile.bio || '',
        },
        {
          key: 'vcard_link',
          label: 'DOWNLOAD VCARD CONTACT',
          value: `${window.location.origin}/api/vcard/download?id=${profile.id}`,
        },
      ],
    },
  };
}

/**
 * Downloads a pass.json or triggers PKPass file download.
 */
export function downloadApplePassFile(profile: BusinessCardProfile) {
  const passData = generateApplePassJson(profile);
  const jsonString = JSON.stringify(passData, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const sanitizedName = profile.fullName.replace(/[^a-zA-Z0-9]/g, '_') || 'Card';
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${sanitizedName}_AppleWalletPass.json`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Generates Google Wallet payload and Save to Google Wallet deep link structure.
 */
export function generateGoogleWalletLink(profile: BusinessCardProfile): string {
  const passClassId = `3388000000022119900.cardsync_class_${profile.id || '001'}`;
  const passObjectId = `3388000000022119900.cardsync_obj_${profile.id || '001'}_${Date.now()}`;

  const jwtPayload = {
    iss: 'cardsync-pro@developer.gserviceaccount.com',
    aud: 'google',
    typ: 'savetowallet',
    iat: Math.floor(Date.now() / 1000),
    payload: {
      genericObjects: [
        {
          id: passObjectId,
          classId: passClassId,
          cardTitle: {
            defaultValue: {
              language: 'en',
              value: profile.company || 'Digital Business Card',
            },
          },
          header: {
            defaultValue: {
              language: 'en',
              value: profile.fullName,
            },
          },
          subheader: {
            defaultValue: {
              language: 'en',
              value: profile.jobTitle || 'Executive',
            },
          },
          textModulesData: [
            {
              header: 'Email',
              body: profile.email || '',
              id: 'email_field',
            },
            {
              header: 'Phone',
              body: profile.phone || '',
              id: 'phone_field',
            },
            {
              header: 'Website',
              body: profile.website || '',
              id: 'website_field',
            },
          ],
          barcode: {
            type: 'QR_CODE',
            value: `${window.location.origin}/card/${profile.id}`,
            alternateText: profile.fullName,
          },
          hexBackgroundColor: '#18181b',
        },
      ],
    },
  };

  // Construct Google Wallet Save URL format
  const encodedPayload = encodeURIComponent(JSON.stringify(jwtPayload));
  return `https://pay.google.com/gp/v/save/${encodedPayload}`;
}
