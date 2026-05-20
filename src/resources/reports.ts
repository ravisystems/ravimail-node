import { Resource } from '../resource.js';

export class Reports extends Resource {
  list()                                          { return this.client.request({ method: 'GET',    path: '/v1/reports' }); }
  create(data: Record<string, unknown>)           { return this.client.request({ method: 'POST',   path: '/v1/reports', body: data }); }
  get(id: number)                                 { return this.client.request({ method: 'GET',    path: `/v1/reports/${id}` }); }
  update(id: number, patch: Record<string, unknown>) {
    return this.client.request({ method: 'PUT', path: `/v1/reports/${id}`, body: patch });
  }
  delete(id: number)                              { return this.client.request({ method: 'DELETE', path: `/v1/reports/${id}` }); }
}
