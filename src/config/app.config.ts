export type AppConfig = {
  nodeEnv: 'development' | 'test' | 'production';
  port: number;
  host: string;
  logLevel: 'debug' | 'log' | 'warn' | 'error';
};

const VALID_NODE_ENVS = ['development', 'test', 'production'] as const;
const VALID_LOG_LEVELS = ['debug', 'log', 'warn', 'error'] as const;

function readEnum<T extends readonly string[]>(
  name: string,
  value: string | undefined,
  allowed: T,
  fallback: T[number],
): T[number] {
  const resolved = (value ?? fallback).trim();
  if (!allowed.includes(resolved)) {
    throw new Error(`${name} must be one of: ${allowed.join(', ')}`);
  }
  return resolved as T[number];
}

function readPort(value: string | undefined, fallback: number): number {
  const raw = (value ?? String(fallback)).trim();
  if (!/^\d+$/.test(raw)) {
    throw new Error('PORT must be an integer between 1 and 65535');
  }
  const port = Number(raw);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535');
  }
  return port;
}

function readHost(value: string | undefined, fallback: string): string {
  const host = (value ?? fallback).trim();
  if (!host) {
    throw new Error('HOST must not be empty');
  }
  return host;
}

export function validateEnv(env: NodeJS.ProcessEnv): AppConfig {
  return {
    nodeEnv: readEnum('NODE_ENV', env.NODE_ENV, VALID_NODE_ENVS, 'development') as AppConfig['nodeEnv'],
    port: readPort(env.PORT, 3000),
    host: readHost(env.HOST, '0.0.0.0'),
    logLevel: readEnum('LOG_LEVEL', env.LOG_LEVEL, VALID_LOG_LEVELS, 'log') as AppConfig['logLevel'],
  };
}

export const appConfig = validateEnv(process.env);
