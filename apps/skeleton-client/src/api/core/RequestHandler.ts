import axios, {
  AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse
} from 'axios';
import type { ValueOf } from 'type-fest';
import z, { type ZodType } from 'zod';

import type { BackendBasicErrorData } from '@timeslotter/validation-schemas/common';

import { ResponseError } from '../errors/ResponseError';
import type { RequestMethod } from './constants';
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

type HandleRequestData<
  SuccessData extends ResponseData,
  ErrorData extends ErrorResponseData,
  InputData = Record<string, unknown>
> = {
  path: string;
  method: ValueOf<typeof RequestMethod>;
  successSchema?: ZodType<SuccessData>;
  errorSchema?: ZodType<ErrorData>;
  data?: InputData;
  params?: Record<string, unknown>;
  headers?: Record<string, string | null>;
};

type FetchingData<
  SuccessData extends ResponseData,
  InputData = Record<string, unknown>
> = {
  path: string;
  method: ValueOf<typeof RequestMethod>;
  successSchema?: ZodType<SuccessData>;
  data?: InputData;
  params?: Record<string, unknown>;
  headers?: Record<string, string | null>;
};

export class RequestHandler {
  private readonly client: AxiosInstance;
  private readonly baseURL: string;
  private readonly headers: Record<string, string | null> = {};
  private readonly clientOptions: AxiosRequestConfig;

  constructor(
    headers: Record<string, string | null>,
    clientOptions: AxiosRequestConfig = {},
    client: AxiosInstance = axios,
    baseURL = ''
  ) {
    this.baseURL = baseURL;
    this.client = client;
    this.headers = headers;
    this.clientOptions = clientOptions;
  }

  private async requestWithData<
    SuccessData extends ResponseData,
    ErrorData extends ErrorResponseData,
    InputData = Record<string, unknown>
  >({
    path,
    method,
    successSchema = z.unknown() as ZodType<SuccessData>,
    data,
    params
    // headers // headers should always be passed with SSR requests
  }: FetchingData<SuccessData, InputData>) {
    let responseData = { message: 'Connection error', hasError: true } as
      | SuccessData
      | (ErrorData & { hasError: true });

    return await this.client<
      AxiosRequestConfig<InputData>,
      AxiosResponse<SuccessData>
    >({
      ...this.clientOptions,
      method,
      url: `${this.baseURL}${path}`,
      data,
      withCredentials: true,
      params,
      headers: this.headers
    }).then((res) => {
      responseData = successSchema.parse(res.data);
      return responseData;
    });
  }

  private async requestWithFullDetails<
    SuccessData extends ResponseData,
    ErrorData extends ErrorResponseData,
    InputData = Record<string, unknown>
  >({
    path,
    method,
    successSchema = z.unknown() as ZodType<SuccessData>,
    data,
    params
    // headers // headers should always be passed with SSR requests
  }: FetchingData<SuccessData, InputData>) {
    let responseData = { message: 'Connection error', hasError: true } as
      | SuccessData
      | (ErrorData & { hasError: true });

    return await this.client<
      AxiosRequestConfig<InputData>,
      AxiosResponse<SuccessData>
    >({
      ...this.clientOptions,
      method,
      url: `${this.baseURL}${path}`,
      data,
      withCredentials: true,
      params,
      headers: this.headers
    }).then((res) => {
      responseData = successSchema.parse(res.data);
      return { ...res, data: responseData } as AxiosResponse<SuccessData>;
    });
  }

  async handle<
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
  }: HandleRequestData<SuccessData, ErrorData, InputData>) {
    return await this.requestWithData<
      SuccessData,
      ErrorResponseData,
      InputData
    >({
      path,
      method,
      successSchema,
      data,
      params
    })
      .catch((err) => {
        if (err instanceof AxiosError) {
          const responseData = {
            ...errorSchema.parse(err.response?.data),
            hasError: true
          } as ErrorData & { hasError: true };
          throw new ResponseError(responseData.message, responseData);
        }

        const responseData = handleTypeErrors(err) as
          | SuccessData
          | (ErrorData & { hasError: true });
        throw new ResponseError(
          (responseData as ErrorData & { hasError: true }).message,
          responseData
        );
      })
      .catch((err) => {
        const responseData = handleTypeErrors(err) as
          | SuccessData
          | (ErrorData & { hasError: true });
        console.error('RequestHandler error:', responseData);
        throw new ResponseError('Unexpected error occured', responseData);
      });
  }

  async handleWithFullDetails<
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
  }: HandleRequestData<SuccessData, ErrorData, InputData>) {
    return await this.requestWithFullDetails<
      SuccessData,
      ErrorResponseData,
      InputData
    >({
      path,
      method,
      successSchema,
      data,
      params
    })
      .catch((err) => {
        if (err instanceof AxiosError) {
          const responseData = {
            ...errorSchema.parse(err.response?.data),
            hasError: true
          } as ErrorData & { hasError: true };
          throw new ResponseError(responseData.message, responseData);
        }

        const responseData = handleTypeErrors(err) as
          | SuccessData
          | (ErrorData & { hasError: true });

        throw new ResponseError(
          (responseData as ErrorData & { hasError: true }).message,
          responseData
        );
      })
      .catch((err) => {
        const responseData = handleTypeErrors(err) as
          | SuccessData
          | (ErrorData & { hasError: true });
        throw new ResponseError('Unexpected error occured', responseData);
      });
  }
}
