import { ZodError } from 'zod';

import type { BackendBasicErrorData } from '@timeslotter/validation-schemas/common';

export type ErrorResponseData = BackendBasicErrorData;

export function handleTypeErrors(err: unknown, url?: string) {
  if (err instanceof ZodError) {
    // eslint-disable-next-line no-console
    console.error(`Type error of received data for ${url}`, err.message);
    return {
      message: `Type error of received data for ${url}`,
      hasError: true
    };
  } else {
    console.error(`Error when handling type errors: ${(err as Error).message}`);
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
