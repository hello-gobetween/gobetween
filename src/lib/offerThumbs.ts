export const offerThumbs = {
  searchlight: {
    src: '/images/06_Searchlight_Hero.jpg',
    alt: 'Illustration of a business owner studying a local street map through a magnifying glass.',
    tone: 'searchlight' as const,
    focus: '14% 40%',
  },
  roundup: {
    src: '/images/08_Round_Up.jpg',
    alt: 'Illustration of a business owner holding a freshly printed page beside a smiling vintage computer.',
    tone: 'roundup' as const,
    focus: '62% 38%',
  },
  guide: {
    src: '/images/07_Guide_Hero_Big_Shifts.jpg',
    alt: 'Illustration of a business owner smiling at a rotary phone and a smartphone beside a vintage computer.',
    tone: 'guide' as const,
    focus: '30% 40%',
  },
  review: {
    src: '/images/06_Searchlight_Hero.jpg',
    alt: 'Illustration of a business owner checking a local map, used for the website and visibility review.',
    tone: 'review' as const,
    focus: '78% 62%',
  },
  refresh: {
    src: '/images/01_Order_Pad.jpg',
    alt: 'Illustration of a tradesperson with an order pad beside a smiling vintage computer.',
    tone: 'refresh' as const,
    focus: '32% 40%',
  },
  assistant: {
    src: '/images/04_Till_Receipt.jpg',
    alt: 'Illustration of a business owner checking a long till receipt beside a vintage computer.',
    tone: 'assistant' as const,
    focus: '34% 38%',
  },
  care: {
    src: '/images/03_Espresso_Cup.jpg',
    alt: 'Illustration of a cafe owner with an espresso cup beside a smiling vintage computer.',
    tone: 'care' as const,
    focus: '30% 40%',
  },
};

export const pricingThumbs = [
  offerThumbs.searchlight,
  offerThumbs.review,
  offerThumbs.refresh,
  offerThumbs.assistant,
  offerThumbs.care,
];
