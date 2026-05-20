import { Resource } from '../resource.js';

export type AnalyticsRange = '24h' | '7d' | '30d' | '90d' | string;

export class Analytics extends Resource {
  summary(range: AnalyticsRange = '24h')      { return this.client.request({ method: 'GET', path: '/v1/analytics/summary',   query: { range } }); }
  timeseries(metric: string, range: AnalyticsRange = '24h') {
    return this.client.request({ method: 'GET', path: '/v1/analytics/timeseries', query: { metric, range } });
  }
  byDomain(range: AnalyticsRange = '24h')     { return this.client.request({ method: 'GET', path: '/v1/analytics/by-domain', query: { range } }); }
  byIp(range: AnalyticsRange = '24h')         { return this.client.request({ method: 'GET', path: '/v1/analytics/by-ip',     query: { range } }); }
  byNode(range: AnalyticsRange = '24h')       { return this.client.request({ method: 'GET', path: '/v1/analytics/by-node',   query: { range } }); }
  byIsp(range: AnalyticsRange = '24h')        { return this.client.request({ method: 'GET', path: '/v1/analytics/by-isp',    query: { range } }); }
  byDevice(range: AnalyticsRange = '24h')     { return this.client.request({ method: 'GET', path: '/v1/analytics/by-device', query: { range } }); }
  byCountry(range: AnalyticsRange = '24h')    { return this.client.request({ method: 'GET', path: '/v1/analytics/by-country', query: { range } }); }
  clicksHeatmap(filters: Record<string, string | number> = {}) {
    return this.client.request({ method: 'GET', path: '/v1/analytics/clicks/heatmap', query: filters });
  }
}
