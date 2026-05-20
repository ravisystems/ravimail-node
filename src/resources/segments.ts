import { Resource } from '../resource.js';

export class Segments extends Resource {
  list()                                      { return this.client.request({ method: 'GET',    path: '/v1/segments' }); }
  create(data: Record<string, unknown>)       { return this.client.request({ method: 'POST',   path: '/v1/segments', body: data }); }
  get(id: number)                             { return this.client.request({ method: 'GET',    path: `/v1/segments/${id}` }); }
  update(id: number, patch: Record<string, unknown>) {
    return this.client.request({ method: 'PUT', path: `/v1/segments/${id}`, body: patch });
  }
  delete(id: number)                          { return this.client.request({ method: 'DELETE', path: `/v1/segments/${id}` }); }
  compute(id: number, preview = false) {
    return this.client.request({ method: 'GET', path: `/v1/segments/${id}/compute`, query: preview ? { preview: '1' } : undefined });
  }
}
