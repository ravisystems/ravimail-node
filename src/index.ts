export { Client } from './client.js';
export type { ClientOptions, RequestOptions, HttpMethod } from './client.js';
export {
  ApiError,
  AuthenticationError,
  ValidationError,
  RateLimitError,
} from './errors.js';
export { Resource } from './resource.js';

// Re-export resources for callers that want to type-check against them.
export { Me } from './resources/me.js';
export { Transactional } from './resources/transactional.js';
export { Contacts } from './resources/contacts.js';
export { Lists } from './resources/lists.js';
export { Templates } from './resources/templates.js';
export { Campaigns } from './resources/campaigns.js';
export { Domains } from './resources/domains.js';
export { Files } from './resources/files.js';
export { Webhooks } from './resources/webhooks.js';
export { Suppression } from './resources/suppression.js';
export { Analytics } from './resources/analytics.js';
export { Events } from './resources/events.js';
export { Verification } from './resources/verification.js';
export { Segments } from './resources/segments.js';
export { Exports } from './resources/exports.js';
export { InboundRoutes } from './resources/inboundRoutes.js';
export { Drips } from './resources/drips.js';
export { Subaccounts } from './resources/subaccounts.js';
export { Reputation } from './resources/reputation.js';
export { CustomFields } from './resources/customFields.js';
export { Reports } from './resources/reports.js';
export { Account } from './resources/account.js';
export { SmtpRelay } from './resources/smtpRelay.js';
