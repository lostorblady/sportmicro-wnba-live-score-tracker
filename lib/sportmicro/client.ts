import type { ApiErrorShape } from './types';

export type SportmicroClientConfig = {
  baseUrl?: string;
  apiKey: string | undefined;
};

export class SportmicroApiError extends Error {
  status: number;
  details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = 'SportmicroApiError';
    this.status = status;
    this.details = details;
  }
}

export class SportmicroClient {
  private readonly baseUrl: string;
  private readonly apiKey: string | undefined;

  constructor(config: SportmicroClientConfig) {
    this.baseUrl = config.baseUrl ?? 'https://basketball.sportmicro.com';
    this.apiKey = config.apiKey;
  }

  async get<T>(path: string, query: Record<string, string | undefined> = {}): Promise<T> {
    if (!this.apiKey) {
      throw new SportmicroApiError('Missing SPORTMICRO_API_KEY environment variable.', 500);
    }

    const url = new URL(path, this.baseUrl);
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== '') url.searchParams.set(key, value);
    }

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        Accept: 'application/json'
      },
      cache: 'no-store'
    });

    if (!response.ok) {
      let details: unknown;
      try {
        details = await response.json();
      } catch {
        details = await response.text();
      }
      throw new SportmicroApiError(`Sportmicro request failed with status ${response.status}.`, response.status, details);
    }

    return (await response.json()) as T;
  }
}

export function normalizeApiError(error: unknown): ApiErrorShape {
  if (error instanceof SportmicroApiError) {
    return { message: error.message, status: error.status, details: error.details };
  }

  if (error instanceof Error) {
    return { message: error.message, status: 500 };
  }

  return { message: 'Unknown API error.', status: 500, details: error };
}
