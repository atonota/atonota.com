// One canonical key (`slug` in product-vision.json) joins the translated index to its scenario and related
// products. The address of a product is a word of its own in every language: src/data/product-slugs.mjs.
import visionSource from '../data/product-vision.json' with { type: 'json' };
import storySource from '../data/product-stories.json' with { type: 'json' };
import { LOCALE_CODES } from './registry.mjs';
import { withAmerican } from '../i18n/american.mjs';
import { productSlug } from '../data/product-slugs.mjs';

const vision = withAmerican(visionSource);
const stories = withAmerican(storySource);

export const groups = vision;
const idOf = slug => 'product-' + slug;
let number = 0;
export const products = groups.flatMap(group => group.items.map(item => {
  const { slug } = item;
  const story = stories[slug];
  if (!story) throw new Error('Missing product story for ' + slug);
  const related = story.related.map(idOf);
  const translations = Object.fromEntries(LOCALE_CODES.map(locale => {
    const { summary, scenario, platform, contactTitle } = story[locale] ?? {};
    if (![summary, scenario, platform, contactTitle].every(value => typeof value === 'string' && value.trim())) throw new Error('Incomplete product story for ' + slug + ' in ' + locale);
    return [locale, { title: item[locale], key: slug, slug: productSlug(slug, locale), status: 'published', summary, scenario, platform, contactTitle }];
  }));
  return {
    id: idOf(slug), type: 'product', topic: { group: group.id, number: ++number, related }, translations,
  };
}));
