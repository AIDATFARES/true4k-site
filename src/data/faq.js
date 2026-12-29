export const faqCategories = [
  {
    id: 'basics',
    title: 'About True4K',
    items: [
      { q: 'What is a True4K subscription?', a: 'It is a login to internet television. Instead of an aerial, a dish or a cable box, you install a player app on a Smart TV, stick, phone or computer and enter the details we send you. That one login opens 50,000+ live channels and 200,000+ VOD movies and series. Each device has its own [setup guide](/installation/).' },
      { q: 'Is it True4K, True 4K or True4K IPTV?', a: 'All three point to the same service. We write the name as True4K, and people also type True 4K, True4K IPTV or True 4K IPTV into Google. Any of them lands on this website.' },
      { q: 'What do the plans have in common?', a: 'Every plan unlocks the whole catalogue: the live line-up, the VOD library, 4K and Full HD streams and the on-screen TV guide. Only two things change from plan to plan, the number of months and the number of screens. The [channels page](/channels/) shows how the catalogue is grouped.' },
      { q: 'Do I have to buy a box or put up an aerial?', a: 'No hardware comes from us. You need a working internet line, one of the [supported devices](/devices/), a free player app and your login.' },
      { q: 'Can I try before I pay?', a: 'Yes. Fill in the [free trial form](/free-trial/) and the team replies on WhatsApp with a test login, so the picture is judged on your own TV and connection first.' },
      { q: 'Which countries is the service made for?', a: 'The home markets are the USA, Canada and Europe. The channels themselves come from many more countries. If you live elsewhere, [ask us](/contact/) before you order and you get a direct answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'Which plan lengths exist?', a: 'You can take 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) prints the total and the monthly equivalent for every combination.' },
      { q: 'What counts as one screen?', a: 'One screen is one device playing at the same moment. The app can sit on every device you own. The plan only caps how many of them stream together.' },
      { q: 'Is a 2-screen plan cheaper than two single plans?', a: 'Yes, by 10%. Two screens cost less than buying two 1-screen plans of the same length.' },
      { q: 'Can I upgrade later?', a: 'In most cases. [Write to the team](/contact/) with your current plan and they explain how to add a screen or stretch the plan to a longer period.' },
      { q: 'Will I be charged again without asking?', a: 'No. The website keeps no card details, so there is nothing to renew by itself. When your plan ends you decide whether to continue, and you do it over WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'What can I watch it on?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows and Mac computers. The [devices page](/devices/) covers each one.' },
      { q: 'Which player app do you recommend?', a: 'It depends on the device. After ordering, the team names a player that currently behaves well on your model. The [login types article](/support/getting-started/#login-types) explains what each type of app asks for.' },
      { q: 'Can I use it while travelling?', a: 'Yes. The login works on any internet connection, in another city or another country, provided you stay inside the screen count of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and signing in',
    items: [
      { q: 'How do I get my login?', a: 'When your order is confirmed, the team posts the details in your WhatsApp chat: Xtream Codes data, an M3U link or a MAG portal address, depending on your device.' },
      { q: 'How hard is the installation?', a: 'It is quick. Install a player, type in the login and wait for the list to load. Each [guide](/installation/) is a matter of minutes, and the team can stay in the chat while you do it.' },
      { q: 'Does it come with a TV guide?', a: 'Yes. The EPG is included and shows in apps that support it: what is on now and what comes next. The [EPG article](/support/getting-started/#epg-guide) shows how to switch it on.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How is payment handled?', a: 'Choose a plan on the [order page](/order/). The team then confirms the payment options in WhatsApp and activates your line. Nothing is paid on this website.' },
      { q: 'What happens if it will not work for me?', a: 'If a technical problem stops playback and the team cannot fix it within 5 days of purchase, you may ask for a refund. The [refund policy](/refund-policy/) lists the conditions.' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'What internet speed is enough?', a: 'Plan for about 10 Mbps for each Full HD stream and 25 Mbps or more for each 4K stream. A cable to the router is steadier than Wi-Fi. The [4K requirements guide](/blog/iptv-4k-requirements/) goes through the numbers.' },
      { q: 'A single channel will not play. What should I do?', a: 'Try two other channels to rule out your line, restart the app, and if it persists [send us the channel name](/contact/). The [troubleshooting page](/support/troubleshooting/) lists more fixes.' },
      { q: 'When can I reach someone?', a: 'Any hour. WhatsApp is staffed 24/7 for setup, playback and account questions.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes. No card is asked for and nothing is charged. The team sends your test login in WhatsApp.' },
  { q: 'What is worth testing?', a: 'Open a few live channels, scroll the TV guide and judge the picture on your own device and line. Write the channels you follow in the form. The [trial checklist](/blog/iptv-free-trial-checklist/) lists the checks that matter.' },
  { q: 'What happens when the trial ends?', a: 'It simply stops. Nothing is billed. If you want to carry on, choose a [plan](/pricing/) and the team activates it.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Pick “MAG portal” in the form and send the MAC address printed under the box when the team asks for it.' },
];

export const resellerFaq = [
  { q: 'What is a credit?', a: 'One credit covers one month of one client connection. A 12-month single-screen line takes 12 credits, and a 3-month two-screen line takes 6.' },
  { q: 'Who decides what my customers pay?', a: 'You do. Set prices your market accepts and check the numbers with the [margin calculator](/reseller/#calculator).' },
  { q: 'How do I get a panel?', a: 'Pick a credit pack and send the request on WhatsApp. Once payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel before buying?', a: 'Yes. Ask for a demo in WhatsApp and the team walks you through creating and renewing lines.' },
  { q: 'Who supports my customers?', a: 'You are the first contact for them. True4K supports you around the clock on WhatsApp, and your customers can use the public [install guides](/installation/).' },
];
