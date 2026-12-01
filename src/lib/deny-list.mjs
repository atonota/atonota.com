// White label guard (owner's order, 1 December 2026): the names of the software, vendors and
// hosting providers the products are built or run on must never reach a visitor or a crawler.
// The repository is public, so only SHA-256 hashes of the lowercase terms (and their usual
// variants) are stored here; the clear list stays outside the repository.
// A word matches when its hash is in a list. Words are split on everything that is not a letter
// or a digit, and also kept whole with "-" and "_", so compound names are caught too.
import { createHash } from 'node:crypto';

/** Stack, vendor, hosting and repository names: banned everywhere. */
export const CORE = new Set([
  '88ccab686a7b6a5c5615cf91f96036853635b6a7c3bc29521dd1622f882af9e0',
  '8d8d62adcb814af2fe1223b9b68274ca9d5cee76522d14588b93f43189741150',
  '9ad0884adda0b06bda82ab0f9519489d989ea43c02ae442f955fe0df8ff1924e',
  '294aa8d75483b8331e3ba6a7f24aea15202747f36de65197e7bc6194880b2558',
  'd63f4a0cdaab52726d1ce895e4ac8c3507049e617b0a97d0a0af508bdad34a8d',
  '4b57195e8504cbd5cefa658a8ec2740c9723723e91fd0bf0805b35e4e38b1d26',
  'e08f4c9c36148019458d78d4baa84cbfa4beeb6e36be36c96f74c8655723b1ba',
  'a478b4566be5cb007a5d8ae532c7eeac2cd3be26ad639a65c1dd11b3bf95c51b',
  'a942b37ccfaf5a813b1432caa209a43b9d144e47ad0de1549c289c253e556cd5',
  '34fb46c847bb9df96e5205a39d382f648a6e8dce1e014cd85b4ca6a88d88ed03',
  '424e9661130eeeb05edccfd89125d903eafd4e9f9cdf6d0b88fff6b51df92a69',
  'f24fd3749c1368328e2b149bec149cb6795619f244c5b584e844961215dadd16',
  '670d47ccb9a6cdef180e87d03ef6a3b783c771ecac19fb76c3ba5551ab369da8',
  '4abdd086cac36e8f0519f5fc5ff8d7e9bbe861bbc747ead311a6331bf2271b3f',
  'e5a37947f5575d70304e584afb408cb2289857f8d2220deb18a148ad68753292',
  '7294effdece7f155114e6cb0ea2acd5243138c46e5f90b67618ae43db4daf0a0',
  'eba5e5d27f5165d408b8e25db5d1e798fa0843273ef84f99f9eb5706c52d492d',
  '716ca887917f17db1cc408b6bb12a25e8ba36bc3dfedd17af1dd92489542aa52',
  'b6a8709d70c1ddcede977e9bce5f4f6293ffa61a02cd8759fe9344eaef4bcb72',
  '6cd9474c7305e6a22d93f1df50f8f05312cf6e3d93c55a0708b4257b062e8e3d',
]);

/** AI vendor and crawler names: allowed only where crawlers are named (robots.txt, ai.txt). */
export const AI = new Set([
  'c857d09db23e6822e3600bc06ad8d58f92ed62bc8efd81c753f77048662cb97d',
  '79dc3b06bcce5bd682b17bfe0ffc59ed4ad319d9c5e633198674266c9adaaf34',
  'c70eca6b0f88f44d81a41311647e50fda1ac454ec04ffd442b0eb4743a993131',
  '561241e9a2171da4b0f14e674483fa0241b391c9b874db2755b08d846d292b54',
  '60965168ce762e949600281ba6d01fee136e5b6e8257b1f216f9025ed324474c',
  '053ea4804ef1bb33d4a3d6fb024a614b6d257cebc2bc7cd915da9c9522f37ffc',
  '6165b860e1132185e587a90a850c4a78e5407733c183079fb9bfb6be0c27b942',
  '7d3194f79e645c42e4396dda38be04766810ec6a00d00aced3ffc2a0a1f1a9ef',
  '5d72436256ada53828b51895a94bb8489e9f1ac4fe937a8024ef1594e7045ff6',
  '57de4cf40144bdf7d00010f2f5557a7d642c2b9705309bfade167dd313e2ca93',
]);

/** Files that must name AI crawlers to block them. Paths relative to the scanned root. */
export const CRAWLER_FILES = new Set(['robots.txt', 'ai.txt', 'src/lib/crawlers.mjs']);

const hash = (word) => createHash('sha256').update(word).digest('hex');

/** Every candidate word of a text, lowercase: plain words and words joined by "-" or "_". */
export function words(text) {
  const lower = String(text).toLowerCase();
  const out = new Set();
  for (const w of lower.split(/[^\p{L}\p{N}]+/u)) if (w) out.add(w);
  for (const w of lower.split(/[^\p{L}\p{N}_-]+/u)) if (w) out.add(w.replace(/^[-_]+|[-_]+$/g, ''));
  return out;
}

/** Hashes of the banned words in a text (no clear names in the result either). */
export function deniedIn(text, { allowAi = false } = {}) {
  const hits = new Set();
  for (const w of words(text)) {
    const h = hash(w);
    if (CORE.has(h) || (!allowAi && AI.has(h))) hits.add(h.slice(0, 12));
  }
  return [...hits];
}
