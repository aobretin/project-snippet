import { FileType } from 'api-gen/api';
import FormSelect, { ControlledSelectProps } from 'components/form/FormSelect';
import { DropdownOptions } from 'models/global';
import { messages } from './messages';
import { useIntl } from 'react-intl';

export default function FileTypeSelector(props: Omit<ControlledSelectProps, 'options' | 'label'>) {
  const intl = useIntl();
  const { ...restOfProps } = props;

  const options: DropdownOptions[] = Object.values(FileType).map((value) => ({
    value,
    label: intl.formatMessage(messages[value]),
  }));

  return (
    <FormSelect label={intl.formatMessage(messages.fileType)} options={options} {...restOfProps} />
  );
}
