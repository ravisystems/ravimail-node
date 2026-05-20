import { Resource } from '../resource.js';

export class SmtpRelay extends Resource {
  info() {
    return this.client.request({ method: 'GET', path: '/v1/smtp/info' });
  }
  log(filters: Record<string, string | number> = {}) {
    return this.client.request({ method: 'GET', path: '/v1/smtp/log', query: filters });
  }
}
