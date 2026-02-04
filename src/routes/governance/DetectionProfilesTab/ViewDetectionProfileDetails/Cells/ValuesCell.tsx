import { ErrorMessage } from '@hookform/error-message';
import { CellProps, DetectionProfileFormValues } from '../ViewDetectionProfileDetails';
import CreateableSelect from 'react-select/creatable';
import { KeyboardEventHandler, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { useIntl } from 'react-intl';
import { messages } from '../messages';

function toSelection(label: string) {
  return { label, value: label };
}

export default function ValuesCell({ name, register, disabled }: CellProps & { index: number }) {
  const [inputValue, setInputValue] = useState('');
  const intl = useIntl();
  const { setValue, watch } = useFormContext<DetectionProfileFormValues>();

  const values = watch(name);
  if (!Array.isArray(values) || !values.every((v) => typeof v === 'string')) {
    throw new Error('invalid form values');
  }

  register(name, {
    validate: {
      notEmpty: (v) => {
        if (!v) return true;
        return (Array.isArray(v) && v.length > 0) || intl.formatMessage(messages.valueRequired);
      },
    },
  });

  const handleKeyDown: KeyboardEventHandler = (e) => {
    switch (e.key) {
      case 'Enter':
      case 'Tab':
        if (!inputValue) return;
        if (values.some((v) => v === inputValue)) return;
        setValue(name, [...values, inputValue], { shouldDirty: true });
        setInputValue('');
        e.preventDefault();
        return;
      case 'Backspace':
        if (inputValue) return;
        setValue(name, values.slice(0, -1), { shouldDirty: true });
    }
  };

  return (
    <div>
      <CreateableSelect
        placeholder={intl.formatMessage(messages.valuesPlaceholder)}
        isDisabled={disabled}
        isMulti
        isClearable={false}
        components={{ DropdownIndicator: null }}
        inputValue={inputValue}
        onInputChange={(v) => setInputValue(v)}
        menuIsOpen={false}
        onKeyDown={handleKeyDown}
        onChange={(_, meta) => {
          if (meta.action !== 'remove-value') return;
          setValue(
            name,
            values.filter((v) => v !== meta.removedValue.value)
          );
        }}
        value={values.map(toSelection)}
        styles={{
          control: () => ({
            borderWidth: 0,
          }),
        }}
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
