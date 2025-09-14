import { SmsParameters } from './types';

/**
 * Parse SMS body - replace content in {{}} with the data from smsParameters
 * @param body - SMS body
 * @param smsParameters - SMS parameters to be replaced in the body
 * @returns Parsed SMS body with replaced parameters
 */
export const parseSmsBody = (
  body: string,
  smsParameters: SmsParameters = {}
) => {
  return body.replace(/\{\{(.*?)\}\}/g, (_, key: keyof SmsParameters) => {
    return smsParameters[key.trim() as keyof SmsParameters] ?? '';
  });
};
