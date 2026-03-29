const ADJECTIVES = ['Stealthy', 'Tactical', 'Alert', 'Watchful', 'Brave'];
const NOUNS = ['Slug', 'Banana'];

export const generateNickname = () => {
  const adj = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
  const noun = NOUNS[Math.floor(Math.random() * NOUNS.length)];
  const pin = Math.floor(1000 + Math.random() * 9000); // e.g., 4829
  return `${adj} ${noun} #${pin}`;
};