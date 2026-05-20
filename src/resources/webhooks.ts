import { createHmac, timingSafeEqual } from 'node:crypto';
import { Resource } from '../resource.js';

export class Webhooks extends Resource {
  listEndpoints()                              { return this.client.request({ method: 'GET', path: '/v1/webhooks/endpoints' }); }
  createEndpoint(data: { url: string; events: string[]; description?: string }) {
    return this.client.request({ method: 'POST', path: '/v1/webhooks/endpoints', body: data });
  }
  getEndpoint(id: number)                      { return this.client.request({ method: 'GET',    path: `/v1/webhooks/endpoints/${id}` }); }
  updateEndpoint(id: number, patch: Record<string, unknown>) {
    return this.client.request({ method: 'PUT', path: `/v1/webhooks/endpoints/${id}`, body: patch });
  }
  deleteEndpoint(id: number)                   { return this.client.request({ method: 'DELETE', path: `/v1/webhooks/endpoints/${id}` }); }
  testEndpoint(id: number, data: Record<string, unknown> = {}) {
    return this.client.request({ method: 'POST', path: `/v1/webhooks/endpoints/${id}/test`, body: data });
  }
  rotateSecret(id: number)                     { return this.client.request({ method: 'POST',   path: `/v1/webhooks/endpoints/${id}/rotate-secret` }); }

  listDeliveries(filters: Record<string, string | number> = {}) {
    return this.client.request({ method: 'GET', path: '/v1/webhooks/deliveries', query: filters });
  }
  replayDelivery(id: number)                   { return this.client.request({ method: 'POST', path: `/v1/webhooks/deliveries/${id}/replay` }); }

  /**
   * Verify HMAC signature of an incoming webhook request.
   * @param signature  Value of `X-Ravimail-Signature` header (format: `sha256=<hex>`)
   * @param rawBody    Raw request body (string or Buffer) — NOT parsed JSON
   * @param secret     The endpoint's signing_secret (whsec_...)
   */
  static verifySignature(signature: string, rawBody: string | Buffer, secret: string): boolean {
    if (!signature) return false;
    const expected = 'sha256=' + createHmac('sha256', secret).update(rawBody).digest('hex');
    const a = Buffer.from(expected);
    const b = Buffer.from(signature);
    return a.length === b.length && timingSafeEqual(a, b);
  }
}
