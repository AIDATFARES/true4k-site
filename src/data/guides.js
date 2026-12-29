import { devices } from './devices';

/**
 * Install guides, one per supported device.
 * Steps stay app-neutral: the True4K team tells each customer which login
 * type applies (Xtream Codes, M3U playlist or MAG portal) and which player
 * is running best on their hardware right now.
 */

const loginStep = {
  title: 'Enter the True4K details',
  body: 'Fill in the [login type](/support/getting-started/#login-types) from your WhatsApp chat: Xtream Codes (server address, username, password) or an M3U link. Type slowly. The fields are case-sensitive, and one extra space after the password is the most common reason for a “login failed” message.',
};

const firstLoadStep = {
  title: 'Let the list load, then mark favourites',
  body: 'The first sign-in pulls in the channel list and the TV guide, which takes a minute or two. When it is done, open a group, start a channel and add the ones you watch most to favourites.',
};

const sharedRequirements = [
  'A True4K plan or free trial, plus the login the team posted in WhatsApp',
  'A steady internet line (on a TV, a network cable beats Wi-Fi)',
  'Some free storage for a single player app',
];

const sharedFixes = [
  {
    q: 'The app says the login is wrong',
    a: 'Type the details instead of pasting them. Look for capital letters, and for the number zero typed as the letter O. The server address should begin with “http://” and end with a port number. Still failing? Send a screenshot on the [contact page](/contact/).',
  },
  {
    q: 'Picture freezes or stutters',
    a: 'Restart the device and the router, plug in a cable if you can and pause big downloads on the same network. Check also that you are inside the screen count of [your plan](/pricing/). The [4K requirements guide](/blog/iptv-4k-requirements/) shows which speeds matter.',
  },
  {
    q: 'The TV guide shows nothing',
    a: 'Guide data sometimes lands a few minutes after the first sign-in. If it stays empty, look for “Refresh EPG” or “Update guide” in the app settings, or read the [troubleshooting article](/support/troubleshooting/#empty-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick makes any TV with an HDMI socket into a True4K screen. One player comes from the Amazon Appstore, you enter your [login](/support/getting-started/#login-types) a single time, and the list is ready each time the TV wakes up.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV signed in to an Amazon account'],
    steps: [
      { title: 'Open Find and choose Search', body: 'On the Fire TV home screen move to Find, then Search. You can also hold the microphone button on the remote and say the name of the player.' },
      { title: 'Download the player', body: 'Open the app page, press Get or Download and wait until the button turns to Open. If you are unsure which player to pick, [message us](/contact/) first.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or closes by itself', a: 'Go to Settings → Applications → Manage Installed Applications, select the player, then Clear cache and Force stop. Restart the stick from Settings → My Fire TV → Restart. A stick with almost no free space is the usual culprit, so remove apps you do not use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield install their players from Google Play. Once signed in, True4K feels like a native TV app, and the same login also runs on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in with a Google account'],
    steps: [
      { title: 'Launch Google Play', body: 'On Google TV open the Apps tab and choose Search for apps. On older Android TV models, start the Play Store from the app row.' },
      { title: 'Install your player', body: 'Search for the player the team named (see [getting started](/support/getting-started/#choosing-a-player)), press Install, then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app stalls on its first screen', a: 'Open Settings → Apps, select the player and clear cache and data. Restart through Settings → System → Restart and sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen, and its app store holds a handful of IPTV players. Some let you key in the True4K login on the TV; others show a device code that you register on the player’s website. [LG owners](/installation/lg-tv/) go through nearly the same motions.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Go to Apps in Smart Hub', body: 'Press Home on the remote, open Apps and use the magnifier to look for the player the team named.' },
      { title: 'Install and open', body: 'Select Install, then Open. If the app displays a device ID or MAC address instead of a login form, write it down for the next step.' },
      { title: 'Register the TV or sign in', body: 'For apps with a device code, visit the player’s website on a phone or computer, enter the code and add your True4K M3U link or Xtream details. Other apps take the login straight on the TV. You may also send the code to the [True4K team](/contact/) for a check.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'I cannot find the player in the store', a: 'The catalogue varies by country and by model year. Ask us for another app that works on your set, or plug in a [Firestick](/installation/firestick/) as a quick alternative.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs use webOS and download apps from the LG Content Store. Add a player there and True4K plays without an extra box. The steps echo the ones for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) with an internet connection'],
    steps: [
      { title: 'Enter the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, which some models simply call Apps.' },
      { title: 'Install the player', body: 'Search for the player the team recommended, select Install and start it from the home bar once it is ready.' },
      { title: 'Register the TV or log in', body: 'When the app shows a MAC address or device key, register it on the player’s website together with your True4K playlist. If not, type the login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Fast sport looks jerky', a: 'Switch off TruMotion (motion smoothing) in the picture menu, and use a network cable if you can. The [4K requirements guide](/blog/iptv-4k-requirements/) explains why a wire helps.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, True4K runs inside an App Store player driven by the Siri Remote, which makes for a tidy living-room set-up. Other devices are covered in the [install hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current tvOS version'],
    steps: [
      { title: 'Open the App Store', body: 'From the home screen start the App Store and choose Search.' },
      { title: 'Get the player', body: 'Find the player the team suggested, press Get and open it when the download ends.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and choose Restart, or go to Settings → System → Restart. If that fails, delete and reinstall the app, and [tell us](/contact/) if it happens again.' },
    ],
  },
  mag: {
    intro:
      'A MAG box needs no app. It loads True4K from a portal that recognises the box by its MAC address. The team links your box to your plan and sends a [portal address](/support/getting-started/#login-types) for the settings menu.',
    requirements: ['A MAG box connected to the TV and the internet', 'The MAC address on the sticker under the box (usually starting with 00:1A:79)'],
    steps: [
      { title: 'Send the MAC address', body: 'Message the MAC address from the sticker to True4K [on WhatsApp](/contact/). We attach it to your plan and reply with the portal URL.' },
      { title: 'Open the portal settings', body: 'On the box go to Settings → System settings → Servers → Portals.' },
      { title: 'Fill in Portal 1', body: 'Name Portal 1 “True4K”, type the portal URL exactly as we sent it and confirm with OK.' },
      { title: 'Restart the box', body: 'Choose Restart portal or unplug the box for ten seconds. The True4K channel list appears as it boots.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” on start-up', a: 'Compare the MAC address you sent with the sticker one character at a time, check the portal URL for typing errors and restart. The [login types article](/support/getting-started/#login-types) explains portal logins.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, True4K travels with you on iPhone and iPad: the kitchen, the garden or a hotel abroad. At home it pairs well with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS version'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player the team suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: show it on the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Centre and pick Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Playback stops on mobile data', a: 'Open Settings → Mobile Data (Cellular) and let the player use data. Live TV consumes a lot, so prefer Wi-Fi when you can, and see the [4K requirements guide](/blog/iptv-4k-requirements/) for data figures.' },
    ],
  },
  android: {
    intro: 'Google Play has many IPTV players for Android phones and tablets, so True4K goes wherever you have a [steady connection](/blog/iptv-4k-requirements/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Install a player', body: 'Open Google Play, search for the player the team recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If your player supports Chromecast, tap the cast icon while a channel plays to send it to the TV.' },
    ],
    troubleshooting: [
      { q: 'Playback ends when the screen turns off', a: 'Go to Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC you can run a dedicated IPTV player from the Microsoft Store or open the playlist in a media player such as VLC. The [Mac guide](/installation/mac/) is almost identical.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Pick a player', body: 'Install the IPTV player the team named from the Microsoft Store, or download VLC from its official site.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as in the next step. In VLC choose Media → Open Network Stream, paste your [M3U link](/support/getting-started/#login-types) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC only plays one channel', a: 'Open View → Playlist (Ctrl + L) to list all channels and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac you can use a native player from the Mac App Store or open the playlist in VLC, the same way as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS version'],
    steps: [
      { title: 'Pick a player', body: 'Install the player the team recommended from the Mac App Store, or download VLC from its official site.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your True4K login. In VLC choose File → Open Network, paste your [M3U link](/support/getting-started/#login-types) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC open Window → Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS will not let me open the app', a: 'Apps from outside the App Store can need approval under System Settings → Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if you are unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player suits ${d.short}?`,
          a: 'Players change often, so the [True4K team](/contact/) names one that runs well on your model today. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Does my plan also cover ${d.short} and my other screens?`,
          a: 'Yes. Install the player on each device you own. The [number of screens in your plan](/pricing/) only sets how many can play together.',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
