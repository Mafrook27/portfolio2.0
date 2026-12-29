// Where the resume comes from.
//
// Set a Google Drive file id (VITE_RESUME_DRIVE_ID in Vercel, or
// `resumeDriveId` in content/site.json) and every resume button serves that
// Drive file. Replace the file in Drive with "Manage versions" → the id and
// link stay the same, so the site always shows the newest resume with no
// code change and no redeploy.
//
// With no id set, the site falls back to the bundled /resume.pdf.
import siteConfig from '../content/site.json';

const DRIVE_ID_PATTERN = /^[A-Za-z0-9_-]{20,}$/;

function pickDriveId(): string | null {
  const fromEnv = (import.meta.env.VITE_RESUME_DRIVE_ID ?? '').trim();
  const fromConfig = String((siteConfig as { resumeDriveId?: string }).resumeDriveId ?? '').trim();
  const id = fromEnv || fromConfig;
  return DRIVE_ID_PATTERN.test(id) ? id : null;
}

const driveId = pickDriveId();

export const resume = driveId
  ? {
      source: 'drive' as const,
      /** Inline viewer that works in an iframe, also on phones */
      embedUrl: `https://drive.google.com/file/d/${driveId}/preview`,
      /** Opens Drive's full viewer in a new tab */
      viewUrl: `https://drive.google.com/file/d/${driveId}/view`,
      /** Direct download of the current version */
      downloadUrl: `https://drive.google.com/uc?export=download&id=${driveId}`,
    }
  : {
      source: 'bundled' as const,
      embedUrl: '/resume.pdf',
      viewUrl: '/resume.pdf',
      downloadUrl: '/resume.pdf',
    };
