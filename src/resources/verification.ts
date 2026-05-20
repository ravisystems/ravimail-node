import { Resource } from '../resource.js';

export class Verification extends Resource {
  email(emailAddress: string, refresh = false) {
    const q: Record<string, string> = { email: emailAddress };
    if (refresh) q.refresh = '1';
    return this.client.request({ method: 'GET', path: '/v1/verify/email', query: q });
  }
  batch(emails: string[]) {
    return this.client.request({ method: 'POST', path: '/v1/verify/batch', body: { emails } });
  }
}
