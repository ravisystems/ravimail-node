import { Resource } from '../resource.js';

export class Account extends Resource {
  balance()                                  { return this.client.request({ method: 'GET',  path: '/v1/account/balance' }); }
  usage(period: 'current_month' | 'last_month' | string = 'current_month') {
    return this.client.request({ method: 'GET', path: '/v1/account/usage', query: { period } });
  }
  transactions(filters: Record<string, string | number> = {}) {
    return this.client.request({ method: 'GET', path: '/v1/account/transactions', query: filters });
  }
  packages()                                 { return this.client.request({ method: 'GET',  path: '/v1/account/packages' }); }
  topUp(packageId: number)                   { return this.client.request({ method: 'POST', path: '/v1/account/top-up', body: { package_id: packageId } }); }
  payments(filters: Record<string, string | number> = {}) {
    return this.client.request({ method: 'GET', path: '/v1/account/payments', query: filters });
  }
  subscription()                             { return this.client.request({ method: 'GET',  path: '/v1/account/subscription' }); }
}
