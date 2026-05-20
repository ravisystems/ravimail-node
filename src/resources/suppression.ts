import { Resource } from '../resource.js';

export type SuppressionReason = 'unsubscribed' | 'bounced' | 'invalid' | string;

export class Suppression extends Resource {
  list(filters: { reason?: SuppressionReason; limit?: number; offset?: number } = {}) {
    return this.client.request({ method: 'GET', path: '/v1/suppression', query: filters as Record<string, string | number> });
  }
  suppress(email: string, reason: SuppressionReason = '') {
    return this.client.request({ method: 'POST', path: '/v1/suppression', body: { email, reason } });
  }
  unsuppress(email: string) {
    return this.client.request({ method: 'DELETE', path: `/v1/suppression/${encodeURIComponent(email)}` });
  }
}
