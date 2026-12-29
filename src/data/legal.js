import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no
 * customer accounts, no tracking cookies, no payments on the site; the forms
 * only prepare a WhatsApp message). Bracketed placeholders mark details the
 * operator still has to supply. Have them reviewed, ideally by a lawyer;
 * while `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-28';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“True4K”, “we”, “us”)` : 'True4K (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'True4K Terms of Service: Orders, Screens, Use',
    metaDescription: 'True4K terms of service for the best IPTV subscription: how ordering works, the screens each plan allows, household use, refunds and fair-use rules.',
    description: 'The rules for using this website and for holding a True4K subscription.',
    sections: [
      { h: '1. Scope', p: [`These terms apply to everyone who uses ${domain} and to every subscription supplied by ${operator}. Placing an order means you agree to them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. The service', p: ['True4K gives you access to internet television. After your order is confirmed we send a login that you enter in a compatible player app built by someone else. We do not make, sell or control those apps.', 'The line-up of channels and VOD titles changes over time. If one channel decides your purchase, ask [the team](/contact/) first or request a [free trial](/free-trial/).'] },
      { h: '3. Orders and payment', p: ['An order starts with a WhatsApp message, written by you or prepared by the [pricing page](/pricing/) and the [order form](/order/). The website itself never collects payment.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team lists the available payment options in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Each plan allows a fixed number of screens to play together. The player may be installed on more devices, yet only that number can stream at one moment.', 'The login is for your own household. Sharing it outside your home, reselling it or posting it online is not permitted, and lines used that way can be suspended. Resale is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Fair use', p: ['You agree not to use the service unlawfully, not to disrupt it, not to record or redistribute streams and not to bypass its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests follow our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We aim for a stable service, but quality also depends on your internet line, your device and third-party apps, which we do not control. An uninterrupted service cannot be guaranteed.'] },
      { h: '8. Copyright', p: ['We respect the owners of content. Our [DMCA & Copyright Policy](/dmca/) explains how to raise a concern.'] },
      { h: '9. Liability', p: ['As far as the law allows, True4K is not liable for indirect or consequential loss from using the service. These terms do not take away any right you have as a consumer.'] },
      { h: '10. Updates to these terms', p: ['We may change these terms. The date at the top of the page shows the current version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms follow the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`For questions about these terms, reach us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'True4K Privacy Policy: No Accounts, No Trackers',
    metaDescription: 'True4K privacy policy: no customer accounts, no tracking cookies, forms that only open WhatsApp, the small set of subscription records we keep and your rights.',
    description: 'What this website and the True4K team collect, for what purpose, and your choices.',
    sections: [
      { h: '1. Controller', p: [`This policy explains how ${operator} treats personal data when you visit ${domain} or contact us. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website collects', p: ['There are no customer accounts, and the site does not store what you type in its forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms work inside your browser and open WhatsApp with a prepared message. Nothing is sent until you press send in WhatsApp.', 'Our hosting provider may handle routine technical data such as IP address, browser type and requested pages in order to serve the site securely.'] },
      { h: '3. Cookies and local storage', p: ['No advertising or analytics cookies are used. The site keeps one session flag in your browser so the WhatsApp tip stays closed once dismissed. If this changes, we will update the policy and ask for consent where the law requires it.'] },
      { h: '4. WhatsApp chats', p: ['When you write to us on WhatsApp we can see your number, profile name and messages, and we use them to reply, process your order and give support. WhatsApp is run by WhatsApp LLC / Meta, whose own privacy policy covers how messages are handled.'] },
      { h: '5. Subscription records', p: ['To run a subscription we keep only what is necessary: your contact number, your plan with its start and end dates and, for MAG boxes, the device MAC address.'] },
      { h: '6. Retention', p: ['Subscription and support records are kept while they are needed to provide the service and meet legal duties, then deleted.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. It is shared only with providers needed to run the service, or where the law requires.'] },
      { h: '8. Your rights', p: [`To view, correct or delete your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you more rights.`] },
      { h: '9. Changes', p: ['This policy may be revised. The “last updated” date marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'True4K Refund Policy: 5 Days for Technical Faults',
    metaDescription: 'True4K refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, you can ask for your money back. Full terms inside.',
    description: 'When a True4K subscription can be refunded and how to ask.',
    sections: [
      { h: '1. Test before you buy', p: ['Read the [install guide](/installation/) for your device and ask the team about compatibility or specific channels before you pay. A [free trial](/free-trial/) on request takes away most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault prevents you from using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If it cannot be fixed in that time, you may ask for a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. Cases that are not refunded', p: ['Refunds cover faults on our side that support cannot resolve. They usually do not cover a connection slower than recommended, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Help first', p: ['Most issues, such as a [login error](/support/troubleshooting/#login-error), the choice of player or [freezing streams](/blog/iptv-4k-requirements/), are fixed quickly. Please let the team try before a refund is processed.'] },
      { h: '5. How the money returns', p: ['Approved refunds go back by the original payment method where possible. The time it takes depends on that method.'] },
      { h: '6. Your legal rights', p: ['This policy does not limit any right you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'True4K DMCA & Copyright Policy: Notices, Appeals',
    metaDescription: 'True4K DMCA and copyright policy: how rights holders file a notice, what it must include, how counter-notices work and how repeat infringers are handled.',
    description: 'How rights holders can report a copyright concern to True4K and how counter-notices work.',
    sections: [
      { h: '1. Our position', p: ['True4K respects content owners and expects customers to do likewise. Each copyright notice is reviewed and valid ones are acted on, which may mean removing or disabling access to the material concerned.'] },
      { h: '2. Filing a notice', p: [`Send notices on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should contain:`], list: ['The physical or electronic signature of the rights holder, or of someone authorised to act for them', 'A description of the copyrighted work you say has been infringed', 'The material or channel in question, described precisely enough for us to locate it', 'Your full name, postal address, phone number and email address', 'A statement that you believe in good faith that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you are allowed to act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you think material was taken down in error, you may send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed by mistake, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringers', p: ['A subscription may be suspended or ended if its holder infringes copyright more than once.'] },
      { h: '5. Trademarks', p: ['Names of devices, apps and channels on this site belong to their owners and are used only to describe [compatibility](/devices/). Their use implies no endorsement.'] },
    ],
  },
};
