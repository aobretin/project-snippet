import Datepicker, { DatepickerProps } from 'components/Datepicker/Datepicker';
import { Rules } from 'models/global';
import { useFormContext, Controller } from 'react-hook-form';

interface FormDatepickerProps extends DatepickerProps {
  name: string;
  rules?: Rules;
  customOnChange?: (dates: Date[]) => void;
}

const formatDateToArray = (date: string | string[]) => {
  return Array.isArray(date) ? date : [date];
};

export default function FormDatepicker(props: FormDatepickerProps) {
  const { control } = useFormContext();
  const { name, rules, defaultDates = [], customOnChange, ...rest } = props;

  return (
    <Controller
      control={control}
      defaultValue={defaultDates}
      name={name}
      rules={rules}
      render={({ field: { ref: _ref, value, onChange, ...restOfField } }) => {
        return (
          <Datepicker
            onChange={(date) => {
              customOnChange ? customOnChange(date) : onChange(date);
            }}
            defaultDates={value ? formatDateToArray(value).map((date) => new Date(date)) : []}
            {...restOfField}
            {...rest}
          />
        );
      }}
    />
  );
}
