import { Resource } from '../resource.js';

export class Exports extends Resource {
  list() {
    return this.client.request({ method: 'GET', path: '/v1/exports' });
  }
  create(type: string, filters: Record<string, unknown> = {}) {
    return this.client.request({ method: 'POST', path: '/v1/exports', body: { type, filters } });
  }
  get(id: number) {
    return this.client.request({ method: 'GET', path: `/v1/exports/${id}` });
  }
}
