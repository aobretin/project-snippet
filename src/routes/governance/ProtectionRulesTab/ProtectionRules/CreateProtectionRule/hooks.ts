import { useIntl } from 'react-intl';
import { useLoaderData } from 'react-router';
import { CreateProtectionRuleLoaderReturnType } from 'router/loaders/createProtectionRuleLoader';

import { messages } from './messages';

export function useUniqueNameValidator(): (value: string) => true | string {
  const intl = useIntl();
  const protectionRules = useLoaderData() as CreateProtectionRuleLoaderReturnType;
  const forbidden = protectionRules.data?.content?.map((r) => r.displayName.toLowerCase()) || [];
  return (value: string) => {
    return (
      !forbidden.includes(value.toLowerCase()) ||
      intl.formatMessage(messages.nameTaken, { name: value })
    );
  };
}
