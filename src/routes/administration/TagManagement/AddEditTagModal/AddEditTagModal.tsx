import { useRouteLoaderData } from 'react-router';
import { FormattedMessage, useIntl } from 'react-intl';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { MetaData, MetaDataCategory } from 'api-gen/api';
import * as yup from 'yup';

import Button from 'components/Button/Button';
import Dialog from 'components/Dialog/Dialog';
import FormInput from 'components/form/FormInput';
import FormWrapper from 'components/form/FormWrapper';
import FormSelect from 'components/form/FormSelect';
import { useMetaData } from 'hooks/metaData/useMetaData';
import { MAX_INPUT_NAME_LENGTH } from 'lib/constants';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';
import { withFormattedApiError } from 'query/api';
import { ROOT_LOADER } from 'router/ids';
import { RootDataLoaderReturnValue } from 'router/loaders/root';

import { messages as rootMessages } from '../messages';
import { messages } from './messages';

interface AddEditTagModalProps {
  onClose?: () => void;
  editTag?: MetaData | null;
}

type MetaDataFormValues = Pick<MetaData, 'value' | 'category'>;

export default function AddEditTagModal({ onClose, editTag }: AddEditTagModalProps) {
  const intl = useIntl();
  const { featureFlags } = useRouteLoaderData(ROOT_LOADER) as RootDataLoaderReturnValue;
  const { addNotification } = useNotifications();
  const {
    handleAddMetaData,
    handleReplaceMetaData,
    createMetaDataLabels,
    isLoading: isLoadingCreateNew,
  } = useMetaData();
  const isEdit = !!editTag;

  const form = useForm<MetaDataFormValues>({
    mode: 'onChange',
    defaultValues: {
      value: editTag?.value ?? '',
      category: editTag?.category ?? MetaDataCategory.Tag,
    },
    resolver: yupResolver(
      yup.object().shape({
        value: yup.string().required(intl.formatMessage(messages.tagNameRequired)),
        category: yup.mixed<MetaDataCategory>().oneOf(Object.values(MetaDataCategory)).required(),
      })
    ),
  });

  const { isValid } = form.formState;

  const handleAddTag = (tagValues: MetaDataFormValues) => {
    handleAddMetaData(tagValues.value, tagValues.category, {
      onSuccess() {
        addNotification({
          message: intl.formatMessage(messages.createSuccessMessage),
          testId: 'tag-create-notification-success',
          type: NotificationTypes.SUCCESS,
        });

        onClose?.();
      },
      onError: withFormattedApiError(({ errorMessage }) => {
        addNotification({
          message: `${intl.formatMessage(messages.networkError)} ${errorMessage}.`,
          type: NotificationTypes.ERROR,
        });
      }),
    });
  };

  const handleEditTag = (tagValues: MetaDataFormValues) => {
    handleReplaceMetaData(editTag?._id as string, tagValues.value, tagValues.category, {
      onSuccess() {
        addNotification({
          message: intl.formatMessage(messages.editSuccessMessage),
          testId: 'tag-edit-notification-success',
          type: NotificationTypes.SUCCESS,
        });

        onClose?.();
      },
      onError: withFormattedApiError(({ errorMessage }) => {
        addNotification({
          message: `${intl.formatMessage(messages.networkErrorEdit)}. ${errorMessage}.`,
          type: NotificationTypes.ERROR,
        });
      }),
    });
  };

  const actions = (
    <div className="flex gap-2">
      <Button variant="outlined" onClick={onClose}>
        <FormattedMessage {...messages.cancelBtnText} />
      </Button>
      <Button
        disabled={!isValid || isLoadingCreateNew}
        isLoading={isLoadingCreateNew}
        onClick={form.handleSubmit(isEdit ? handleEditTag : handleAddTag)}
      >
        <FormattedMessage {...messages.saveBtnText} />
      </Button>
    </div>
  );

  return (
    <Dialog
      title={intl.formatMessage(isEdit ? messages.editTagTitle : messages.addTagTitle)}
      actions={actions}
      open={true}
      onClose={onClose}
      size="xs"
    >
      <FormWrapper form={form}>
        <FormInput
          label={intl.formatMessage(messages.tagNameLabel)}
          name="value"
          maxLength={MAX_INPUT_NAME_LENGTH}
          required
        />
        <FormSelect
          disabled={isEdit}
          name="category"
          label={intl.formatMessage(messages.categoryLabel)}
          options={createMetaDataLabels(rootMessages, intl, featureFlags.enableSdsOnly as boolean)}
          hint={isEdit ? intl.formatMessage(messages.editCategoryHint) : undefined}
          required
        />
      </FormWrapper>
    </Dialog>
  );
}
