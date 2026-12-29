/**
 * True4K — central business configuration.
 *
 * Every claim the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * instead of guessing. Only enter facts that are true for True4K.
 */

export const site = {
  name: 'True4K',
  shortName: 'True4K',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['True 4K', 'True4K IPTV', 'True 4K IPTV', 'True 4K TV', 'true4k.site'],
  /** Date of the last meaningful content update — used as the sitemap lastmod. */
  contentUpdated: '2026-12-28',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.true4k.site',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'IPTV in real 4K: live sport, new releases and whole box sets on one login.',
  description:
    'True4K sells IPTV subscriptions for homes in the USA, Canada and Europe: 50,000+ live channels, 200,000+ VOD movies and series, a TV guide, 1 to 3 screens and WhatsApp help 24/7.',
  ogImage: '/og/true4k-share.png',
  themeColor: '#16305c',

  contact: {
    whatsappE164: '+213552069874',
    whatsappDigits: '213552069874',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hello True4K, could you tell me about your IPTV plans?',
  header: 'Hello True4K, I have a question before I order.',
  support: 'Hello True4K, I need help with my set-up.',
  help: (topic) => `Hello True4K, I read the help article "${topic}" but the problem is still there.`,
  installation: (device) => `Hello True4K, can you walk me through installing the service on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hello True4K, I want the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''}. What are the next steps?`,
  planPrice: (planLabel, devices, price) =>
    `Hello True4K, I want the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What are the next steps?`,
  channels: 'Hello True4K, can you confirm that the channels I follow are in your line-up?',
  category: (name) => `Hello True4K, what is inside your ${name} section?`,
  freeTrial: 'Hello True4K, I would like a free trial to test the picture on my TV.',
  reseller: (credits, price) =>
    credits
      ? `Hello True4K, I am interested in the ${credits}-credit reseller pack (${price}).`
      : 'Hello True4K, how does your reseller program work?',
  resellerDemo: 'Hello True4K, could you show me the reseller panel before I buy credits?',
  footer: 'Hello True4K, I have a question for the team.',
};
