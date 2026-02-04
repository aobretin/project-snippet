import { ErrorMessage } from '@hookform/error-message';
import { CellProps } from '../ViewDetectionProfileDetails';
import { useIntl } from 'react-intl';
import { messages } from '../messages';

function validateEntity(value: unknown) {
  if (typeof value !== 'string') return '';
  return value.toUpperCase().replace(/\s/g, '');
}

export default function EntityCell({ name, register, disabled }: CellProps) {
  const intl = useIntl();
  const { onChange, ...entityFields } = register(name, {
    required: intl.formatMessage(messages.entityNameRequired),
  });
  return (
    <div>
      <input
        {...entityFields}
        onChange={(e) => {
          e.target.value = validateEntity(e.target.value);
          onChange(e);
        }}
        placeholder={intl.formatMessage(messages.entityPlaceholder)}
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
