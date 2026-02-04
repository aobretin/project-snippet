import { useFormContext } from 'react-hook-form';
import { ErrorMessage } from '@hookform/error-message';
import clsx from 'clsx';

import { CellProps, DetectionProfileFormValues } from '../ViewDetectionProfileDetails';
import { useIntl } from 'react-intl';
import { messages } from '../messages';

export default function ThresholdCell({ name, register, disabled }: CellProps) {
  const intl = useIntl();
  const numberRequiredError = intl.formatMessage(messages.numberRequired, {
    field: intl.formatMessage(messages.threshold),
  });
  const invalidValueError = intl.formatMessage(messages.betweenZeroAndOne, {
    field: intl.formatMessage(messages.threshold),
  });
  const { getFieldState, formState } = useFormContext<DetectionProfileFormValues>();
  return (
    <div>
      <input
        {...register(name, {
          min: { value: 0, message: invalidValueError },
          max: { value: 1, message: invalidValueError },
          validate: (value) => (Number.isNaN(value) ? numberRequiredError : undefined),
          valueAsNumber: true,
        })}
        placeholder={intl.formatMessage(messages.threshold)}
        className={clsx('w-full bg-transparent', {
          'text-notification-error': !!getFieldState(name, formState).error,
        })}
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
