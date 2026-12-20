import type { FastifyError, FastifyReply, FastifyRequest } from 'fastify';
import { ZodError } from 'zod';
import { ApiErrorEnvelope, AppError } from '../types/domain.ts';

export function buildErrorEnvelope(
  code: ApiErrorEnvelope['error']['code'],
  message: string,
  details?: unknown
): ApiErrorEnvelope {
  return {
    ok: false,
    error: {
      code,
      message,
      ...(details !== undefined ? { details } : {}),
    },
  };
}

export function fastifyErrorHandler(
  error: FastifyError | Error,
  _request: FastifyRequest,
  reply: FastifyReply
): void {
  if (error instanceof AppError) {
    void reply
      .status(error.statusCode)
      .send(buildErrorEnvelope(error.code, error.message, error.details));
    return;
  }

  if (error instanceof ZodError) {
    void reply
      .status(400)
      .send(
        buildErrorEnvelope('VALIDATION_ERROR', 'Request validation failed.', {
          issues: error.issues.map((i) => ({
            path: i.path.join('.'),
            message: i.message,
          })),
        })
      );
    return;
  }

  const maybeStatus = (error as FastifyError).statusCode;
  if (typeof maybeStatus === 'number' && maybeStatus >= 400 && maybeStatus < 500) {
    void reply
      .status(maybeStatus)
      .send(buildErrorEnvelope('VALIDATION_ERROR', error.message));
    return;
  }

  console.error('Unhandled backend error:', error);
  void reply
    .status(500)
    .send(
      buildErrorEnvelope(
        'INTERNAL_ERROR',
        'An unexpected internal server error occurred.'
      )
    );
}
