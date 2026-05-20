import { Resource } from '../resource.js';

export class CustomFields extends Resource {
  list()                                  { return this.client.request({ method: 'GET',    path: '/v1/custom-fields' }); }
  create(data: Record<string, unknown>)   { return this.client.request({ method: 'POST',   path: '/v1/custom-fields', body: data }); }
  delete(id: number)                      { return this.client.request({ method: 'DELETE', path: `/v1/custom-fields/${id}` }); }
}
