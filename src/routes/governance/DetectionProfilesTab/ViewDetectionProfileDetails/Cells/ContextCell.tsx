import { ErrorMessage } from '@hookform/error-message';
import { CellProps } from '../ViewDetectionProfileDetails';
import { useIntl } from 'react-intl';
import { messages } from '../messages';

export default function ContextCell({ name, register, disabled }: CellProps) {
  const intl = useIntl();
  return (
    <div>
      <input
        {...register(name)}
        placeholder={intl.formatMessage(messages.context)}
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
