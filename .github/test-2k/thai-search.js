import lunr from 'lunr';

// Search: lunr keeps only a-z, 0-9 and _ at the ends of a word, so no Thai word was found. Now the letters of every language stay.
// Thai has no spaces between words: each word inside a Thai phrase, and the up to four words that start there, can be found too.
const thaiWords = new Intl.Segmenter('th', {granularity: 'word'});
lunr.trimmer = (token) => {
  const lead = /^[^\p{L}\p{M}\p{N}_]*/u.exec(token.toString())[0].length;
  token.update((word) => word.slice(lead).replace(/[^\p{L}\p{M}\p{N}_]+$/u, ''));
  const text = token.toString();
  if (!/[\u0e00-\u0e7f]/.test(text)) return token;
  const words = [...thaiWords.segment(text)].filter((w) => w.isWordLike), found = new Map([[text, 0]]);
  words.forEach((w, i) => [1, 4].forEach((n) => {
    const last = words[Math.min(i + n, words.length) - 1], part = text.slice(w.index, last.index + last.segment.length);
    if (part.length > 1 && !found.has(part)) found.set(part, w.index);
  }));
  const start = (token.metadata.position ?? [0])[0] + lead;
  return [...found].map(([part, at]) => new lunr.Token(part, {...token.metadata, position: [start + at, part.length]}));
};
lunr.Pipeline.registerFunction(lunr.trimmer, 'trimmer');