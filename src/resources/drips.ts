import { Resource } from '../resource.js';

export class Drips extends Resource {
  list()                                        { return this.client.request({ method: 'GET',    path: '/v1/drips' }); }
  create(data: Record<string, unknown>)         { return this.client.request({ method: 'POST',   path: '/v1/drips', body: data }); }
  get(id: number)                               { return this.client.request({ method: 'GET',    path: `/v1/drips/${id}` }); }
  update(id: number, patch: Record<string, unknown>) {
    return this.client.request({ method: 'PUT', path: `/v1/drips/${id}`, body: patch });
  }
  delete(id: number)                            { return this.client.request({ method: 'DELETE', path: `/v1/drips/${id}` }); }

  listSteps(id: number)                         { return this.client.request({ method: 'GET',  path: `/v1/drips/${id}/steps` }); }
  addStep(id: number, step: Record<string, unknown>) {
    return this.client.request({ method: 'POST', path: `/v1/drips/${id}/steps`, body: step });
  }
  deleteStep(id: number, stepId: number)        { return this.client.request({ method: 'DELETE', path: `/v1/drips/${id}/steps/${stepId}` }); }

  /** Idempotent — repeating with same contact_id returns the same subscription. */
  subscribe(id: number, contactId: number) {
    return this.client.request({ method: 'POST', path: `/v1/drips/${id}/subscribe`, body: { contact_id: contactId } });
  }
  unsubscribe(id: number, contactId: number) {
    return this.client.request({ method: 'POST', path: `/v1/drips/${id}/unsubscribe`, body: { contact_id: contactId } });
  }
}
