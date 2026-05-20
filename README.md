# RaviMail Node.js / TypeScript SDK

[![npm version](https://img.shields.io/npm/v/ravimail?color=4f46e5)](https://www.npmjs.com/package/ravimail)
[![npm downloads](https://img.shields.io/npm/dm/ravimail?color=10b981)](https://www.npmjs.com/package/ravimail)
[![Node.js Version](https://img.shields.io/node/v/ravimail?color=339933)](https://www.npmjs.com/package/ravimail)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Official Node.js client for the [RaviMail](https://ravimail.com.br) REST API v1.
Fully typed (TypeScript), no runtime dependencies — uses native `fetch` + `crypto`.

> **Why this exists.** RaviMail is a Brazilian email infrastructure platform with
> 155 documented REST endpoints. This SDK gives you typed access to all of them
> from Node 18+ (and any runtime with native fetch).

## Installation

```bash
npm install ravimail
# or
pnpm add ravimail
# or
yarn add ravimail
```

**Requirements:** Node 18+, or any runtime with global `fetch` and `crypto`.

## Quickstart — Hello World

```ts
import { Client } from 'ravimail';

const rm = new Client('rvm_live_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx');

const { data } = await rm.transactional.send({
  to: 'recipient@example.com',
  from: 'you@yourdomain.com',
  subject: 'Welcome to the show',
  html: '<h1>Glad you’re here</h1>',
});

console.log(data.message_id); // msg_xxxxxxxxxxxx
```

## Test mode (no billing, no real send)

Any token prefixed with `rvm_test_*` enables sandbox mode automatically.

```ts
const test = new Client('rvm_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx');
await test.transactional.send({ /* ... */ }); // returns msg_sandbox_xxx
```

Send to the [Mailbox Simulator](https://ravimail.com.br/docs#api-sandbox) for
deterministic scenarios: `bounce@simulator.ravimail.com.br`, `complaint@...`,
`opened@...`, etc.

## Available resources

All 23 resources mirror the REST API exactly.

| Resource | Coverage |
|---|---|
| `rm.me` | Token info + quotas |
| `rm.transactional` | `send` / `batch` / `list` / `get` |
| `rm.contacts` | CRUD + `addTags` / `removeTags` / `suppress` / `import` |
| `rm.lists` | CRUD |
| `rm.templates` | CRUD + `render` + versioning |
| `rm.campaigns` | CRUD + `start` / `pause` / `resume` / `cancel` / `duplicate` + A/B |
| `rm.domains` | Add / verify / dns-check / upgrade-to-panel |
| `rm.files` | Upload / list / get / delete |
| `rm.webhooks` | Endpoints + deliveries + `rotateSecret` + `verifySignature` (static) |
| `rm.suppression` | `list` / `suppress` / `unsuppress` |
| `rm.analytics` | summary / timeseries / by-domain/IP/node/ISP/device/country / heatmap |
| `rm.events` | `list` + `streamUrl()` |
| `rm.verification` | `email` + `batch` (DNS + MX + disposable + role) |
| `rm.segments` | CRUD + `compute` |
| `rm.exports` | Async CSV jobs |
| `rm.inboundRoutes` | Inbound parsing → forward webhook |
| `rm.drips` | CRUD + steps + `subscribe` / `unsubscribe` |
| `rm.subaccounts` | Multi-tenant CRUD + tokens |
| `rm.reputation` | summary / domains / ips / nodes |
| `rm.customFields` | List / create / delete |
| `rm.reports` | Scheduled reports CRUD |
| `rm.account` | Balance / usage / transactions / packages / top-up / payments |
| `rm.smtpRelay` | SMTP credentials + log |

## Idempotency keys

For any write you want to retry safely, pass an `Idempotency-Key`:

```ts
await rm.transactional.send(payload, 'order-1024-confirmation');
```

The API guarantees that the second call with the same key returns the original
response, byte for byte, even days later.

## Webhook signature verification (server-side)

```ts
import { Webhooks } from 'ravimail';

app.post('/webhooks/ravimail', (req, res) => {
  // Make sure your framework gives you the RAW body, not parsed JSON
  const valid = Webhooks.verifySignature(
    req.headers['x-ravimail-signature'] as string,
    req.rawBody, // Buffer or string
    process.env.RAVIMAIL_WEBHOOK_SECRET!,
  );
  if (!valid) return res.status(401).end();
  // ...process the event
  res.status(200).end();
});
```

Uses `crypto.timingSafeEqual` — no timing leak.

## Error handling

All non-2xx responses throw. Catch the most specific class first.

```ts
import {
  ApiError, AuthenticationError, ValidationError, RateLimitError
} from 'ravimail';

try {
  await rm.transactional.send({ /* ... */ });
} catch (err) {
  if (err instanceof ValidationError) {
    // 422 — bad payload; err.detail has field-level info
  } else if (err instanceof RateLimitError) {
    // 429 — back off; err.retryAfterSeconds if Retry-After header was set
  } else if (err instanceof AuthenticationError) {
    // 401 — token invalid/revoked
  } else if (err instanceof ApiError) {
    // any other 4xx/5xx; err.status has the HTTP code
  }
}
```

## Configuration

```ts
const rm = new Client('rvm_live_...', {
  baseUrl: 'https://api.ravimail.com.br',  // override for staging
  timeoutMs: 30_000,                        // 30s default
  fetch: customFetch,                       // for tests / proxies
});
```

## SSE event stream

EventSource is not in Node by default. Install the `eventsource` package:

```bash
npm install eventsource
```

```ts
import EventSource from 'eventsource';

const es = new EventSource(rm.events.streamUrl(), {
  headers: { Authorization: `Bearer ${process.env.RAVIMAIL_TOKEN}` },
});
es.onmessage = (e) => console.log(JSON.parse(e.data));
```

## Links

- 📚 [Full docs](https://ravimail.com.br/docs)
- 🔌 [API reference](https://ravimail.com.br/api)
- 📝 [Changelog](https://ravimail.com.br/docs/changelog)
- 💡 [Conceitos](https://ravimail.com.br/docs/conceitos)
- 🐛 [Issues](https://github.com/ravisystems/ravimail-node/issues)
- 🤝 [Contributing](CONTRIBUTING.md)
- 🐘 [PHP SDK](https://github.com/ravisystems/ravimail-php)
- 🐍 [Python SDK](https://github.com/ravisystems/ravimail-python)

## License

[MIT](LICENSE) © Ravi Systems LTDA
