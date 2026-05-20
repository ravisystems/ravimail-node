import { Resource } from '../resource.js';

export class InboundRoutes extends Resource {
  list()                                          { return this.client.request({ method: 'GET',    path: '/v1/inbound/routes' }); }
  create(data: Record<string, unknown>)           { return this.client.request({ method: 'POST',   path: '/v1/inbound/routes', body: data }); }
  get(id: number)                                 { return this.client.request({ method: 'GET',    path: `/v1/inbound/routes/${id}` }); }
  update(id: number, patch: Record<string, unknown>) {
    return this.client.request({ method: 'PUT', path: `/v1/inbound/routes/${id}`, body: patch });
  }
  delete(id: number)                              { return this.client.request({ method: 'DELETE', path: `/v1/inbound/routes/${id}` }); }
}
