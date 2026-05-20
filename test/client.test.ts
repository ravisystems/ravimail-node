import { describe, it, expect, vi } from 'vitest';
import {
  Client,
  ApiError,
  AuthenticationError,
  ValidationError,
  RateLimitError,
  Webhooks,
} from '../src/index.js';

const VALID_TOKEN = 'rvm_test_' + 'a'.repeat(32);

describe('Client constructor', () => {
  it('accepts a well-formed token', () => {
    expect(() => new Client(VALID_TOKEN)).not.toThrow();
  });

  it('rejects malformed tokens', () => {
    expect(() => new Client('garbage')).toThrow(/Invalid token format/);
    expect(() => new Client('rvm_test_abc')).toThrow();
    expect(() => new Client('rvm_prod_' + 'a'.repeat(32))).toThrow();
  });
});

describe('Client.request', () => {
  it('sends the Authorization header and parses JSON', async () => {
    const fakeFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ data: { message_id: 'msg_x' } }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );
    const rm = new Client(VALID_TOKEN, { fetch: fakeFetch as unknown as typeof fetch });

    const resp = await rm.transactional.send({
      to: 'a@b.com',
      from: 'c@d.com',
      subject: 'X',
      html: '<p>hi</p>',
    });

    expect(fakeFetch).toHaveBeenCalledOnce();
    const [, init] = fakeFetch.mock.calls[0];
    expect((init as RequestInit).method).toBe('POST');
    expect((init as { headers: Record<string, string> }).headers.Authorization).toBe(`Bearer ${VALID_TOKEN}`);
    expect((resp as { data: { message_id: string } }).data.message_id).toBe('msg_x');
  });

  it('maps 401 → AuthenticationError', async () => {
    const fakeFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ title: 'Invalid token', detail: 'revoked' }), { status: 401 }),
    );
    const rm = new Client(VALID_TOKEN, { fetch: fakeFetch as unknown as typeof fetch });
    await expect(rm.me.get()).rejects.toBeInstanceOf(AuthenticationError);
  });

  it('maps 422 → ValidationError', async () => {
    const fakeFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ title: 'Validation', detail: '`to` is required' }), { status: 422 }),
    );
    const rm = new Client(VALID_TOKEN, { fetch: fakeFetch as unknown as typeof fetch });
    await expect(rm.transactional.send({ from: 'a@b.com' } as never)).rejects.toBeInstanceOf(ValidationError);
  });

  it('maps 429 → RateLimitError with Retry-After', async () => {
    const fakeFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ title: 'Slow down' }), {
        status: 429,
        headers: { 'retry-after': '7' },
      }),
    );
    const rm = new Client(VALID_TOKEN, { fetch: fakeFetch as unknown as typeof fetch });
    try {
      await rm.me.get();
      throw new Error('expected throw');
    } catch (err) {
      expect(err).toBeInstanceOf(RateLimitError);
      expect((err as RateLimitError).retryAfterSeconds).toBe(7);
    }
  });

  it('maps unknown status → ApiError', async () => {
    const fakeFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ title: 'Server boom' }), { status: 503 }),
    );
    const rm = new Client(VALID_TOKEN, { fetch: fakeFetch as unknown as typeof fetch });
    await expect(rm.me.get()).rejects.toBeInstanceOf(ApiError);
  });
});

describe('Webhooks.verifySignature', () => {
  it('returns true for a valid HMAC sha256 signature', () => {
    const secret = 'whsec_test';
    const body = '{"event":"test"}';
    // Pre-computed: hmac-sha256("{\"event\":\"test\"}", "whsec_test")
    const sig = 'sha256=' + require('node:crypto').createHmac('sha256', secret).update(body).digest('hex');
    expect(Webhooks.verifySignature(sig, body, secret)).toBe(true);
  });

  it('returns false for a tampered signature', () => {
    expect(Webhooks.verifySignature('sha256=' + 'a'.repeat(64), '{"event":"test"}', 'whsec_test')).toBe(false);
  });

  it('returns false for empty signature', () => {
    expect(Webhooks.verifySignature('', '{}', 'whsec_test')).toBe(false);
  });
});
