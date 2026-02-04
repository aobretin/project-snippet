import React from 'react';

import { FormattedMessage, MessageDescriptor } from 'react-intl';

import { messages } from './messages';
import { Spinner } from '@material-tailwind/react';

export const Loader: React.FunctionComponent<Record<string, unknown>> = () => {
  return (
    <div className="absolute flex flex-col items-center justify-center w-full h-full">
      <Spinner data-testid="loader-component" className="h-10 w-10" />
      <FormattedMessage {...messages.loading} />
    </div>
  );
};

interface LoaderProps {
  customMessage?: MessageDescriptor;
  hasMessage?: boolean;
}

export const InlineLoader: React.FunctionComponent<LoaderProps> = ({
  customMessage = messages.loading,
  hasMessage,
}) => {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full">
      <Spinner data-testid="loader-component" className="h-8 w-8" />
      {hasMessage && <FormattedMessage {...customMessage} />}
    </div>
  );
};
