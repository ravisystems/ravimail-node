import type { Client } from './client.js';

/**
 * Base class for all resource classes.
 * Each public method maps 1:1 to a REST endpoint.
 */
export class Resource {
  constructor(protected readonly client: Client) {}
}
