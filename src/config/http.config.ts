function parseOrigins(value: string | undefined): string[] | boolean {
  const raw = (value ?? '').trim();
  if (!raw) {
    return ['http://localhost:3000', 'http://localhost:3001', 'http://127.0.0.1:3000'];
  }
  if (raw === '*') {
    return true;
  }
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function parseBodyLimit(value: string | undefined, fallback: string): string {
  const raw = (value ?? fallback).trim();
  return raw || fallback;
}

export const httpConfig = {
  corsOrigins: parseOrigins(process.env.CORS_ORIGINS),
  bodyLimit: parseBodyLimit(process.env.BODY_LIMIT, '100kb'),
  apiVersion: (process.env.API_VERSION ?? '1').trim() || '1',
};
