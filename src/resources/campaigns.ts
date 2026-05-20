import { Resource } from '../resource.js';

export class Campaigns extends Resource {
  list(filters: Record<string, string | number> = {}) {
    return this.client.request({ method: 'GET', path: '/v1/campaigns', query: filters });
  }
  create(data: Record<string, unknown>) {
    return this.client.request({ method: 'POST', path: '/v1/campaigns', body: data });
  }
  get(id: number) {
    return this.client.request({ method: 'GET', path: `/v1/campaigns/${id}` });
  }
  delete(id: number, force = false) {
    return this.client.request({ method: 'DELETE', path: `/v1/campaigns/${id}`, query: force ? { force: '1' } : undefined });
  }
  start(id: number)     { return this.client.request({ method: 'POST', path: `/v1/campaigns/${id}/start` }); }
  pause(id: number)     { return this.client.request({ method: 'POST', path: `/v1/campaigns/${id}/pause` }); }
  resume(id: number)    { return this.client.request({ method: 'POST', path: `/v1/campaigns/${id}/resume` }); }
  cancel(id: number)    { return this.client.request({ method: 'POST', path: `/v1/campaigns/${id}/cancel` }); }
  duplicate(id: number) { return this.client.request({ method: 'POST', path: `/v1/campaigns/${id}/duplicate` }); }

  abTestStatus(id: number) {
    return this.client.request({ method: 'GET', path: `/v1/campaigns/${id}/ab-test` });
  }
  configAbTest(id: number, config: Record<string, unknown>) {
    return this.client.request({ method: 'POST', path: `/v1/campaigns/${id}/ab-test`, body: config });
  }
  forceAbWinner(id: number, winner: 'a' | 'b') {
    return this.client.request({ method: 'POST', path: `/v1/campaigns/${id}/ab-test/force-winner`, body: { winner } });
  }
}
