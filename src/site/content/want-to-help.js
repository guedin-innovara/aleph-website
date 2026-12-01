// I Want to Help — copy from Figma "Website 2.0" (Sponsor a specific Need / Directory_And_Cart_Split).
// Source: figma-ref/want-to-help-copy.md. Card categories are a proposal (Figma assigns none);
// all prices are Figma placeholders ($36) until Aleph supplies real amounts.

export const IMG = '/img/want-to-help/';

export const hero = {
  title: 'Your kindness can change someone’s story.',
  lede: 'There are many ways to make a difference. Find the opportunity to give, volunteer, or support a cause that matters to you.',
  cta: 'Donate now',
  image: `${IMG}hero-photo.jpg`,
};

// Blue band: current section + sibling sections (Figma section nav)
export const sections = [
  { slug: 'sponsor', label: 'Sponsor a specific Need', href: '/i-want-to-help/' },
  { slug: 'volunteer', label: 'Volunteer Opportunities', href: '/i-want-to-help/volunteer/' },
  { slug: 'partnerships', label: 'Corporate &amp; Foundation Partnerships', href: '/i-want-to-help/partnerships/' },
  { slug: 'calendar', label: 'Sponsor in Calendar', href: '/i-want-to-help/calendar/' },
];

export const categories = [
  { id: 'all', label: 'All Needs' },
  { id: 'religious', label: 'Religious' },
  { id: 'family', label: 'Family &amp; Reentry' },
  { id: 'education', label: 'Education' },
  { id: 'general', label: 'General Support' },
];

export const needs = [
  { id: 'tefillin', title: 'Tefillin', body: 'Help provide tefillin to those who need them.', price: 36, cat: 'religious', image: `${IMG}tefillin.jpg` },
  { id: 'camp', title: 'Camp', body: 'Support life-changing camp experience.', price: 36, cat: 'education', image: `${IMG}camp.jpg` },
  { id: 'family-aid', title: 'Family Aid', body: 'Provide essential support for families.', price: 36, cat: 'family', image: `${IMG}family-aid.jpg` },
  { id: 'education', title: 'Education', body: 'Support religious and educational programs.', price: 36, cat: 'education', image: `${IMG}education.jpg` },
  { id: 'reentry-support', title: 'Reentry Support', body: 'Help individuals rebuild their lives.', price: 36, cat: 'family', image: `${IMG}reentry-support.jpg` },
  { id: 'other-ways', title: 'Other Ways to Give', body: 'Support Aleph’s broader mission.', price: 36, cat: 'general', image: `${IMG}other-ways.jpg` },
];

export const cart = {
  title: 'Your Gift',
  empty: 'Your gift is empty. Add a need to start giving.',
  total: 'Total Gift',
  checkout: 'Continue to Checkout',
  // Seasonal drive card: shown only while a campaign is live (spec: drives surface via pop-up/campaign template).
  campaign: {
    active: false,
    title: 'Looking for a specific campaign?',
    body: 'Support our current seasonal drive and make an immediate impact.',
    cta: 'View Current Campaign',
    href: '/i-want-to-help/campaign/',
  },
};

export const donateBand = {
  eyebrow: 'Give in your own way',
  title: 'Make a<br />Donation',
  body: 'Direct and meaningful way to support Aleph’s work around the world.',
  cta: 'Donate now',
  items: [
    { title: 'Sponsor a specific Need', body: 'Support meaningful needs through targeted contributions to Aleph’s programs.', href: '/i-want-to-help/' },
    { title: 'Volunteer Opportunities', body: 'Make a difference by sharing your time, skills, and compassion.', href: '/i-want-to-help/volunteer/' },
    { title: 'Corporate &amp; Foundation Partnerships', body: 'Partner with Aleph to create meaningful and lasting impact.', href: '/i-want-to-help/partnerships/' },
    { title: 'Sponsor in Calendar', body: 'Honor a special date or promote your business through sponsorship.', href: '/i-want-to-help/calendar/' },
  ],
};

export const volunteer = {
  title: 'Ways to get involved',
  intro: 'Discover volunteer opportunities that bring encouragement, connection, and practical support to those we serve.',
  images: [`${IMG}volunteer-1.jpg`, `${IMG}volunteer-2.jpg`],
  alts: ['Hands joined in support', 'A person reading a book'],
  items: [
    { icon: 'chat', title: 'Pen Pal Program', body: 'Offer encouragement and friendship through meaningful correspondence.', value: 'pen-pal' },
    { icon: 'group', title: 'Visitation Support', body: 'Details for this option are pending confirmation from Aleph.', value: 'visitation' },
    { icon: 'box', title: 'Other Opportunities', body: 'Details for this option are pending confirmation from Aleph.', value: 'other' },
  ],
  cta: 'Request support',
  // Aleph's live volunteer application (Salesforce). The drawer form below stays unused until the
  // site's own form is connected to an endpoint.
  applyUrl: 'https://forms.aleph-institute.org/volunteer',
  form: {
    title: 'Let’s Make a Difference Together.',
    intro: 'Tell us a little about yourself and how you’d like to get involved.',
    selectLabel: 'I’m Interested In',
    submit: 'Submit request',
    privacy: 'Your information is handled with care and confidentiality.',
  },
};
