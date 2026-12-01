// I Need Help — verbatim copy from Figma "Website 2.0" (section 873:5651), see figma-ref/need-help-copy.md.
// Typos flagged there are corrected here. `PENDING` marks text that does not exist in Figma yet
// and must be supplied by Aleph before launch.

export const PENDING = 'Details for this option are pending confirmation from Aleph.';

export const hub = {
  title: 'We’re here to help you find a way forward.',
  lede: 'Every situation is different. Find the guidance and support that fits your needs.',
  image: '/img/need-help/hero-photo.jpg',
  supportTitle: 'Find your support',
  supportCaption: 'Choose the situation that fits your needs.',
  band: {
    title: 'Not sure<br />where to begin?',
    strong: 'We can help you find the right direction.',
    text: 'Contact options pending verification and approval.',
    cta: 'Contact us',
    href: '/contact/',
  },
};

export const situations = [
  {
    slug: 'just-arrested',
    tab: 'Just arrested',
    title: 'Just Arrested<br />/ Pre-Trial',
    plainTitle: 'Just Arrested / Pre-Trial',
    head: 'split',
    intro:
      'If you or someone you love is facing arrest or pre-trial proceedings, explore how Aleph may be able to provide guidance and support.',
    images: ['/img/need-help/just-arrested-1.jpg', '/img/need-help/just-arrested-2.jpg'],
    alts: ['A long prison corridor lined with cell doors', 'A man sitting on a bunk reading legal papers'],
    items: [
      { icon: 'chat', title: 'Guidance &amp; initial support', body: 'Help understanding available resources and navigating the legal process.' },
      { icon: 'group', title: 'Connection to a chaplain', body: 'Connect with a chaplain for spiritual guidance and emotional support.' },
      { icon: 'book', title: 'Access to meaningful resources', body: 'Find helpful resources and practical support for your situation.' },
    ],
  },
  {
    slug: 'loved-one',
    tab: 'Loved One in Prison',
    title: 'Loved One<br />in Prison',
    plainTitle: 'Loved One in Prison',
    head: 'split',
    intro:
      'Having a loved one in prison can be challenging. Explore how Aleph may help you stay connected and find meaningful support during this time.',
    images: ['/img/need-help/loved-one-1.jpg', '/img/need-help/loved-one-2.jpg'],
    alts: ['Family members holding hands', 'A person reading a book'],
    items: [
      { icon: 'group', title: 'Family Connection', body: 'Find guidance and resources to help maintain meaningful connections with your loved one.' },
      { icon: 'book', title: 'Jewish &amp; Educational Resources', body: PENDING },
      { icon: 'chat', title: 'Visitation Support', body: PENDING },
    ],
  },
  {
    slug: 'family-support',
    tab: 'Family Support',
    title: 'Family Support',
    plainTitle: 'Family Support',
    head: 'stacked',
    intro:
      'When a loved one is facing difficult circumstances, the whole family can feel the impact. Explore how Aleph may provide guidance, care, and support during challenging times.',
    steps: [
      { n: '01', title: 'Tell Us', body: 'Share what your family is facing.' },
      { n: '02', title: 'We listen', body: 'We learn about your situation.' },
      { n: '03', title: 'Find support', body: 'We help identify the right resources.' },
    ],
    helpTitle: 'How Aleph Can Help',
    explorer: [
      {
        icon: 'leaf',
        title: 'Aleph Angels Program',
        body: 'Explore compassionate support and assistance for families facing difficult circumstances.',
        image: '/img/need-help/family-explorer-angels.jpg',
        alt: 'Aleph volunteers sharing a meal and conversation with incarcerated men',
      },
      {
        icon: 'group',
        title: 'Family Guidance',
        body: 'Explore the Aleph Angels program and advocacy and guidance for families.',
        tags: ['Aleph Angels', 'Advocacy &amp; guidance'],
        image: '/img/need-help/family-explorer-guidance.jpg',
        alt: '',
      },
      {
        icon: 'hand',
        title: 'Advocacy &amp; Support',
        body: PENDING,
        tags: ['Aleph Angels', 'Advocacy &amp; guidance'],
        image: '/img/need-help/family-explorer-guidance.jpg',
        alt: '',
      },
    ],
  },
  {
    slug: 'reentry',
    tab: 'Reentry &amp; Reintegration',
    title: 'Reentry &amp; Reintegration',
    plainTitle: 'Reentry & Reintegration',
    head: 'stacked',
    intro:
      'Returning home after incarceration is a new beginning filled with challenges and opportunities. Explore how Aleph may help individuals and families prepare for a successful transition back into their communities.',
    steps: [
      { n: '01', title: '6–4 months before release', body: 'Identify priorities, questions, and potential support needs.' },
      { n: '02', title: '3–2 months before release', body: 'Explore community resources and prepare for the transition.' },
      { n: '03', title: '1 month before release', body: 'Review personal goals, available support, and next steps.' },
      { n: '04', title: 'After release', body: 'Continue exploring resources and opportunities for reconnection.' },
    ],
    note: {
      title: 'Preparing for Reentry',
      body: 'An illustrative six-month planning journey. Specific activities and timelines require confirmation from Aleph.',
    },
    helpTitle: 'How Aleph Can Help',
    images: ['/img/need-help/reentry-1.jpg', '/img/need-help/reentry-2.jpg'],
    alts: ['A father embracing his daughter', 'A young man smiling outdoors with a backpack'],
    items: [
      { icon: 'spark', title: 'Release Preparation', body: 'Explore guidance and resources to help prepare for life after incarceration.' },
      { icon: 'group', title: 'Community Reintegration', body: PENDING },
      { icon: 'home', title: 'Family Reconnection', body: PENDING },
    ],
  },
  {
    slug: 'religious-advocacy',
    tab: 'Religious &amp; Humanitarian Advocacy',
    title: 'Religious &amp; Humanitarian Advocacy',
    plainTitle: 'Religious & Humanitarian Advocacy',
    head: 'stacked',
    intro:
      'Everyone deserves dignity, compassion, and the opportunity to have their needs heard. Explore how Aleph may provide religious and humanitarian advocacy for individuals facing challenging circumstances.',
    images: ['/img/need-help/religious-advocacy-1.jpg', '/img/need-help/religious-advocacy-2.jpg'],
    alts: ['A rabbi in conversation', 'Volunteers carrying boxes of supplies'],
    items: [
      { icon: 'book', title: 'Religious Rights Advocacy', body: 'Explore support for religious needs, accommodations, and freedom of religious practice.' },
      { icon: 'hand', title: 'Humanitarian Assistance', body: PENDING },
      { icon: 'chat', title: 'Clemency Support', body: PENDING },
    ],
  },
  {
    slug: 'international',
    tab: 'International &amp; Foreign Prisons',
    title: 'International &amp; Foreign Prisons',
    plainTitle: 'International & Foreign Prisons',
    head: 'stacked',
    intro:
      'Having a loved one imprisoned abroad can bring uncertainty and unique challenges. Explore how Aleph may provide guidance, advocacy, and support for individuals and families navigating foreign prison systems.',
    images: ['/img/need-help/international-1.jpg', '/img/need-help/international-2.jpg'],
    alts: ['A man waiting at an airport', 'A woman on a phone call'],
    items: [
      { icon: 'globe', title: 'International Advocacy', body: 'Explore advocacy resources for individuals facing incarceration in foreign countries.' },
      { icon: 'group', title: 'Family Guidance', body: PENDING },
      { icon: 'chat', title: 'Support Coordination', body: PENDING },
    ],
  },
];

// Request form (Figma drawer, version 2 + "How can we help", as proposed in the audit)
export const requestForm = {
  title: 'Request support',
  intro: 'Tell us how we can reach you and briefly describe your situation.',
  roles: ['The person needing support', 'A family member or loved one', 'Someone helping on their behalf'],
  submit: 'Submit request',
  privacy: 'Your information is handled with care and confidentiality.',
};
