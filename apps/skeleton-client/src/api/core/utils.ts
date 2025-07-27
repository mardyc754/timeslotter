import { ZodError } from 'zod';

import type { BackendBasicErrorData } from '@timeslotter/validation-schemas/common';

export type ErrorResponseData = BackendBasicErrorData;

export function handleTypeErrors(err: unknown) {
  if (err instanceof ZodError) {
    // eslint-disable-next-line no-console
    console.error('Type error of received data', err.message);
    return { message: 'Type error of received data', hasError: true };
  } else {
    throw err;
  }
}

export function hasError<ErrorData extends ErrorResponseData>(
  data: Record<string, unknown> | null | undefined
): data is ErrorData & { hasError: true } {
  return (
    !!data && !Array.isArray(data) && 'hasError' in data && !!data.hasError
  );
}
