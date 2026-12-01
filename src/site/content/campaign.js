// Current seasonal campaign (template F). From aleph-institute.org/chanukah (checked Dec 1, 2026).
// Gifts are chosen and paid on Aleph's live campaign form (giveUrl) until the site has its own
// checkout. To end the campaign, set cart.campaign.active = false in content/want-to-help.js.
export const CAMPAIGN = {
  name: 'Unwrapping Hope',
  season: 'Chanukah 2026',
  title: 'Light up a child’s Chanukah.',
  lede: 'For children with a parent in prison, the holidays can be a hard reminder of who isn’t there. This Chanukah, Unwrapping Hope will bring a personal gift to more than 500 children.',
  why: 'Each gift is more than something to unwrap. It’s a reminder that someone is thinking of them, that they are loved, and that they haven’t been forgotten.',
  children: '500+',
  giveUrl: 'https://aleph-institute.org/chanukah',
  tiers: [
    { price: 36, gifts: ['Remote control car', 'Board games', 'Art supplies', 'Lego set', 'Puzzles', 'Dolls'] },
    { price: 72, gifts: ['Book series', 'Magna-Tiles', 'Drone', 'Baking kit', 'Sports equipment', 'Initial necklace'] },
    { price: 180, gifts: ['Family gift package', 'Chanukah party in a box'] },
  ],
};
