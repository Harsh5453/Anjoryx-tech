// Single source of truth for public, environment-driven configuration.
// Never put secrets here: every VITE_ value is visible in the browser.
const env = import.meta.env;

/** Empty in a production build until VITE_API_BASE_URL is set. */
export const API_BASE_URL =
  env.VITE_API_BASE_URL || (env.DEV ? 'http://localhost:8080/api' : '');

export const SITE_URL = (env.VITE_SITE_URL || 'https://www.anjoryx.com').replace(/\/$/, '');

export const CONTACT_EMAIL = env.VITE_CONTACT_EMAIL || 'anjoryx.tech@gmail.com';

export const SOCIAL_LINKS = {
  whatsapp: env.VITE_WHATSAPP_URL || '', // e.g. https://wa.me/91XXXXXXXXXX
  linkedin: env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/company/anjoryx-technologies/',
  github: env.VITE_GITHUB_URL || 'https://github.com/Harsh5453',
};

/** Live URLs for the products. A button to open the product appears once set. */
export const PRODUCT_URLS = {
  admission: env.VITE_ADMISSION_URL || '',
  gymos: env.VITE_GYMOS_URL || '',
  leadvexa: env.VITE_LEADVEXA_URL || 'https://lead-vexa.vercel.app/',
};
