/** Optional variable: an empty value (a blank line in .env) counts as absent. */
export function optionalEnv(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

/** The public demo shop this sample runs against. Override with SAMPLE_BASE_URL. */
export function getBaseUrl(): string {
  return optionalEnv('SAMPLE_BASE_URL') ?? 'https://www.saucedemo.com';
}

/** Demo credentials are published by the site itself on its login page. */
export const DEMO_PASSWORD = 'secret_sauce';

export const DEMO_USERS = {
  standard: 'standard_user',
  lockedOut: 'locked_out_user',
} as const;
