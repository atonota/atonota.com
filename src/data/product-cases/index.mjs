// The plain story around each product example: situation, options, results and reason.
// The figures come from src/components/ProductLabExamples.ts. tests/product-cases.test.mjs keeps both in step.
// American English is derived from 'en-GB' (see src/i18n/american.mjs).
import { sales } from './sales.mjs'
import { finance } from './finance.mjs'
import { people } from './people.mjs'
import { work } from './work.mjs'
import { design } from './design.mjs'
import { data } from './data.mjs'
import { technology } from './technology.mjs'
import { industries } from './industries.mjs'

export const cases = { ...sales, ...finance, ...people, ...work, ...design, ...data, ...technology, ...industries }
