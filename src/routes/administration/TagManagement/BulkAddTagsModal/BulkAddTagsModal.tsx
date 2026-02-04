import { useRouteLoaderData } from 'react-router';
import { FormattedMessage, useIntl } from 'react-intl';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { MetaData, MetaDataCategory, ApiErrorResponse, ApiErrorCode } from 'api-gen/api';
import * as yup from 'yup';

import Button from 'components/Button/Button';
import Dialog from 'components/Dialog/Dialog';

import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';
import { withFormattedApiError } from 'query/api';
import { ROOT_LOADER } from 'router/ids';

import { messages } from './messages';
import { useMetaData } from 'hooks/metaData/useMetaData';
import FormWrapper from 'components/form/FormWrapper';
import FormSelect from 'components/form/FormSelect';
import { RootDataLoaderReturnValue } from 'router/loaders/root';
import FormTextarea from 'components/form/FormTextarea';
import { messages as rootMessages } from '../messages';
import { useState } from 'react';
import { Alert, Typography } from '@material-tailwind/react';

interface BulkAddTagsModalProps {
  onClose?: () => void;
}

interface MetaDataFormValues {
  values: string;
  category: MetaDataCategory;
}

interface AddMultipleMetaDataSummaryFormattedResponse {
  successCount: number;
  notAdded: {
    value: string;
    reason: ApiErrorResponse;
  }[];
}

const parseTagList = (tagList: string, category: MetaDataCategory): MetaData[] => {
  const tags = tagList
    .split('\n')
    .map((t) => t.trim())
    .filter((t) => t.length > 0);
  return Array.from(new Set(tags)).map((t) => ({ value: t, category }));
};

export default function BulkAddTagsModal({ onClose }: BulkAddTagsModalProps) {
  const intl = useIntl();
  const { featureFlags } = useRouteLoaderData(ROOT_LOADER) as RootDataLoaderReturnValue;
  const { addNotification } = useNotifications();
  const [addMultiResponse, setAddMultiResponse] =
    useState<AddMultipleMetaDataSummaryFormattedResponse>();

  const {
    handleAddMultipleMetaData,
    createMetaDataLabels,
    isLoading: isLoadingAddMulti,
  } = useMetaData();

  const form = useForm<MetaDataFormValues>({
    mode: 'onChange',
    defaultValues: {
      values: '',
      category: MetaDataCategory.Tag,
    },
    resolver: yupResolver(
      yup.object().shape({
        values: yup.string().required(intl.formatMessage(messages.tagNameRequired)),
        category: yup.mixed<MetaDataCategory>().oneOf(Object.values(MetaDataCategory)).required(),
      })
    ),
  });

  const { isValid } = form.formState;
  const messageClasses = 'flex rounded font-medium';

  const handleAddTags = (tagValues: MetaDataFormValues) => {
    const newTags = parseTagList(tagValues.values, tagValues.category);

    handleAddMultipleMetaData(newTags, {
      onSuccess(multiTagsResponse) {
        const successCount = multiTagsResponse.metaDataCollection.length;

        setAddMultiResponse({
          successCount,
          notAdded: multiTagsResponse.metaDataCollectionNotAdded.map(({ metaData, reason }) => ({
            value: metaData.value as string,
            reason: reason as ApiErrorResponse,
          })),
        });
      },
      onError: withFormattedApiError(({ errorMessage }) => {
        addNotification({
          message: `${intl.formatMessage(messages.networkError)}. ${errorMessage}.`,
          type: NotificationTypes.ERROR,
        });
        onClose?.();
      }),
    });
  };

  const renderSummary = () => {
    const parseError = (error: ApiErrorResponse) => {
      if (error.errorCode === ApiErrorCode.DocumentNotUnique) {
        return <FormattedMessage {...messages.duplicateTagError} />;
      }
      return (
        <FormattedMessage {...messages.importTagError} values={{ error: error.errorMessage }} />
      );
    };

    const successMessage = (
      <Alert className={`${messageClasses} bg-notification-success`}>
        <Typography className="font-medium">
          <FormattedMessage {...messages.successHeader} />
        </Typography>
        <FormattedMessage
          {...messages.successDetails}
          values={{ count: addMultiResponse?.successCount }}
        />
      </Alert>
    );

    return (
      <>
        {!!addMultiResponse?.successCount && successMessage}
        {addMultiResponse?.notAdded?.map(({ value, reason }) => (
          <Alert key={value} className={`${messageClasses} bg-notification-error mt-3`}>
            <Typography className="font-medium">
              <FormattedMessage {...messages.importTagErrorHeader} values={{ tag: value }} />
            </Typography>
            {parseError(reason)}
          </Alert>
        ))}
      </>
    );
  };

  const renderForm = () => (
    <FormWrapper form={form}>
      <FormTextarea
        label={intl.formatMessage(messages.tagsNameLabel)}
        name="values"
        rows={10}
        required
      />
      <FormSelect
        name="category"
        label={intl.formatMessage(messages.categoryLabel)}
        options={createMetaDataLabels(rootMessages, intl, featureFlags.enableSdsOnly as boolean)}
      />
    </FormWrapper>
  );

  const actions = () => (
    <div className="flex gap-2">
      <Button variant="outlined" onClick={onClose}>
        <FormattedMessage
          {...(addMultiResponse ? messages.closeBtnText : messages.cancelBtnText)}
        />
      </Button>
      {!addMultiResponse && (
        <Button
          disabled={!isValid || isLoadingAddMulti}
          isLoading={isLoadingAddMulti}
          onClick={form.handleSubmit(handleAddTags)}
        >
          <FormattedMessage {...messages.importBtnText} />
        </Button>
      )}
    </div>
  );

  return (
    <Dialog
      title={intl.formatMessage(messages.title)}
      actions={actions()}
      open={true}
      onClose={onClose}
      size="xs"
    >
      {addMultiResponse ? renderSummary() : renderForm()}
    </Dialog>
  );
}
