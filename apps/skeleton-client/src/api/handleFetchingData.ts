import axios, {
  AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse
} from 'axios';
import { ZodError, type ZodType } from 'zod';

import { fetcher } from '@/lib/axios';

import type { BackendBasicErrorData } from '@/schemas/common';

import { ResponseError } from './errors/ResponseError';

type ResponseRecord =
  | (Partial<Record<string, unknown>> & {
      message?: string;
    })
  | string
  | number
  | boolean
  | null
  | undefined;

type ResponseData = ResponseRecord | ResponseRecord[];

export type ErrorResponseData = BackendBasicErrorData;

type FetchingData<
  SuccessData extends ResponseData,
  ErrorData extends ErrorResponseData,
  InputData = Record<string, unknown>
> =
  | {
      path: string;
      method: 'get' | 'delete';
      successSchema: ZodType<SuccessData>;
      errorSchema: ZodType<ErrorData>;
      data?: undefined;
      params?: Record<string, unknown>;
      headers?: Record<string, string | null>;
    }
  | {
      path: string;
      method: 'post' | 'put';
      successSchema: ZodType<SuccessData>;
      errorSchema: ZodType<ErrorData>;
      data?: InputData;
      params?: Record<string, unknown>;
      headers?: Record<string, string | null>;
    };

function handleTypeErrors(err: unknown) {
  if (err instanceof ZodError) {
    // eslint-disable-next-line no-console
    console.error('Type error of received data', err.message);
    return { message: 'Type error of received data', hasError: true };
  } else {
    throw err;
  }
}

export async function handleFetchingData<
  SuccessData extends ResponseData,
  ErrorData extends ErrorResponseData,
  InputData = Record<string, unknown>
>({
  path,
  method,
  successSchema,
  errorSchema,
  data,
  params,
  headers // headers should always be passed with SSR requests
}: FetchingData<SuccessData, ErrorData, InputData>) {
  let responseData = { message: 'Connection error', hasError: true } as
    | SuccessData
    | (ErrorData & { hasError: true });
  // return Promise.resolve(responseData);

  let client: AxiosInstance;

  let baseURL: string;

  // the ssr headers are used to construct the base URL
  // it can be anything that identifies the server, like a subdomain or a domain
  // if the headers are not provided, it will default to the /api path
  // and it will be proxied by the Next.js server
  if (headers?.['x-is-ssr']) {
    // If headers are provided, use them to construct the base URL
    // const protocol = headers['x-forwarded-proto'] || 'http';
    // const host = headers.host;
    baseURL = path;
    client = fetcher;
    // baseURL = `${host}/api${path}`;
  } else {
    baseURL = `/api${path}`;
    client = axios;
  }

  return await client<
    AxiosRequestConfig<InputData>,
    AxiosResponse<SuccessData>
  >({
    method,
    url: baseURL,
    // url: 'http://awesomecompany.localhost:3000/api/' + path,
    data,
    withCredentials: true,
    params,
    headers
  })
    .then((res) => {
      responseData = successSchema.parse(res.data);
      return responseData;
    })
    .catch((err) => {
      if (err instanceof AxiosError) {
        responseData = {
          ...errorSchema.parse(err.response?.data),
          hasError: true
        } as ErrorData & { hasError: true };
        throw new ResponseError(responseData.message!, responseData);
      }

      responseData = handleTypeErrors(err) as
        | SuccessData
        | (ErrorData & { hasError: true });

      throw new ResponseError(
        (responseData as ErrorData & { hasError: true }).message,
        responseData
      );
    })
    .catch((err) => {
      responseData = handleTypeErrors(err) as
        | SuccessData
        | (ErrorData & { hasError: true });
      throw new ResponseError('Unexpected error occured', responseData);
    });
}

export function hasError<ErrorData extends ErrorResponseData>(
  data: Record<string, unknown> | null | undefined
): data is ErrorData & { hasError: true } {
  return (
    !!data && !Array.isArray(data) && 'hasError' in data && !!data.hasError
  );
}
