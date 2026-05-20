import {
  ApiError,
  AuthenticationError,
  RateLimitError,
  ValidationError,
} from './errors.js';
import { Me } from './resources/me.js';
import { Transactional } from './resources/transactional.js';
import { Contacts } from './resources/contacts.js';
import { Lists } from './resources/lists.js';
import { Templates } from './resources/templates.js';
import { Campaigns } from './resources/campaigns.js';
import { Domains } from './resources/domains.js';
import { Files } from './resources/files.js';
import { Webhooks } from './resources/webhooks.js';
import { Suppression } from './resources/suppression.js';
import { Analytics } from './resources/analytics.js';
import { Events } from './resources/events.js';
import { Verification } from './resources/verification.js';
import { Segments } from './resources/segments.js';
import { Exports } from './resources/exports.js';
import { InboundRoutes } from './resources/inboundRoutes.js';
import { Drips } from './resources/drips.js';
import { Subaccounts } from './resources/subaccounts.js';
import { Reputation } from './resources/reputation.js';
import { CustomFields } from './resources/customFields.js';
import { Reports } from './resources/reports.js';
import { Account } from './resources/account.js';
import { SmtpRelay } from './resources/smtpRelay.js';

export interface ClientOptions {
  /** Base URL override. Default: https://api.ravimail.com.br */
  baseUrl?: string;
  /** Request timeout in ms. Default: 30000 (30s) */
  timeoutMs?: number;
  /** Custom fetch implementation. Default: globalThis.fetch */
  fetch?: typeof fetch;
}

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface RequestOptions {
  method: HttpMethod;
  path: string;
  body?: unknown;
  query?: Record<string, string | number | boolean | undefined>;
  headers?: Record<string, string>;
}

/**
 * RaviMail REST API v1 client.
 *
 * ```ts
 * import { Client } from 'ravimail';
 *
 * const rm = new Client('rvm_live_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx');
 *
 * await rm.transactional.send({
 *   to: 'someone@example.com',
 *   from: 'you@yourdomain.com',
 *   subject: 'Hello',
 *   html: '<h1>Hi!</h1>',
 * });
 * ```
 */
export class Client {
  static readonly VERSION = '1.0.0';
  static readonly DEFAULT_BASE_URL = 'https://api.ravimail.com.br';

  readonly me: Me;
  readonly transactional: Transactional;
  readonly contacts: Contacts;
  readonly lists: Lists;
  readonly templates: Templates;
  readonly campaigns: Campaigns;
  readonly domains: Domains;
  readonly files: Files;
  readonly webhooks: Webhooks;
  readonly suppression: Suppression;
  readonly analytics: Analytics;
  readonly events: Events;
  readonly verification: Verification;
  readonly segments: Segments;
  readonly exports: Exports;
  readonly inboundRoutes: InboundRoutes;
  readonly drips: Drips;
  readonly subaccounts: Subaccounts;
  readonly reputation: Reputation;
  readonly customFields: CustomFields;
  readonly reports: Reports;
  readonly account: Account;
  readonly smtpRelay: SmtpRelay;

  private readonly token: string;
  private readonly baseUrl: string;
  private readonly timeoutMs: number;
  private readonly fetchImpl: typeof fetch;

  constructor(token: string, options: ClientOptions = {}) {
    if (!/^rvm_(live|test)_[a-f0-9]{32}$/.test(token)) {
      throw new Error('Invalid token format. Expected rvm_(live|test)_{32hex}.');
    }

    this.token = token;
    this.baseUrl = (options.baseUrl ?? Client.DEFAULT_BASE_URL).replace(/\/$/, '');
    this.timeoutMs = options.timeoutMs ?? 30_000;
    this.fetchImpl = options.fetch ?? globalThis.fetch;

    if (!this.fetchImpl) {
      throw new Error('No fetch implementation available. Provide options.fetch or use Node 18+.');
    }

    this.me = new Me(this);
    this.transactional = new Transactional(this);
    this.contacts = new Contacts(this);
    this.lists = new Lists(this);
    this.templates = new Templates(this);
    this.campaigns = new Campaigns(this);
    this.domains = new Domains(this);
    this.files = new Files(this);
    this.webhooks = new Webhooks(this);
    this.suppression = new Suppression(this);
    this.analytics = new Analytics(this);
    this.events = new Events(this);
    this.verification = new Verification(this);
    this.segments = new Segments(this);
    this.exports = new Exports(this);
    this.inboundRoutes = new InboundRoutes(this);
    this.drips = new Drips(this);
    this.subaccounts = new Subaccounts(this);
    this.reputation = new Reputation(this);
    this.customFields = new CustomFields(this);
    this.reports = new Reports(this);
    this.account = new Account(this);
    this.smtpRelay = new SmtpRelay(this);
  }

  /**
   * Internal — used by Resource subclasses. Not part of public API contract.
   */
  async request<T = unknown>(opts: RequestOptions): Promise<T> {
    const { method, path, body, query, headers: extraHeaders = {} } = opts;

    let url = this.baseUrl + path;
    if (query) {
      const qs = new URLSearchParams();
      for (const [k, v] of Object.entries(query)) {
        if (v !== undefined && v !== null) qs.append(k, String(v));
      }
      const s = qs.toString();
      if (s) url += (url.includes('?') ? '&' : '?') + s;
    }

    const headers: Record<string, string> = {
      Authorization: `Bearer ${this.token}`,
      Accept: 'application/json',
      'User-Agent': `ravimail-node/${Client.VERSION}`,
      ...extraHeaders,
    };
    if (body !== undefined) headers['Content-Type'] = 'application/json';

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);

    let res: Response;
    try {
      res = await this.fetchImpl(url, {
        method,
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined,
        signal: controller.signal,
      });
    } catch (err: unknown) {
      clearTimeout(timer);
      const msg = err instanceof Error ? err.message : String(err);
      throw new ApiError(`Network error: ${msg}`, 0);
    }
    clearTimeout(timer);

    const text = await res.text();
    const decoded = text ? safeJson(text) : null;

    if (res.status === 204) return undefined as T;
    if (res.status >= 200 && res.status < 300) {
      return (decoded ?? {}) as T;
    }

    const title = (decoded && typeof decoded === 'object' && 'title' in decoded
      ? String((decoded as { title?: string }).title ?? `HTTP ${res.status}`)
      : `HTTP ${res.status}`);
    const detail = (decoded && typeof decoded === 'object' && 'detail' in decoded
      ? String((decoded as { detail?: string }).detail ?? '')
      : undefined);

    switch (res.status) {
      case 401:
        throw new AuthenticationError(title, detail);
      case 422:
        throw new ValidationError(title, detail);
      case 429: {
        const ra = res.headers.get('retry-after');
        const sec = ra ? Number(ra) : undefined;
        throw new RateLimitError(title, Number.isFinite(sec) ? sec : undefined, detail);
      }
      default:
        throw new ApiError(title, res.status, detail);
    }
  }
}

function safeJson(s: string): unknown {
  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}
