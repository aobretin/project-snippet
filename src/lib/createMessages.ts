import mapValues from 'lodash.mapvalues';
import { defineMessages, MessageDescriptor } from 'react-intl';

type MessagesWithoutId<Names extends keyof never = string> = {
  [key in Names]: {
    description: string;
    defaultMessage: string;
  };
};

export declare type Messages<Names extends keyof never = string> = {
  [key in Names]: MessageDescriptor;
};

export function createMessages<Names extends keyof never>({
  prefix,
  messages,
}: {
  prefix: string;
  messages: MessagesWithoutId<Names>;
}): Messages<Names> {
  const prefixedMessages = mapValues(
    messages,
    (value, key) =>
      ({
        description: value.description,
        defaultMessage: value.defaultMessage,
        id: `${prefix}.${key}`,
      }) as MessageDescriptor
  ) as Messages<Names>;
  return defineMessages(prefixedMessages);
}
