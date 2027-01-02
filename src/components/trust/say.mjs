// The text of one entry from src/data/trust.mjs in the page language, with the product names filled in.
import { pick } from '../../i18n/pick.mjs';
import { site } from '../../site.config.mjs';

export const say = (entry, locale) =>
  pick(entry, locale).replaceAll('{{corecore}}', site.corecore.name).replaceAll('{{idpass}}', site.idpass.name).replaceAll('{{holding}}', site.holdingName);
