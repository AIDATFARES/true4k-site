/** Marketing content blocks. Every claim in this file must stay accurate for True4K. */

/**
 * Content sections (homepage grid + /channels/).
 * No per-section channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'For the kids' },
  { id: 'world', label: 'International' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, league by league', text: 'Domestic competitions, continental cup nights and international weeks, with the kick-off time shown in the guide long before the first whistle.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NFL, NBA, NHL and MLB', text: 'League networks and one-game-per-channel packages, so tonight’s fixture is easy to spot even when ten others are on.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing, boxing and MMA', text: 'Grand prix weekends and fight cards are grouped on their own shelf and are quick to open once the broadcast starts.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'Films by genre', text: 'New releases next to old favourites, sorted into genre shelves inside the 200,000+ title VOD library, each title with a poster and a short synopsis.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series, season by season', text: 'Find the show, pick the season and press play. Begin at episode one or carry on where last night stopped.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A shelf for 4K titles', text: 'Ultra HD channels and films are collected in one spot, with Full HD alternatives close by for slower connections and older sets.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News all day long', text: 'National and world news channels, from the first morning bulletin to live coverage of breaking events.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'The big networks with their local stations, listed by city, each showing the current programme and the next one.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, food and music', text: 'Travel, cooking, nature, reality and music channels for the evenings when no big game is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Kids’ channels', text: 'Cartoons and children’s channels live in their own group, and most player apps can hide the adult shelves.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family movie afternoons', text: 'Animated features and family films on demand, ready for a slow Sunday on the sofa.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'TV from other countries', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, handy for homes that watch in two languages.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Select 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Prefer to test first? Request a [free trial](/free-trial/).', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Message us on WhatsApp', text: 'The button opens a chat with your order already written. Once payment is settled, your [Xtream, M3U or MAG login](/support/getting-started/) is sent in the same conversation.', href: '/order/', cta: 'Go to the order form' },
  { n: 3, title: 'Install a player and watch', text: 'Open the [guide for your device](/installation/), enter the login and the channel list appears. If anything is unclear, the team is online.', href: '/installation/', cta: 'Browse the setup guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

/**
 * Real player screenshots: app title bar cropped, upscaled to 1920px wide
 * and served without re-compression. Captions describe only what is visible;
 * the channels come from all over the world.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: '4K movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'tk-cap-01': [1920, 951],
  'tk-cap-02': [1920, 946],
  'tk-cap-03': [1920, 946],
  'tk-cap-04': [1920, 950],
  'tk-cap-05': [1920, 980],
  'tk-cap-06': [1920, 974],
  'tk-cap-07': [1920, 951],
  'tk-cap-08': [1920, 915],
  'tk-cap-09': [1920, 864],
  'tk-cap-10': [1920, 946],
  'tk-cap-11': [1920, 953],
  'tk-cap-12': [1920, 946],
  'tk-cap-13': [1920, 940],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

export const screens = [
  { id: 'anime-shelf', cat: 'vod', tag: 'Series', image: S('tk-cap-01'), title: 'A series shelf full of animated covers', text: 'A category of animated series shown as a wall of covers, with the list of genre folders running down the left side.' },
  { id: 'baseball-list', cat: 'sport', tag: 'Baseball', image: S('tk-cap-02'), title: 'Baseball games, one channel each', text: 'A long list of single-game channels beside a live baseball broadcast in the preview window.' },
  { id: 'sky-talk', cat: 'sport', tag: 'UK sport', image: S('tk-cap-03'), title: 'A UK sports group with a studio show', text: 'Numbered sports channels in a column, with a panel discussion playing in the preview next to them.' },
  { id: 'champions-replay', cat: 'sport', tag: 'Football', image: S('tk-cap-04'), title: 'Cup replays in a dedicated group', text: 'A list of replay channels for a European football competition, with a player in white running with the ball on screen.' },
  { id: 'abc-local', cat: 'live', tag: 'Local news', image: S('tk-cap-05'), title: 'Network stations listed by city', text: 'Local stations of an American network, each with its schedule line, and a news interview running in the player.' },
  { id: 'fox-local', cat: 'live', tag: 'Local TV', image: S('tk-cap-06'), title: 'Regional stations and a programme timeline', text: 'City stations of a US network with the timeline guide underneath, showing what comes after the current programme.' },
  { id: 'uk-football', cat: 'sport', tag: 'Football', image: S('tk-cap-07'), title: 'UK football channels with a match playing', text: 'A column of football channels with a game on the pitch visible in the live window.' },
  { id: 'originals', cat: 'vod', tag: 'Movies', image: S('tk-cap-08'), title: 'An originals folder with a film scene', text: 'A group of feature films by a streaming studio, each channel named by title, with a dramatic scene in the player.' },
  { id: 'spanish-tv', cat: 'live', tag: 'Spanish TV', image: S('tk-cap-09'), title: 'Spanish-language networks on air', text: 'National and regional Spanish channels in the list, and a presenter delivering a news segment in the preview.' },
  { id: 'nba-package', cat: 'sport', tag: 'Basketball', image: S('tk-cap-10'), title: 'A basketball package between games', text: 'League channels and summer-league fixtures in the list, with the end-of-game card of a finished broadcast on screen.' },
  { id: 'dutch-films', cat: 'vod', tag: 'Movies', image: S('tk-cap-11'), title: 'A Dutch film category with posters', text: 'Posters from a film category sorted by date added, with the group names on the left.' },
  { id: 'premium-events', cat: 'live', tag: 'Events', image: S('tk-cap-12'), title: 'Pay-per-view style event channels', text: 'A group of event channels with the current slot named in each row, and a sports feature in the preview.' },
  { id: 'series-247', cat: 'vod', tag: 'Series', image: S('tk-cap-13'), title: 'A 24/7 series group with a drama scene', text: 'Channels named after popular shows that play around the clock, and a dark drama scene in the live window.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: 'Up to 4K picture', text: 'Many channels and titles come in 4K Ultra HD, the rest in Full HD. What you see also depends on your TV and on [your internet speed](/blog/iptv-4k-requirements/).' },
  { icon: 'epg', title: 'A proper TV guide', text: 'The [EPG](/support/getting-started/#epg-guide) loads in supported apps, so you read the evening’s schedule rather than zapping through channels.' },
  { icon: 'devices', title: 'Works on what you own', text: 'Add a player app to a [device you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three ways to log in', text: 'Xtream Codes, an M3U playlist link or a MAG portal. The [login types article](/support/getting-started/#login-types) tells you which one suits which app.' },
  { icon: 'grid', title: 'Tidy channel groups', text: 'Sport, news, movies, kids and international TV are sorted by type and country, so the [line-up](/channels/) is simple to browse.' },
  { icon: 'screens', title: '1, 2 or 3 screens', text: 'Put the app on every device you like. The [screen count of your plan](/pricing/) is how many can play at the same moment.' },
  { icon: 'chat', title: 'Real people on WhatsApp', text: 'Message the [support team](/support/) at any hour. A person looks at your set-up and answers with a fix.' },
  { icon: 'gift', title: 'Try it before paying', text: 'Request a [free trial](/free-trial/) and see how the picture behaves on your own TV and connection.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial first', text: 'A [free trial](/free-trial/) lets you test True4K on your own screen before any money changes hands.' },
  { icon: 'plans', title: 'Clear prices', text: '[Every plan](/pricing/) shows its length, screens and cost per month. No contract, no hidden extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'When a technical fault blocks playback and support cannot fix it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Built for 3 regions', text: 'Made for viewers in the USA, Canada and Europe, with channels gathered from all over the world.' },
];
