// I Need Help flow — from the build brief "Aleph: I Need Help flow" (Dec 3, 2026).
// Every help screen answers, in order: who do I talk to, what do I do right now, what happens next.
// Text in [square brackets] is a fact Aleph has not confirmed yet: it ships with its brackets and is
// never filled in with a guess. "Just arrested" is the brief's copy word for word; the other five
// keep today's copy (from Figma "Website 2.0") until their new copy is written, and leave out any
// item that was still "pending confirmation from Aleph".

export const HOURS = '[Phone hours: Aleph to confirm]';
export const AFTER_HOURS = '[After hours: Aleph to confirm what happens]';
export const CALLBACK_TIME = '[within X hours: Aleph to confirm]';
export const CALLBACK_FROM = '[number: Aleph to confirm]';

// Screen 2: /i-need-help/ asks what is happening, arrest first
export const picker = {
  title: 'What is happening right now?',
  lede: 'Choose the closest one, or skip this and talk to us.',
  arrest: {
    title: 'Someone was just arrested',
    text: 'The first hours and days, before trial. For family, friends and the person themselves.',
  },
  rows: [
    { slug: 'loved-one', title: 'Someone I love is in prison', line: 'Visits, a rabbi, holidays, staying close' },
    { slug: 'family-support', title: 'My family is struggling', line: 'Help with food, rent and bills, counseling, support for children' },
    { slug: 'reentry', title: 'Someone is coming home', line: 'Housing, work and a plan for the months after release' },
    { slug: 'religious-advocacy', title: 'Their religious or medical needs are ignored', line: 'Kosher food, religious items, health care, transfers' },
    { slug: 'international', title: 'Someone is held in another country', line: 'Support across borders, for them and the family' },
  ],
  pro: { title: 'I am an attorney, chaplain or official', href: '/resources/' },
  notSure: { title: 'Not sure? That is fine.', text: 'and we will find the right person with you.' },
  promises: [
    ['Free.', 'Aleph does not charge for its help.'],
    ['Confidential.', 'What you tell us stays with the team helping you. [Aleph to confirm wording]'],
    ['For anyone.', 'Whatever your background or level of observance.'],
    ['No strings.', 'Our advocacy is never tied to donations.'],
  ],
};

// Screen 3: one template for all six situation pages. Blocks a page has no content for stay out.
// can[].program: the department page the item links to (slug in content/programs.js).
export const situations = [
  {
    slug: 'just-arrested',
    title: 'Someone you love was just arrested.',
    plainTitle: 'Someone was just arrested',
    lede: 'You do not have to work this out alone. Talk to a person at Aleph today. It is free and confidential, whatever your background.',
    image: '/img/need-help/loved-one-1.jpg',
    alt: 'Family members holding hands',
    size: [1019, 1543],
    gather: {
      intro: 'You do not need all of it. If it cannot wait, call first.',
      items: [
        'Their full name and date of birth',
        'Where they are being held: the jail or facility',
        'The booking or inmate number, if you have it',
        'Their lawyer’s name, or that they do not have one yet',
        'The next court date, if one is set',
      ],
    },
    can: [
      {
        title: 'Work alongside their lawyer.',
        body: 'When the person and their defense attorney ask us, our Alternative Sentencing team prepares a proposal asking the court for an alternative to a long prison term. [Aleph to confirm: how early to bring you in]',
        program: 'alternative-sentencing',
      },
      { title: 'Send a rabbi to see them.', body: 'A rabbi or chaplain can visit them where they are held, so they are not alone in there.' },
      {
        title: 'Kosher food and religious needs.',
        body: 'If they cannot get kosher food, tefillin or time to pray, our advocacy team takes it up with the facility.',
        program: 'advocacy',
      },
      {
        title: 'Support for you and the family.',
        body: 'Guidance through what comes next, and help with food, rent and bills if the arrest has left the family short.',
        program: 'family-services',
      },
    ],
    note: 'Aleph is not a law firm and does not represent anyone in court. If they do not have a lawyer yet, that comes first. [Aleph to confirm wording]',
    call: [
      ['You talk to a person.', 'Tell us what happened in your own words. There are no wrong questions.'],
      ['We bring in the right people.', 'Alternative Sentencing, a rabbi near the facility, Family Services: whoever this needs.'],
      ['Someone stays with you.', '[Aleph to confirm: one named contact who follows up, and how often]'],
    ],
    faq: [
      ['Does it cost anything?', 'No. Aleph’s help is free, and our advocacy is never tied to donations.'],
      ['Do we need to be religious?', 'No. Aleph helps whatever your background or level of observance.'],
      ['Will anyone else find out?', 'What you tell us stays with the team helping you. [Aleph to confirm wording]'],
      ['Can Aleph get them released?', 'Aleph does not represent anyone in court. We work alongside their lawyer, for example with an alternative sentencing proposal. [Aleph to confirm wording]'],
    ],
    programs: ['alternative-sentencing', 'advocacy'],
  },
  {
    slug: 'loved-one',
    title: 'Someone I love is in prison',
    plainTitle: 'Someone I love is in prison',
    lede: 'Having a loved one in prison can be challenging. Explore how Aleph may help you stay connected and find meaningful support during this time.',
    image: '/img/need-help/loved-one-2.jpg',
    alt: 'A person reading a prayer book, wrapped in a tallit',
    size: [1290, 1219],
    can: [
      { title: 'Family Connection', body: 'Find guidance and resources to help maintain meaningful connections with your loved one.', program: 'prison-programs' },
    ],
    programs: ['prison-programs', 'advocacy'],
  },
  {
    slug: 'family-support',
    title: 'My family is struggling',
    plainTitle: 'My family is struggling',
    lede: 'When a loved one is facing difficult circumstances, the whole family can feel the impact. Explore how Aleph may provide guidance, care, and support during challenging times.',
    image: '/img/need-help/family-explorer-angels.jpg',
    alt: 'Aleph volunteers sharing a meal and conversation with incarcerated men',
    size: [1944, 572],
    can: [
      { title: 'Aleph Angels Program', body: 'Explore compassionate support and assistance for families facing difficult circumstances.', program: 'emotional-support-programs' },
      { title: 'Family Guidance', body: 'Explore the Aleph Angels program and advocacy and guidance for families.', program: 'family-services' },
    ],
    call: [
      ['Tell us.', 'Share what your family is facing.'],
      ['We listen.', 'We learn about your situation.'],
      ['Find support.', 'We help identify the right resources.'],
    ],
    programs: ['family-services', 'emotional-support-programs'],
  },
  {
    slug: 'reentry',
    title: 'Someone is coming home',
    plainTitle: 'Someone is coming home',
    lede: 'Returning home after incarceration is a new beginning filled with challenges and opportunities. Explore how Aleph may help individuals and families prepare for a successful transition back into their communities.',
    image: '/img/need-help/reentry-1.jpg',
    alt: 'A father embracing his daughter',
    size: [1003, 1527],
    can: [
      { title: 'Release Preparation', body: 'Explore guidance and resources to help prepare for life after incarceration.', program: 'reentry-services' },
    ],
    programs: ['reentry-services'],
  },
  {
    slug: 'religious-advocacy',
    title: 'Their religious or medical needs are ignored',
    plainTitle: 'Religious or medical needs ignored',
    lede: 'Everyone deserves dignity, compassion, and the opportunity to have their needs heard. Explore how Aleph may provide religious and humanitarian advocacy for individuals facing challenging circumstances.',
    image: '/img/need-help/religious-advocacy-1.jpg',
    alt: 'A rabbi in conversation',
    size: [522, 790],
    can: [
      { title: 'Religious Rights Advocacy', body: 'Explore support for religious needs, accommodations, and freedom of religious practice.', program: 'advocacy' },
    ],
    programs: ['advocacy'],
  },
  {
    slug: 'international',
    title: 'Someone is held in another country',
    plainTitle: 'Someone is held in another country',
    lede: 'Having a loved one imprisoned abroad can bring uncertainty and unique challenges. Explore how Aleph may provide guidance, advocacy, and support for individuals and families navigating foreign prison systems.',
    image: '/img/need-help/international-1.jpg',
    alt: 'A man waiting at an airport',
    size: [522, 790],
    can: [
      { title: 'International Advocacy', body: 'Explore advocacy resources for individuals facing incarceration in foreign countries.', program: 'international-advocacy' },
    ],
    programs: ['international-advocacy', 'immigration-affairs'],
  },
];
