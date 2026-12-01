// Form definitions. Labels, hints, options and errors live in the message files under "form".
// A field with `intents` is shown only for those contact intents.
// Choices are radio groups in the HTML (they work without JavaScript); with JavaScript a branded
// select-only combobox (WAI-ARIA APG pattern) takes their place and sets the same radio.
import { CONTACT_INTENTS } from './registry.mjs';

export const FORMS = {
  contact: {
    fields: [
      { name: 'intent', type: 'choice', options: CONTACT_INTENTS, required: true, initialFromQuery: 'intent', defaultValue: 'general' },
      { name: 'name', type: 'text', autocomplete: 'name', required: true },
      { name: 'email', type: 'email', autocomplete: 'email', required: true },
      { name: 'organisation', type: 'text', autocomplete: 'organization' },
      { name: 'investor_type', type: 'choice', options: ['private', 'family_office', 'institutional', 'shareholder'], intents: ['investor'], required: true, defaultValue: 'private' },
      { name: 'venture', type: 'text', intents: ['founder'], required: true },
      { name: 'website', type: 'url', autocomplete: 'url', intents: ['founder'] },
      { name: 'stage', type: 'choice', options: ['idea', 'product', 'revenue', 'growth'], intents: ['founder'], required: true, defaultValue: 'product' },
      { name: 'publication', type: 'text', intents: ['press'], required: true },
      { name: 'deadline', type: 'text', intents: ['press'] },
      { name: 'partner_type', type: 'choice', options: ['co_investor', 'technology', 'research', 'advisor'], intents: ['partnership'], required: true, defaultValue: 'co_investor' },
      { name: 'message', type: 'textarea', required: true },
      { name: 'privacy', type: 'consent', required: true },
    ],
    context: ['company_id', 'report_id'],
  },
  application: {
    fields: [
      { name: 'name', type: 'text', autocomplete: 'name', required: true },
      { name: 'email', type: 'email', autocomplete: 'email', required: true },
      { name: 'profile', type: 'url', autocomplete: 'url' },
      { name: 'start', type: 'choice', options: ['now', 'three', 'six', 'later'], required: true, defaultValue: 'three' },
      { name: 'message', type: 'textarea', required: true },
      { name: 'privacy', type: 'consent', required: true },
    ],
    context: ['job_id'],
  },
};
