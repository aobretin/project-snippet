import Dialog from 'components/Dialog/Dialog';
import { FormattedMessage, useIntl } from 'react-intl';
import { messages } from './messages';
import Button from 'components/Button/Button';
import FormWrapper from 'components/form/FormWrapper';
import FormFileUploader from 'components/form/FormFileUploader/FormFileUploader';
import { useForm, useFormContext } from 'react-hook-form';
import { useImportDetectionProfileConfig } from 'query/detectionProfiles/mutations';
import { NotificationTypes } from 'models/notifications';
import { useNotifications } from 'lib/contexts/notifications';
import {
  DetectionProfileFormValues,
  mapProfileToDefaultValues,
} from './ViewDetectionProfileDetails';

interface ImportConfigurationModalProps {
  profileId: string;
  open: boolean;
  onClose: () => void;
}

export default function ImportConfigurationModal({
  open,
  profileId,
  onClose,
}: ImportConfigurationModalProps) {
  const intl = useIntl();
  const { reset } = useFormContext<DetectionProfileFormValues>();

  const { addNotification } = useNotifications();
  const { mutate: startImportDetectionProfileConfig, isPending } =
    useImportDetectionProfileConfig();

  const form = useForm({
    mode: 'all',
    defaultValues: {
      files: [],
    },
  });

  const handleImport = () => {
    const reader = new FileReader();
    const file = form.getValues('files')[0] as File;

    reader.onload = function (e) {
      const contents = e.target?.result;
      const jsonConfig = JSON.parse(contents as string);

      startImportDetectionProfileConfig(
        {
          profileId,
          configuration: jsonConfig,
        },
        {
          onSuccess(newProfile) {
            addNotification({
              message: intl.formatMessage(messages.successDetectionProfileImport),
              type: NotificationTypes.SUCCESS,
            });
            reset(mapProfileToDefaultValues(newProfile));
            onClose();
          },
          onError() {
            addNotification({
              message: intl.formatMessage(messages.networkErrorImport),
              type: NotificationTypes.ERROR,
            });
          },
        }
      );
    };

    reader.readAsText(file);
  };

  const { isValid } = form.formState;

  return (
    <Dialog
      open={open}
      size="md"
      title={intl.formatMessage(messages.importModalTitle)}
      actions={
        <div className="flex gap-2">
          <Button size="S" variant="outlined" onClick={onClose}>
            <FormattedMessage {...messages.cancelButtonText} />
          </Button>

          <Button size="S" disabled={!isValid || isPending} onClick={handleImport}>
            <FormattedMessage {...messages.importButtonText} />
          </Button>
        </div>
      }
    >
      <FormWrapper form={form}>
        <FormFileUploader acceptedFiles=".json" />
      </FormWrapper>
    </Dialog>
  );
}
