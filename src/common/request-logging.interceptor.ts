import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

function redact(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(redact);
  }
  if (value && typeof value === 'object') {
    const output: Record<string, unknown> = {};
    for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
      if (/authorization|cookie|password|secret|token|api[-_]?key/i.test(key)) {
        output[key] = '[REDACTED]';
      } else {
        output[key] = redact(entry);
      }
    }
    return output;
  }
  return value;
}

@Injectable()
export class RequestLoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP');

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    if (context.getType() !== 'http') {
      return next.handle();
    }

    const http = context.switchToHttp();
    const req = http.getRequest<Request>();
    const res = http.getResponse<Response>();
    const start = Date.now();
    const requestId = req.requestId ?? 'unknown';
    const method = req.method;
    const url = req.originalUrl || req.url;

    this.logger.log(
      JSON.stringify({
        event: 'request.start',
        requestId,
        method,
        url,
        query: redact(req.query),
      }),
    );

    return next.handle().pipe(
      tap({
        next: () => {
          this.logger.log(
            JSON.stringify({
              event: 'request.end',
              requestId,
              method,
              url,
              statusCode: res.statusCode,
              durationMs: Date.now() - start,
            }),
          );
        },
        error: (error: unknown) => {
          const message = error instanceof Error ? error.message : 'Unknown error';
          this.logger.error(
            JSON.stringify({
              event: 'request.error',
              requestId,
              method,
              url,
              durationMs: Date.now() - start,
              message,
            }),
          );
        },
      }),
    );
  }
}
