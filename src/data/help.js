/**
 * Support centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'True4K Help: Orders, Logins and the TV Guide',
    metaDescription: 'True4K help for new viewers of the best IPTV subscription: how an order works, which Xtream, M3U or MAG login you get and how the EPG loads 50,000+ channels.',
    intro: 'Everything for day one, from the order message to the first channel on screen.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'What happens after you order',
        body: [
          'Pick your months and screens on the [pricing page](/pricing/) or in the [order form](/order/). Both open WhatsApp with the choice already written, so all that is left is pressing send.',
          'Someone from the team replies in the chat, confirms the price and the way to pay, then activates your line. Payments are never taken on this website.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U and MAG portal explained',
        body: [
          'Your login comes in one of three shapes. **Xtream Codes** is a server address with a username and a password. An **M3U link** is a playlist address that most players accept. A **MAG portal** is a web address typed into a MAG box.',
          'Xtream Codes is usually the best fit, because the app loads channel groups, the TV guide and the VOD library in one go. An M3U link is the plain fallback for desktop players such as VLC.',
        ],
      },
      {
        slug: 'epg-guide',
        title: 'How the EPG TV guide gets onto your screen',
        body: [
          'EPG stands for electronic programme guide: the grid with what is on now and next for each channel. It comes with True4K and appears in every app that can read guide data.',
          'After the first sign-in it may need a few minutes. If it remains empty, use the refresh option in the player settings or follow the [empty guide fix](/support/troubleshooting/#empty-guide).',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Which player app to install',
        body: [
          'True4K streams through separate player apps, and the right one depends on your device. The team names a player that currently runs well on your model.',
          'Install it and follow the [guide for your device](/installation/). The same player can sit on several devices, and your plan sets how many stream at once.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Enter the login exactly as sent. It is case-sensitive, and a trailing space causes an error. The first sync downloads the channel list and the guide, which takes a minute or two.',
          'Afterwards, star the channels you open most so they stay at the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and a few channels to test. It opens WhatsApp with those answers ready to send.',
          'The team answers with a trial login. It costs nothing, and you only pick a plan if you like the result. The [trial checklist](/blog/iptv-free-trial-checklist/) lists the tests that matter.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'True4K IPTV Fixes: Freezing, Login, Blank Guide',
    metaDescription: 'True4K troubleshooting for a smoother IPTV subscription: quick fixes for freezing, a rejected login, an empty TV guide, a dead channel or a crashing app.',
    intro: 'Short fixes for the problems we see most. If none of them helps, WhatsApp is open day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels freeze or buffer',
        body: [
          'Restart the device and the router, and swap Wi-Fi for a network cable if you can. Pause big downloads, console updates and other streams in the house.',
          'Check that you are inside the screen count of your plan, because a phone or a second TV left playing still counts. The [4K requirements guide](/blog/iptv-4k-requirements/) gives the speeds to aim for.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app rejects my login',
        body: [
          'Retype the details by hand. Look for capital letters, a zero typed as the letter O and a missing “http://” or port in the server address.',
          'If the error stays, send the [team](/contact/) a photo of the screen. We check your line and resend the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide is blank',
        body: [
          'Guide data often arrives a few minutes after the first sign-in. Open the player settings, find “Refresh EPG” or “Update guide” and run it once.',
          'Some apps only load the guide with an Xtream Codes login. If you use an M3U link, ask us whether another login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'A single channel will not play',
        body: [
          'Open two or three other channels. If they work, the fault is that one channel, so send us its exact name and group.',
          'If none plays, restart the app and the router and work through the [freezing steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick a full stick is the usual cause.',
          'If it still closes, reinstall the player or ask the team for another app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'True4K Billing Help: Renewals, Screens, Refunds',
    metaDescription: 'True4K billing help for the best IPTV value: how renewals work, how to add a screen and the 5-day refund window. Plans from $35 with no automatic renewal.',
    intro: 'Renewals, extra screens, refunds and how to keep your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'Nothing renews on its own, since this site stores no card details. Write to the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding another screen',
        body: [
          'Need one more screen? Tell the [team](/contact/) which plan you have and we explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Requesting a refund',
        body: [
          'If a technical fault stops playback and support cannot solve it within 5 days of purchase, you may request a refund. The conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is meant for your own household. Do not post it online or hand it round: shared lines can be suspended, and every extra viewer uses up one of your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
