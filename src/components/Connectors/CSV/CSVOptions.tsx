import FormInput from 'components/form/FormInput';
import FormCheckbox from 'components/form/FormCheckbox';
import FormSelect from 'components/form/FormSelect';
import { useIntl } from 'react-intl';
import { messages } from './messages';
import { JAVA_ENCODINGS, LINE_ENDINGS_OPTIONS } from './constants';

export default function CsvOptions() {
  const intl = useIntl();
  return (
    <>
      <div className="flex flex-row gap-4">
        <FormInput
          label={intl.formatMessage(messages.delimiter)}
          name="delimiter"
          defaultValue=","
          rules={{ required: intl.formatMessage(messages.delimiterRequiredError) }}
          required
        />
        <FormInput
          label={intl.formatMessage(messages.quoteCharacter)}
          name="quoteCharacter"
          defaultValue={'"'}
          rules={{ required: intl.formatMessage(messages.quoteRequiredError) }}
          required
        />
        <FormInput
          label={intl.formatMessage(messages.escapeCharacter)}
          name="escapeCharacter"
          defaultValue={'\\'}
          rules={{ required: intl.formatMessage(messages.escapeRequiredError) }}
          required
        />
      </div>
      <div className="flex flex-row gap-4">
        <FormSelect
          name="encoding"
          label={intl.formatMessage(messages.encoding)}
          required
          defaultValue="UTF-8"
          options={JAVA_ENCODINGS}
        />
        <FormSelect
          name="lineEndings"
          defaultValue={LINE_ENDINGS_OPTIONS[0].value}
          label={intl.formatMessage(messages.lineEndings)}
          required
          options={LINE_ENDINGS_OPTIONS}
        />
      </div>
      <div className="-ml-2">
        <FormCheckbox
          label={intl.formatMessage(messages.firstRowColumnNames)}
          name="header"
          defaultValue
          defaultChecked
        />
      </div>
    </>
  );
}
