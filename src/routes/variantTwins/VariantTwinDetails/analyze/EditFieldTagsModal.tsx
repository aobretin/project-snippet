import { FormattedMessage, useIntl } from 'react-intl';
import { Field, MetaDataCategory } from 'api-gen/api';

import Button from 'components/Button/Button';
import Dialog from 'components/Dialog/Dialog';
import FormWrapper from 'components/form/FormWrapper';

import { messages } from './messages';
import { useForm } from 'react-hook-form';
import FormMetaDataSelector, { mapOptionsForMetaData } from 'components/form/FormMetaDataSelector';
import { useUpdateSchemaTags } from 'query/dataSet/mutations';
import { MetaDataDropdownOptions } from 'models/metaData';
import { VARIANT_TWIN_DETAILS } from 'router/ids';
import { usePolledVariantTwinDetails } from 'router/loaders/variantTwins';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';

interface EditFieldTagsModalProps {
  onClose?: () => void;
  fieldToEdit: Field;
}

export default function EditFieldTagsModal({ onClose, fieldToEdit }: EditFieldTagsModalProps) {
  const intl = useIntl();
  const { addNotification } = useNotifications();
  const form = useForm({
    defaultValues: {
      tags: mapOptionsForMetaData(fieldToEdit['tags']),
    },
  });
  const { variantTwin } = usePolledVariantTwinDetails(VARIANT_TWIN_DETAILS);
  const { mutate: startUpdateSchemaTags, isPending } = useUpdateSchemaTags();

  const handleUpdateSchemaTags = ({ tags }: { tags: MetaDataDropdownOptions[] }) => {
    const fieldsWithoutEditedOne = (variantTwin.dataSet?.schema?.fields ?? []).filter(
      (field) => field['id'] !== fieldToEdit['id']
    );
    const updatedFields = [
      ...fieldsWithoutEditedOne,
      {
        ...fieldToEdit,
        tags: tags,
      },
    ];

    startUpdateSchemaTags(
      {
        dataSetId: variantTwin.dataSet?.id as string,
        tags: Object.fromEntries(updatedFields.map((field) => [field['name'], field['tags']])),
      },
      {
        onSuccess() {
          addNotification({
            type: NotificationTypes.SUCCESS,
            message: intl.formatMessage(messages.updateFieldTagsSuccess),
          });

          onClose?.();
        },
        onError() {
          addNotification({
            type: NotificationTypes.ERROR,
            message: intl.formatMessage(messages.updateFieldTagsError),
          });
        },
      }
    );
  };

  const actions = (
    <div className="flex gap-2">
      <Button variant="outlined" onClick={onClose}>
        <FormattedMessage {...messages.cancelBtnText} />
      </Button>
      <Button
        disabled={isPending}
        isLoading={isPending}
        onClick={form.handleSubmit(handleUpdateSchemaTags)}
      >
        <FormattedMessage {...messages.saveBtnText} />
      </Button>
    </div>
  );

  return (
    <Dialog
      title={intl.formatMessage(messages.editFieldTagsModalTitle)}
      actions={actions}
      open
      onClose={onClose}
      size="xs"
    >
      <FormWrapper form={form}>
        <FormMetaDataSelector
          placeholder={intl.formatMessage(messages.tagsLabel)}
          name="tags"
          type={MetaDataCategory.FieldType}
          isMulti
        />
      </FormWrapper>
    </Dialog>
  );
}
