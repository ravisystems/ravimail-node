import { Resource } from '../resource.js';

export class Events extends Resource {
  list(filters: Record<string, string | number> = {}) {
    return this.client.request({ method: 'GET', path: '/v1/events', query: filters });
  }

  /**
   * Returns the full URL for the SSE event stream.
   * Use it with `eventsource` package (Node) or `EventSource` (browser):
   *
   * ```ts
   * import EventSource from 'eventsource';
   * const es = new EventSource(rm.events.streamUrl(), {
   *   headers: { Authorization: `Bearer ${process.env.RAVIMAIL_TOKEN}` },
   * });
   * ```
   */
  streamUrl(): string {
    return (this.client as unknown as { baseUrl: string }).baseUrl + '/v1/events/stream';
  }
}
