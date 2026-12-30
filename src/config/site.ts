/**
 * Every fact the site states about Groupify and its owner. Change it here and nowhere else.
 *
 * A value in [SQUARE BRACKETS] is not known yet. It is marked on the page, and a build with RELEASE=true fails while one is left.
 */

type LoginMethod = 'sms' | 'email' | 'none' | '[LOGIN METHOD]';

/** The website's address without https://, for example groupify.example. */
const domain: string = '[DOMAIN]';

export const site = {
  name: 'Groupify',
  tagline: 'Move Together.',

  /** The person or company named in the Play Store listing. The two must be the same. */
  developerName: 'Md Zunayed',
  /** The name in the footer links here. No link while this is null. */
  developerUrl: 'https://www.linkedin.com/in/mdzunayed002/' as string | null,
  /** For support, forgotten passwords, privacy, reports and account deletion. */
  supportEmail: '[SUPPORT EMAIL]',
  address: '[ADDRESS]',
  domain,
  url: domain.startsWith('[') ? 'https://domain-not-set.invalid' : `https://${domain}`,

  /** The link is left out while this is null. */
  facebookUrl: null as string | null,
  /** Buttons say "Coming soon to Google Play" while this is null. */
  playStoreUrl: null as string | null,

  minimumAge: 18,
  hosting: '[HOSTING PROVIDER AND COUNTRY]',
  loginMethod: 'none' as LoginMethod,

  /** What is switched on in the release build of the app. Pages and the privacy policy follow these. */
  voice: false,
  notifications: false,

  /**
   * The app and the server can do it since 2026-12-30. Make this true once the public server runs with both processes
   * (docs/05-development/running-in-production.md) and a test account was really erased there. Until then the legal and deletion pages say [DRAFT], which also stops a release build.
   */
  dataRulesWork: false,

  /** True once the owner has read the Bangla pages. Until then they are marked as a draft and kept out of search. */
  banglaReviewed: false,

  /** Dates shown on the legal pages, as YYYY-MM-DD. */
  updated: {
    privacy: '2026-12-30',
    terms: '2026-12-30',
    communityRules: '2026-12-30',
    deleteAccount: '2026-12-30',
  },

  /** The owner-approved schedule (docs/00-product/bangladesh-retention-proposal.md). */
  keep: {
    positionsDays: 30,
    chatDays: 90,
    ridesMonths: 12,
    sosMonths: 12,
    /** Rides that were planned and never began, and reports after support closed them. */
    plansMonths: 12,
    reportsMonths: 12,
    logsDays: 30,
    recoveryDays: 30,
  },

  emergencyNumber: '999',
  /** From minSdk 24 in the app's merged manifest. */
  oldestAndroid: 7,
} as const;

/** A public build: search engines may list it, and placeholders stop it. */
export const isRelease = process.env.RELEASE === 'true';

export const isPlaceholder = (value: string) => /^\[.+\]$/.test(value);

/** Where a Download button leads: the store once the app is there, before that the download block. */
export const downloadHref = (lang: 'en' | 'bn' = 'en') => site.playStoreUrl ?? (lang === 'bn' ? '/bn/#download' : '/#download');

export const longDate = (date: string, lang: 'en' | 'bn' = 'en') =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
