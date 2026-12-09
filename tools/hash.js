#!/usr/bin/env node
// Usage: node tools/hash.js "answer" ["another answer" ...]
// Prints the hash to paste into js/content.js -> TASKS[].answers
const SALT = 'CID-SP-2026';
function normalize(s) {
  return String(s).toLowerCase().replace(/ё/g, 'е').replace(/[^\p{L}\p{N}]/gu, '');
}
function cyrb53(str, seed = 0) {
  let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}
const hash = (a) => cyrb53(SALT + '|' + normalize(a));
if (require.main === module) {
  for (const a of process.argv.slice(2)) console.log(`'${hash(a)}', // ${normalize(a)}`);
}
module.exports = { hash, normalize };
