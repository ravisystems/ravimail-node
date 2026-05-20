import { Resource } from '../resource.js';

export class Me extends Resource {
  get() {
    return this.client.request<{ data: unknown }>({ method: 'GET', path: '/v1/me' });
  }
}
