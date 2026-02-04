import { ErrorMessage } from '@hookform/error-message';
import { CellProps } from '../ViewDetectionProfileDetails';
import { useIntl } from 'react-intl';
import { messages } from '../messages';

export default function PatternsCell({ name, register, disabled }: CellProps) {
  const intl = useIntl();
  return (
    <div>
      <input
        {...register(name, {
          required: intl.formatMessage(messages.patternRequired),
        })}
        placeholder={intl.formatMessage(messages.patterPlaceholder)}
        className="w-full bg-transparent"
        disabled={disabled}
      />
      <ErrorMessage
        name={name}
        render={({ message }) => (
          <span className="text-notification-error text-minor">{message}</span>
        )}
      />
    </div>
  );
}
