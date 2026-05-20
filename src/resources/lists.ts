import { Resource } from '../resource.js';

export class Lists extends Resource {
  list(filters: Record<string, string | number> = {}) {
    return this.client.request({ method: 'GET', path: '/v1/lists', query: filters });
  }
  create(data: { name: string; description?: string }) {
    return this.client.request({ method: 'POST', path: '/v1/lists', body: data });
  }
  get(id: number) {
    return this.client.request({ method: 'GET', path: `/v1/lists/${id}` });
  }
  update(id: number, patch: Record<string, unknown>) {
    return this.client.request({ method: 'PUT', path: `/v1/lists/${id}`, body: patch });
  }
  delete(id: number) {
    return this.client.request({ method: 'DELETE', path: `/v1/lists/${id}` });
  }
}
