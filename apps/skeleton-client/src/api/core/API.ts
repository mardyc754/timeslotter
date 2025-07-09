import axios, {
  AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse
} from 'axios';
import z, { type ZodType } from 'zod';

import type { BackendBasicErrorData } from '@/schemas/common';

import { ResponseError } from '../errors/ResponseError';
import { handleTypeErrors } from './utils';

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
      successSchema?: ZodType<SuccessData>;
      errorSchema?: ZodType<ErrorData>;
      data?: undefined;
      params?: Record<string, unknown>;
      headers?: Record<string, string | null>;
    }
  | {
      path: string;
      method: 'post' | 'put';
      successSchema?: ZodType<SuccessData>;
      errorSchema?: ZodType<ErrorData>;
      data?: InputData;
      params?: Record<string, unknown>;
      headers?: Record<string, string | null>;
    };

export class API {
  private readonly client: AxiosInstance;
  private readonly baseURL: string;
  private readonly headers: Record<string, string | null> = {};

  constructor(
    headers: Record<string, string | null>,
    client: AxiosInstance = axios,
    baseURL = ''
  ) {
    this.baseURL = baseURL;
    this.client = client;
    this.headers = headers;
  }

  async handleRequest<
    SuccessData extends ResponseData,
    ErrorData extends ErrorResponseData,
    InputData = Record<string, unknown>
  >({
    path,
    method,
    successSchema = z.unknown() as ZodType<SuccessData>,
    errorSchema = z.unknown() as ZodType<ErrorData>,
    data,
    params
    // headers // headers should always be passed with SSR requests
  }: FetchingData<SuccessData, ErrorData, InputData>) {
    let responseData = { message: 'Connection error', hasError: true } as
      | SuccessData
      | (ErrorData & { hasError: true });

    return await this.client<
      AxiosRequestConfig<InputData>,
      AxiosResponse<SuccessData>
    >({
      method,
      url: `${this.baseURL}${path}`,
      data,
      withCredentials: true,
      params,
      headers: this.headers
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
}
