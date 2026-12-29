// How to reach Mafrook. Social links come from content/data/socials.json.
import { findSocial } from './data';

export const CONTACT_EMAIL = 'mafrooktkc@gmail.com';

export const WHATSAPP_LINK = findSocial('WhatsApp')?.link ?? '';
export const LINKEDIN_LINK = findSocial('LinkedIn')?.link ?? '';
export const GITHUB_LINK = findSocial('GitHub')?.link ?? '';
