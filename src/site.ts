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
    asOf: '19 December 2026',
    window: '1 July – 12 December 2026',
    viewsSinceJuly: '4.7M+', // 2.36M to 24 Oct + at least 0.32M (25 Oct – 12 Nov) + 2.00M (13 Nov – 12 Dec)
    viewersSinceJuly: '1.6M+', // to 24 Oct; a further 1.1M viewers in the 30 days to 12 Dec (overlap unknown)
    bestThirtyDays: '2.5M', // 19 Nov – 18 Dec 2026: 2,548,520 (dashboard screenshot 19 Dec) (was 2,002,380 for 13 Nov – 12 Dec)
    interactions: '390K+', // 179K to 24 Oct + 213.6K in 19 Nov – 18 Dec (reels 211K, posts 2.3K, stories 260; dashboard 19 Dec)
    interactionRate: '9%',
    newFollowers: '+7,400', // 2026 to date; 8,109 followers on 19 Dec
    topReel: '1.36M', // Christmas Book Flood (Jólabókaflóð) reel, 1,356,144 views on 13 Dec
    bestDay: '206K',
    daysOver50k: '11',
    women: '74%',
    core: '79%', // aged 25–54
    uk: '57%',
  },
};
