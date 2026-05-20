import { Resource } from '../resource.js';

export class Contacts extends Resource {
  list(filters: Record<string, string | number> = {}) {
    return this.client.request({ method: 'GET', path: '/v1/contacts', query: filters });
  }
  create(contact: Record<string, unknown>) {
    return this.client.request({ method: 'POST', path: '/v1/contacts', body: contact });
  }
  get(id: number) {
    return this.client.request({ method: 'GET', path: `/v1/contacts/${id}` });
  }
  update(id: number, patch: Record<string, unknown>) {
    return this.client.request({ method: 'PUT', path: `/v1/contacts/${id}`, body: patch });
  }
  delete(id: number) {
    return this.client.request({ method: 'DELETE', path: `/v1/contacts/${id}` });
  }
  addTags(id: number, tags: string[]) {
    return this.client.request({ method: 'POST', path: `/v1/contacts/${id}/tags`, body: { tags } });
  }
  removeTags(id: number, tags: string[]) {
    return this.client.request({ method: 'DELETE', path: `/v1/contacts/${id}/tags`, body: { tags } });
  }
  suppress(id: number, reason = '') {
    return this.client.request({ method: 'POST', path: `/v1/contacts/${id}/suppress`, body: { reason } });
  }
  /** Bulk import — max 1000 per request, dedup automático. */
  import(payload: { list_id: number; contacts: Array<Record<string, unknown>> }) {
    return this.client.request({ method: 'POST', path: '/v1/contacts/import', body: payload });
  }
}
