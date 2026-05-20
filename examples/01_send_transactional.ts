/**
 * Example 01 — Send a single transactional email.
 *
 * Run (after `npm install && npm run build`):
 *   RAVIMAIL_TOKEN=rvm_test_... node --experimental-vm-modules --loader ts-node/esm examples/01_send_transactional.ts
 *
 * Or simply: `tsx examples/01_send_transactional.ts`
 */

import { Client, ApiError } from '../src/index.js';

const token = process.env.RAVIMAIL_TOKEN;
if (!token) {
  console.error('Set RAVIMAIL_TOKEN env var');
  process.exit(1);
}

const rm = new Client(token);

try {
  const resp = await rm.transactional.send(
    {
      to: 'success@simulator.ravimail.com.br',
      from: 'noreply@yourdomain.com',
      subject: 'Hello from the Node SDK',
      html: '<h1>It works!</h1>',
      text: 'It works!',
    },
    `example-01-${new Date().toISOString().slice(0, 16)}`,
  );

  const data = (resp as { data: { message_id: string } }).data;
  console.log(`✓ Sent. message_id: ${data.message_id}`);
} catch (err) {
  if (err instanceof ApiError) {
    console.error(`✗ API error (${err.status}): ${err.message}`);
  } else {
    console.error(err);
  }
  process.exit(1);
}
