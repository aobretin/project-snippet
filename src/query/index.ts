import { AxiosResponse } from 'axios';
import { getQueryClient } from 'router/utils';

export const client = getQueryClient();

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type GenericFn = (...args: any) => any;

export type ThenArg<T> = T extends Promise<infer U> ? U : T;
export type ExtractedReturnType<F extends GenericFn> = ThenArg<ReturnType<F>>['data'];
export type ExtractedFirstArgument<F extends GenericFn> = Parameters<F>[0];
export type ExtractedArguments<F extends GenericFn> = Parameters<F>;

export interface IApiError<A> {
  errorCode: string;
  errorMessage: string;
  errorDetails: unknown;
  requestParams: A;
}

export function generateAPIError<A>(ex: { response: AxiosResponse }, params: A): IApiError<A> {
  if (ex.response && ex.response.data && ex.response.data.errorCode) {
    return {
      errorCode: ex.response.data.errorCode,
      errorMessage: ex.response.data.errorMessage,
      errorDetails: ex.response.data.errorDetails,
      requestParams: params,
    };
  }
  return {
    errorCode: 'UNKNOWN',
    errorMessage: 'The system has encountered an unknown error',
    errorDetails: {},
    requestParams: {} as A,
  };
}
