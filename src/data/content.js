/** Marketing content blocks. Every claim here must stay accurate for NobIPTV. */

export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football from many leagues', text: 'League matches, cup nights and international breaks, with kick-off times visible in the guide well before the whistle.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NBA, NHL, MLB and NFL', text: 'Sports networks plus single-game channels, so one fixture stays easy to find even when a dozen start at once.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sport', text: 'Race weekends with onboard cameras, boxing cards and MMA events are grouped together for the days they air.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A deep film library', text: 'New releases, classics and genre shelves among 200,000+ VOD titles, each with artwork, a rating and a short synopsis.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series, season by season', text: 'Shows are split into seasons and episodes, so you can begin at the pilot or pick up where you stopped yesterday.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A 4K corner', text: 'Ultra HD channels and titles share one area, with Full HD copies close by for slower lines and older screens.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News all day long', text: 'National and international channels on air around the clock, from the first bulletin to breaking coverage.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Big networks and their local affiliates listed by city, each showing what is on now and what comes next.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentary, music and lifestyle', text: 'Travel, cooking, reality, nature and music channels for the evenings without a big match.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Children’s channels', text: 'Cartoons and kids’ programming have their own groups, and many player apps let you lock them away from adult sections.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family film night', text: 'Animated features and family-friendly films in the VOD library for a lazy Sunday on the sofa.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Television from far away', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, useful when a household watches in two languages.' },
];

export const steps = [
  { n: 1, title: 'Pick a plan', text: 'Choose 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Want to test first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'Compare plans' },
  { n: 2, title: 'Confirm in WhatsApp', text: 'Your choice opens as a ready-written message. When payment is settled, your [login details](/support/getting-started/#login-details) come back in the same chat.', href: '/order/', cta: 'Go to the order form' },
  { n: 3, title: 'Install and press play', text: 'Open the [guide for your device](/installation/), enter the login and the channel list loads. The team is there if anything sticks.', href: '/installation/', cta: 'Find your guide' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

export const screenFilters = [{ id: 'all', label: 'All' }];

const S = (name) => `/images/player/${name}.webp`;

const SIZE = {
  'nob-01': [1920, 952], 'nob-02': [1920, 951], 'nob-03': [1920, 951], 'nob-04': [1920, 951], 'nob-05': [1920, 946],
  'nob-06': [1920, 946], 'nob-08': [1920, 950], 'nob-09': [1920, 946], 'nob-10': [1920, 946], 'nob-11': [1920, 952],
  'nob-12': [1920, 950], 'nob-13': [1920, 918], 'nob-14': [1920, 980], 'nob-16': [1920, 968], 'nob-17': [1920, 974],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures. Captions say only what is visible; channels come from all over the world. */
export const screens = [
  { id: 'ucl-replay', tag: 'Football', image: S('nob-12'), title: 'Club football replays', text: 'A replay channel with a match running and the replay group listed on the side.' },
  { id: 'series-4k', tag: '4K series', image: S('nob-01'), title: 'Ultra HD series shelf', text: 'Poster tiles for a 4K series category with year and rating, next to the series group list.' },
  { id: 'nba', tag: 'Basketball', image: S('nob-05'), title: 'A channel for every NBA game', text: 'Basketball channels named by fixture, the player window showing a full-time screen.' },
  { id: 'hockey', tag: 'Hockey', image: S('nob-16'), title: 'Ice hockey with the timeline', text: 'A live game in the player, a sports group at the left and the time guide across the bottom.' },
  { id: 'anime', tag: 'Anime', image: S('nob-02'), title: 'The anime section', text: 'A grid of anime posters mixing long-running shows and fresh seasons.' },
  { id: 'cfb', tag: 'Football', image: S('nob-04'), title: 'Saturday college football', text: 'A game under way on a sports network, with the other matchups in the same group.' },
  { id: 'mlb', tag: 'Baseball', image: S('nob-06'), title: 'Baseball game by game', text: 'A baseball package giving each game its own channel, a batter waiting at the plate.' },
  { id: 'f1', tag: 'Motorsport', image: S('nob-10'), title: 'Race weekend coverage', text: 'A motorsport group in several languages, here showing a paddock interview.' },
  { id: 'disney', tag: 'Family', image: S('nob-03'), title: 'Family and animated shows', text: 'A family series category sorted by date added, live action and animation side by side.' },
  { id: 'vip', tag: 'Sports TV', image: S('nob-09'), title: 'Numbered sports channels', text: 'A premium sports package listed channel by channel, a studio show on air.' },
  { id: 'ucl-replay-2', tag: 'Football', image: S('nob-11'), title: 'An evening match replay', text: 'Another replay channel, this one with the scoreline in the corner of the picture.' },
  { id: 'news-us', tag: 'News', image: S('nob-17'), title: 'US local news stations', text: 'A local-news category with stations by city and the current programme at the right.' },
  { id: 'drama', tag: 'Premium', image: S('nob-13'), title: 'Premium drama group', text: 'A premium entertainment group with a period drama playing in the preview.' },
  { id: 'morning', tag: 'Networks', image: S('nob-14'), title: 'Network affiliates by city', text: 'Local stations of a big network, a morning show on screen and the guide showing what follows.' },
  { id: 'world-news', tag: 'World news', image: S('nob-08'), title: 'International news channels', text: 'A news category of round-the-clock channels with the current programme beside the picture.' },
];

/** Movie and series posters for the sliding strip (files in /images/posters). */
export const posterList = Array.from({ length: 24 }, (_, i) => `p${String(i + 1).padStart(2, "0")}`);

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: 'Sharp 4K where it exists', text: 'Many channels and titles stream in 4K and the rest in Full HD. What you see also depends on your device and [your internet speed](/blog/stop-iptv-buffering/).' },
  { icon: 'epg', title: 'A guide that fills in', text: 'The [EPG](/support/troubleshooting/#blank-guide) loads in supported apps, so tonight’s schedule is one scroll away.' },
  { icon: 'devices', title: 'No new hardware', text: 'Add a player app to a [device you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three ways to log in', text: 'Xtream Codes, an M3U link or a MAG portal. The [getting started help](/support/getting-started/#login-details) shows which suits your app.' },
  { icon: 'grid', title: 'Sorted channel groups', text: 'Sport, news, movies, kids and world TV are arranged by type and country, which keeps the [line-up](/channels/) easy to scan.' },
  { icon: 'screens', title: '1, 2 or 3 screens', text: 'Install the app wherever you like. The [screen count of your plan](/pricing/) limits how many play at the same moment.' },
  { icon: 'chat', title: 'Real people on chat', text: 'Message the [support team](/support/) at any hour and a person, not a script, looks at your setup.' },
  { icon: 'gift', title: 'Test before paying', text: 'Request a [free trial](/free-trial/) and judge the picture on your own TV and connection.' },
];

/** Short reassurances shown near the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial first', text: 'Try NobIPTV on your own screen with a [free trial](/free-trial/) before any money changes hands.' },
  { icon: 'plans', title: 'Prices without tricks', text: '[Each plan](/pricing/) shows its total, its length and its screens. No contract and no surprise extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault blocks playback and support cannot fix it, the [refund policy](/refund-policy/) covers you for 5 days.' },
  { icon: 'globe', title: 'Made for three regions', text: 'Built for viewers in the USA, Canada and Europe, with channels from every corner of the world.' },
];
