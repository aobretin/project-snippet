import Dialog from 'components/Dialog/Dialog';
import { FormattedMessage, useIntl } from 'react-intl';
import { messages } from './messages';
import Button from 'components/Button/Button';
import { ConnectorsFormInputValues, Source } from 'models/connectors';
import FormWrapper from 'components/form/FormWrapper';
import { useForm } from 'react-hook-form';
import { useExportVariantTwinResult } from 'query/variantTwins/mutations';
import { createDataForConnectors } from 'lib/connectors';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';
import { withFormattedApiError } from 'query/api';
import ConnectorsWrapper from 'components/Connectors/ConnectorsWrapper';

interface ExportVariantTwinModalProps {
  variantTwinId: string;
  open: boolean;
  onClose: () => void;
}

type VariantTwinExportFormValues = { source: Source } & ConnectorsFormInputValues;

export default function ExportVariantTwinModal({
  open = true,
  onClose,
  variantTwinId,
}: ExportVariantTwinModalProps) {
  const intl = useIntl();
  const { addNotification } = useNotifications();

  const { mutate: startExport, isPending: isLoading } = useExportVariantTwinResult();

  const handleStartExport = (values: VariantTwinExportFormValues) => {
    startExport(
      {
        variantTwinId,
        exportConfig: createDataForConnectors(values),
      },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.exportSuccessMessage),
            testId: 'variant-twin-export-notification-success',
            type: NotificationTypes.SUCCESS,
          });

          onClose();
        },
        onError: withFormattedApiError(({ errorMessage }) => {
          addNotification({
            message: `${intl.formatMessage(messages.networkError)}. ${errorMessage}.`,
            type: NotificationTypes.ERROR,
          });
        }),
      }
    );
  };

  const form = useForm<VariantTwinExportFormValues>({
    mode: 'onChange',
    shouldUnregister: true,
  });

  const { isValid } = form.formState;

  return (
    <Dialog
      size="md"
      title={intl.formatMessage(messages.exportTitle)}
      actions={
        <>
          <Button onClick={onClose} variant="outlined" className="mr-2">
            <FormattedMessage {...messages.closeButtonText} />
          </Button>
          <Button onClick={form.handleSubmit(handleStartExport)} disabled={!isValid || isLoading}>
            <FormattedMessage {...messages.startButtonText} />
          </Button>
        </>
      }
      open={open}
      onClose={onClose}
    >
      <FormWrapper form={form}>
        <ConnectorsWrapper
          sourceSelectLabel={messages.outputTypeSelect}
          excludedSourceOptions={[Source.URL, Source.DATASETS]}
          sourceOptionsProps={{
            [Source.CSV]: { hasUpload: false },
            [Source.JDBC]: { includeWhereClause: false },
          }}
        />
      </FormWrapper>
    </Dialog>
  );
}
