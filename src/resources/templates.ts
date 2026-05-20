import { Resource } from '../resource.js';

export class Templates extends Resource {
  list(filters: Record<string, string | number> = {}) {
    return this.client.request({ method: 'GET', path: '/v1/templates', query: filters });
  }
  create(data: Record<string, unknown>) {
    return this.client.request({ method: 'POST', path: '/v1/templates', body: data });
  }
  get(id: number) {
    return this.client.request({ method: 'GET', path: `/v1/templates/${id}` });
  }
  update(id: number, patch: Record<string, unknown>) {
    return this.client.request({ method: 'PUT', path: `/v1/templates/${id}`, body: patch });
  }
  delete(id: number) {
    return this.client.request({ method: 'DELETE', path: `/v1/templates/${id}` });
  }
  render(id: number, variables: Record<string, unknown> = {}) {
    return this.client.request({ method: 'POST', path: `/v1/templates/${id}/render`, body: { variables } });
  }
  listVersions(id: number) {
    return this.client.request({ method: 'GET', path: `/v1/templates/${id}/versions` });
  }
  getVersion(id: number, versionNumber: number) {
    return this.client.request({ method: 'GET', path: `/v1/templates/${id}/versions/${versionNumber}` });
  }
  rollback(id: number, versionNumber: number) {
    return this.client.request({ method: 'POST', path: `/v1/templates/${id}/versions/${versionNumber}/rollback` });
  }
}
