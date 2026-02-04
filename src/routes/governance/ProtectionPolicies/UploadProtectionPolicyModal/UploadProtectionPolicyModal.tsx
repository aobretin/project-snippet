import { FormattedMessage, useIntl } from 'react-intl';

import Button from 'components/Button/Button';
import Dialog from 'components/Dialog/Dialog';

import { messages } from './messages';
import { FormProvider, useForm } from 'react-hook-form';
import FormFileUploader from 'components/form/FormFileUploader/FormFileUploader';

interface UploadProtectionPolicyModalProps {
  onClose?: () => void;
  onFileUpload: (files: File) => void;
}

export default function UploadProtectionPolicyModal({
  onClose,
  onFileUpload,
}: UploadProtectionPolicyModalProps) {
  const intl = useIntl();
  const form = useForm<{ files: File[] }>();

  console.log(form.watch());

  return (
    <Dialog
      title={intl.formatMessage(messages.title)}
      actions={
        <div className="flex gap-2">
          <Button onClick={onClose} variant="outlined">
            <FormattedMessage {...messages.cancelButtonText} />
          </Button>
          <Button variant="ghost" onClick={() => onFileUpload(form.getValues().files[0])}>
            <FormattedMessage {...messages.uploadFileButtonText} />
          </Button>
        </div>
      }
      onClose={onClose}
      size="sm"
      open
    >
      <FormProvider {...form}>
        <FormFileUploader acceptedFiles=".rego,.json" />
      </FormProvider>
    </Dialog>
  );
}
