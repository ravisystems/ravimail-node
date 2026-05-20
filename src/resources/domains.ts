import { Resource } from '../resource.js';

export class Domains extends Resource {
  list() {
    return this.client.request({ method: 'GET', path: '/v1/domains' });
  }
  create(domain: string, dnsProvider: 'manual' | 'ravidns' = 'manual') {
    return this.client.request({ method: 'POST', path: '/v1/domains', body: { domain, dns_provider: dnsProvider } });
  }
  get(id: number)         { return this.client.request({ method: 'GET',  path: `/v1/domains/${id}` }); }
  verify(id: number)      { return this.client.request({ method: 'POST', path: `/v1/domains/${id}/verify` }); }
  dnsCheck(id: number)    { return this.client.request({ method: 'GET',  path: `/v1/domains/${id}/dns-check` }); }
  upgradeToPanel(id: number) { return this.client.request({ method: 'POST', path: `/v1/domains/${id}/upgrade-to-panel` }); }
  delete(id: number, force = false) {
    return this.client.request({ method: 'DELETE', path: `/v1/domains/${id}`, query: force ? { force: '1' } : undefined });
  }
}
