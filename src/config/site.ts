/*
  Site settings. Every value marked "awaiting" stays switched off until Veroma confirms it.
  Change a value here, rebuild, and the site follows. No page code needs editing.
*/

export const site = {
  url: import.meta.env.PUBLIC_SITE_URL ?? 'https://veromamedia.com',
  brand: 'Veroma Media Co.',
  shortName: 'Veroma',
  legalName: 'Veroma Media Private Limited',
  tagline: 'STRATEGY. STORY. SCALE.',
  founder: {
    name: 'Ilachi Vinit Nagada',
    shortName: 'Ilachi',
    title: 'Founder, CEO and Managing Director',
    // Portrait file in src/assets, e.g. 'founder.jpg'. Empty until supplied.
    portrait: '',
  },

  // Company facts. Stated by the founder. Listed in NOTES.md for a final check before launch.
  company: {
    cin: 'U73100MH2025PTC451625',
    incorporated: 'Incorporated in Mumbai, 2025',
    registeredOffice: '103, Ankita Building, Nehru Road, Vile Parle East, Mumbai 400057',
  },

  // Public email. Taken from the live site. Confirm it still receives mail.
  email: 'hello@veromamedia.com',

  // Offices shown on the site. Delhi and Dubai are awaiting confirmation.
  offices: ['Mumbai'] as string[],

  // Social profile URLs. Empty until supplied. Empty means hidden.
  social: [] as { label: string; url: string }[],

  contactForm: {
    // Budget ranges for the form. Empty means the field is hidden. Example shape: ['Under ₹X lakh', ...]
    budgetRanges: [] as string[],
    // Reply time promise shown after sending. Empty means no promise is made.
    replyPromise: '',
  },
};

export const nav = [
  { label: 'Work', href: '/work' },
  { label: 'Capabilities', href: '/capabilities' },
  { label: 'System', href: '/system' },
  { label: 'Journal', href: '/journal' },
  { label: 'About', href: '/about' },
];

export const primaryCta = { label: 'Start a conversation', href: '/contact' };

// Local preview only. When true, labelled placeholders appear for missing assets and unpublished content.
export const previewPlaceholders = import.meta.env.PREVIEW_PLACEHOLDERS === 'true';

// How the contact form sends. 'netlify' posts to Netlify Forms. 'email' opens the visitor's
// email app with the answers filled in, for hosts with no form service (Vercel builds pick this by default).
const proc = (globalThis as { process?: { env: Record<string, string | undefined> } }).process;
const forced = import.meta.env.PUBLIC_FORM_MODE ?? proc?.env.PUBLIC_FORM_MODE;
export const formMode: 'netlify' | 'email' = forced === 'email' || forced === 'netlify' ? forced : proc?.env.VERCEL ? 'email' : 'netlify';
