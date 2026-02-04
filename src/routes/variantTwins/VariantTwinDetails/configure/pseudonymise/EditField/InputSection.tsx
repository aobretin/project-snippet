import { Field, InputSourceType, MetaData, MetaDataCategory, VariantTwin } from 'api-gen/api';
import Chip from 'components/Chip/Chip';
import { SelectOption } from 'components/Select/Select';
import Body2 from 'components/Text/Body2';
import H2 from 'components/Text/H2';
import TruncatedText from 'components/TruncatedText/TruncatedText';
import FormSelect from 'components/form/FormSelect';
import FormSwitch from 'components/form/FormSwitch';
import { ReactNode, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { capitalize } from './helpers';
import { FormattedMessage, useIntl } from 'react-intl';
import { messages } from './messages';
import { extractMetaDataValuesAndJoin } from 'lib/metaData';
import { Tooltip } from '@material-tailwind/react';
import Button from 'components/Button/Button';

type InputSectionProps = {
  variantTwin: VariantTwin;
};

export default function InputSection({ variantTwin }: InputSectionProps) {
  const intl = useIntl();

  const form = useFormContext();
  const [inputField, fieldSource, protectionRuleId, linkField] = form.watch([
    'inputField',
    'fieldSource',
    'protectionRuleId',
    'linkField',
  ]);
  const [popupOpen, setPopupOpen] = useState<boolean>(false);

  const relinkInfo = variantTwin.dataSet?.variantTwinRelinkSource;
  const fields =
    (fieldSource === InputSourceType.InputData
      ? variantTwin.dataSet?.schema?.fields
      : relinkInfo?.variantTwin.dataSet?.schema?.fields) || [];

  const schemaField = fields.find((f) => f['name'] === inputField);
  const inputTypes: string[] = schemaField?.['type'] || [];
  const fieldTags: MetaData[] = schemaField?.['tags'] || [];

  const inputSourceOptions = relinkInfo
    ? [
        {
          label: relinkInfo.variantTwin.name,
          value: InputSourceType.OriginalRecord,
        },
        {
          label: variantTwin.name,
          value: InputSourceType.InputData,
        },
      ]
    : [];

  const toggleLinkFieldColumn = (e) => {
    const isLinkedFieldChecked = e.target.checked;

    if (protectionRuleId) {
      setPopupOpen(true);
    } else {
      form.setValue('linkField', isLinkedFieldChecked);
    }
  };

  const cancelContinue = () => {
    setPopupOpen(false);
  };

  const continueWithLinkField = () => {
    form.setValue('linkField', !linkField);
    form.setValue('protectionRuleId', '');
    form.trigger('protectionRuleId');
    setPopupOpen(false);
  };

  return (
    <>
      <H2>
        <FormattedMessage {...messages.input} />
      </H2>
      {relinkInfo && (
        <FormSelect
          name="fieldSource"
          options={inputSourceOptions}
          label={intl.formatMessage(messages.inputFieldSourceDropdownLabel)}
          disabled
        />
      )}
      <FormSelect
        name="inputField"
        options={fields.map(toOption)}
        label={intl.formatMessage(messages.inputField)}
        disabled
      />
      <section className="flex flex-col">
        <Body2 className="text-primary-gray-300">
          <FormattedMessage {...messages.inputDataType} />
        </Body2>
        {inputTypes.map(capitalize).join(', ')}
      </section>
      <section className="flex flex-col">
        <Body2 className="text-primary-gray-300">
          <FormattedMessage {...messages.fieldTypeTags} />
        </Body2>
        <div>{toTags(fieldTags)}</div>
      </section>
      <section className="flex flex-col">
        <Body2 className="text-primary-gray-300">
          <FormattedMessage {...messages.jurisdictions} />
        </Body2>
        <TruncatedText
          multiLine={2}
          text={extractMetaDataValuesAndJoin(variantTwin.project.jurisdictions)}
        />
      </section>
      <section className="flex flex-col">
        <Body2 className="text-primary-gray-300">
          <FormattedMessage {...messages.useCases} />
        </Body2>
        <TruncatedText
          multiLine={2}
          text={extractMetaDataValuesAndJoin(variantTwin.project.useCases)}
        />
      </section>
      <section className="flex flex-col">
        <Body2 className="text-primary-gray-300">
          <FormattedMessage {...messages.recipients} />
        </Body2>
        <TruncatedText
          multiLine={2}
          text={extractMetaDataValuesAndJoin(variantTwin.project.recipients)}
        />
      </section>

      <Tooltip
        open={popupOpen}
        className="bg-white border border-primary-gray-100 max-w-[200px] font-bold text-black text-[14px]"
        placement="top-right"
        content={
          <>
            <div className="bg-white">
              <p className="uppecase mb-4 text-[12px]">
                <FormattedMessage {...messages.linkFieldCheckWarning} />
              </p>
            </div>
            <div className="flex justify-between">
              <Button onClick={cancelContinue} variant="outlined" size="S">
                <FormattedMessage {...messages.cancelPopupBtnText} />
              </Button>

              <Button onClick={continueWithLinkField} size="S">
                <FormattedMessage {...messages.continuePopupBtnText} />
              </Button>
            </div>
          </>
        }
      >
        <span>
          <FormSwitch
            onChange={toggleLinkFieldColumn}
            label={intl.formatMessage(messages.linkField)}
            name="linkField"
            disableDefaultOnChange
          />
        </span>
      </Tooltip>
    </>
  );
}

function toOption(field: Field): SelectOption {
  return { label: field['name'], value: field['name'] };
}

function fieldTypeTags(md: MetaData): boolean {
  return md.category === MetaDataCategory.FieldType;
}

function toTag(md: MetaData): ReactNode {
  return <Chip variant="outlined" className="mr-1 mb-1" key={md._id} value={md.value} />;
}

function toTags(md: MetaData[]): ReactNode {
  return md.filter(fieldTypeTags).map(toTag);
}
