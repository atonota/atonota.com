import { sales } from './sales.mjs';
import { finance } from './finance.mjs';
import { people } from './people.mjs';
import { work } from './work.mjs';
import { design } from './design.mjs';
import { data } from './data.mjs';
import { technology } from './technology.mjs';
import { industries } from './industries.mjs';

/** What each product does, for whom, and one workflow a visitor can walk through. One file per product area. */
export const flows = { ...sales, ...finance, ...people, ...work, ...design, ...data, ...technology, ...industries };
