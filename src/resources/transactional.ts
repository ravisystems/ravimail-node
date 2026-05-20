import { Resource } from '../resource.js';

export interface TransactionalSendPayload {
  to: string | string[];
  from: string;
  subject: string;
  html?: string;
  text?: string;
  reply_to?: string;
  cc?: string | string[];
  bcc?: string | string[];
  attachments?: Array<{ filename: string; content: string; content_type?: string }>;
  headers?: Record<string, string>;
  tags?: string[];
  metadata?: Record<string, unknown>;
  [k: string]: unknown;
}

export class Transactional extends Resource {
  send(payload: TransactionalSendPayload, idempotencyKey?: string) {
    const headers = idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : undefined;
    return this.client.request<{ data: { message_id: string; status: string } }>({
      method: 'POST',
      path: '/v1/transactional/send',
      body: payload,
      headers,
    });
  }

  batch(messages: TransactionalSendPayload[], idempotencyKey?: string) {
    const headers = idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : undefined;
    return this.client.request({
      method: 'POST',
      path: '/v1/transactional/batch',
      body: { messages },
      headers,
    });
  }

  list(filters: Record<string, string | number> = {}) {
    return this.client.request({ method: 'GET', path: '/v1/transactional/messages', query: filters });
  }

  get(messageId: string) {
    return this.client.request({ method: 'GET', path: `/v1/transactional/messages/${encodeURIComponent(messageId)}` });
  }
}
