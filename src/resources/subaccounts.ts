import { Resource } from '../resource.js';

export class Subaccounts extends Resource {
  list()                                          { return this.client.request({ method: 'GET',  path: '/v1/subaccounts' }); }
  create(data: Record<string, unknown>)           { return this.client.request({ method: 'POST', path: '/v1/subaccounts', body: data }); }
  get(id: number)                                 { return this.client.request({ method: 'GET',  path: `/v1/subaccounts/${id}` }); }
  update(id: number, patch: Record<string, unknown>) {
    return this.client.request({ method: 'PUT', path: `/v1/subaccounts/${id}`, body: patch });
  }
  suspend(id: number, reason = '')                { return this.client.request({ method: 'POST', path: `/v1/subaccounts/${id}/suspend`, body: { reason } }); }
  unsuspend(id: number)                           { return this.client.request({ method: 'POST', path: `/v1/subaccounts/${id}/unsuspend` }); }
  delete(id: number)                              { return this.client.request({ method: 'DELETE', path: `/v1/subaccounts/${id}` }); }

  createToken(id: number, data: Record<string, unknown>) {
    return this.client.request({ method: 'POST', path: `/v1/subaccounts/${id}/tokens`, body: data });
  }
  listTokens(id: number)                          { return this.client.request({ method: 'GET',  path: `/v1/subaccounts/${id}/tokens` }); }
}
