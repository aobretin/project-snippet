import { useRouteLoaderData } from 'react-router';
import { FormattedMessage, useIntl } from 'react-intl';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

import { MetaDataCategory } from 'api-gen/api';
import { ProtectionRule } from 'api-gen';
import Button from 'components/Button/Button';
import Dialog from 'components/Dialog/Dialog';
import FormInput from 'components/form/FormInput';
import FormMetaDataSelector from 'components/form/FormMetaDataSelector';
import FormTextarea from 'components/form/FormTextarea';
import FormWrapper from 'components/form/FormWrapper';
import { MAX_INPUT_NAME_LENGTH } from 'lib/constants';
import { makeMetaDataOptions } from 'lib/system';
import { PROTECTION_RULE_DETAILS } from 'router/ids';

import { useGetExistingConfigurationValues, useSubmitUpdate } from '../CreateProtectionRule/wizard';
import { messages } from './messages';

interface EditProtectionRuleProps {
  onClose?: () => void;
}
export default function EditProtectionRule({ onClose }: EditProtectionRuleProps) {
  const intl = useIntl();
  const { data: protectionRule } = (useRouteLoaderData(PROTECTION_RULE_DETAILS) ?? {}) as {
    data: ProtectionRule;
  };
  const submit = useSubmitUpdate();
  const existingConfigurationValues = useGetExistingConfigurationValues(protectionRule);

  const form = useForm({
    mode: 'onChange',
    defaultValues: {
      ...existingConfigurationValues,
      jurisdictions: makeMetaDataOptions(protectionRule.jurisdictions),
      useCases: makeMetaDataOptions(protectionRule.useCases),
      fieldTypeTags: makeMetaDataOptions(protectionRule.fieldTags),
    },
    resolver: yupResolver(
      yup.object().shape({
        name: yup.string().required(intl.formatMessage(messages.nameRequired)),
      })
    ),
  });

  const {
    handleSubmit,
    formState: { isValid },
  } = form;

  const actions = (
    <div className="flex gap-2">
      <Button variant="outlined" onClick={onClose}>
        <FormattedMessage {...messages.cancel} />
      </Button>
      <Button onClick={handleSubmit(submit)} disabled={!isValid}>
        <FormattedMessage {...messages.save} />
      </Button>
    </div>
  );

  return (
    <Dialog
      title={intl.formatMessage(messages.editTitle)}
      actions={actions}
      open={true}
      onClose={onClose}
      size={'xs'}
      customClassName="max-h-[95%] overflow-auto"
    >
      <div className="max-w-[900px]">
        <FormWrapper form={form}>
          <FormInput
            label={intl.formatMessage(messages.name)}
            name="name"
            maxLength={MAX_INPUT_NAME_LENGTH}
            required
          />
          <FormTextarea
            label={intl.formatMessage(messages.description)}
            name="description"
            maxLength={MAX_INPUT_DESCRIPTION_LENGTH}
          />
          <FormMetaDataSelector
            placeholder={intl.formatMessage(messages.jurisdictions)}
            name="jurisdictions"
            type={MetaDataCategory.Jurisdiction}
            isMulti
          />
          <FormMetaDataSelector
            placeholder={intl.formatMessage(messages.useCases)}
            name="useCases"
            type={MetaDataCategory.UseCase}
            isMulti
          />
          <FormMetaDataSelector
            placeholder={intl.formatMessage(messages.fieldTypeTags)}
            name="fieldTypeTags"
            type={MetaDataCategory.FieldType}
            isMulti
          />
        </FormWrapper>
      </div>
    </Dialog>
  );
}
