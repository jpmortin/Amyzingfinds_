// One place for the facts that appear across the site. Edit here, not in the pages.
export const site = {
  name: 'Amyzing Finds',
  tagline: 'Finds worth the trip.',
  description:
    'Amy shares the restaurants, cafés, hotels and days out across Leeds, Yorkshire and beyond that are worth leaving the house for.',
  instagram: '@amyzingfinds_',
  instagramUrl: 'https://www.instagram.com/amyzingfinds_/',
  email: 'a.e.brawn@hotmail.co.uk', // swap for hello@amyzingfinds.co.uk once the domain is set up
  // Enquiry form endpoint. Create a free form at formspree.io and paste its endpoint here.
  formEndpoint: 'https://formspree.io/f/YOUR_FORM_ID',

  // Headline figures shown on the home page and Work With Me. Update monthly.
  // Stitched from the dated exports in D:\amyzingfinds_ data (1 Jan – 24 Oct 2026). Update after each export.
  // 13 Dec 2026: updated from dashboard screenshots (30 days to 12 Dec), not a full export.
  // Figures marked "+" are floors: the stitched total to 24 Oct plus the newer dashboard windows.
  // Restitch from a full export (daily data 25 Oct onwards) to replace them with exact totals.
  stats: {
    asOf: '23 December 2026',
    window: '1 July – 22 December 2026',
    viewsSinceJuly: '5.9M+', // 2.36M to 24 Oct + about 0.49M (25 Oct – 22 Nov, from the dashboard's previous-period comparison) + 3.10M (23 Nov – 22 Dec)
    viewersSinceJuly: '1.6M+', // to 24 Oct; a further 1.1M viewers in the 30 days to 12 Dec (overlap unknown)
    bestThirtyDays: '3.1M', // 23 Nov – 22 Dec 2026: 3,104,965 (dashboard screenshot 23 Dec)
    interactions: '390K+', // 179K to 24 Oct + 213.6K in 19 Nov – 18 Dec (reels 211K, posts 2.3K, stories 260; dashboard 19 Dec)
    interactionRate: '9%',
    newFollowers: '+8,000', // 2026 to date; 8,716 followers on 23 Dec
    topReel: '1.36M', // Christmas Book Flood (Jólabókaflóð) reel, 1,356,144 views on 13 Dec
    bestDay: '206K',
    daysOver50k: '11',
    women: '74%',
    core: '79%', // aged 25–54
    uk: '57%',
  },
};
