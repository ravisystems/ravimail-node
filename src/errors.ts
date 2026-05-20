/**
 * Base error for all RaviMail API failures.
 * Carries the HTTP status code in `status` and the original server message.
 */
export class ApiError extends Error {
  readonly status: number;
  readonly detail?: string;

  constructor(message: string, status: number, detail?: string) {
    super(detail ? `${message} — ${detail}` : message);
    this.name = 'ApiError';
    this.status = status;
    this.detail = detail;
  }
}

/** 401 — token invalid, revoked, or wrong environment (live vs test). */
export class AuthenticationError extends ApiError {
  constructor(message: string, detail?: string) {
    super(message, 401, detail);
    this.name = 'AuthenticationError';
  }
}

/** 422 — payload validation failed. Check `detail` for field-level info. */
export class ValidationError extends ApiError {
  constructor(message: string, detail?: string) {
    super(message, 422, detail);
    this.name = 'ValidationError';
  }
}

/** 429 — rate limited. Back off and retry; respect Retry-After if present. */
export class RateLimitError extends ApiError {
  readonly retryAfterSeconds?: number;

  constructor(message: string, retryAfterSeconds?: number, detail?: string) {
    super(message, 429, detail);
    this.name = 'RateLimitError';
    this.retryAfterSeconds = retryAfterSeconds;
  }
}
