import { Resource } from '../resource.js';

export class Reputation extends Resource {
  summary() { return this.client.request({ method: 'GET', path: '/v1/reputation/summary' }); }
  domains() { return this.client.request({ method: 'GET', path: '/v1/reputation/domains' }); }
  ips()     { return this.client.request({ method: 'GET', path: '/v1/reputation/ips' }); }
  nodes()   { return this.client.request({ method: 'GET', path: '/v1/reputation/nodes' }); }
}
