import Button from 'components/Button/Button';
import { FormattedMessage, useIntl } from 'react-intl';
import { messages } from './messages';
import Dialog from 'components/Dialog/Dialog';
import FormDatepicker from 'components/form/FormDatepicker';
import { useForm } from 'react-hook-form';
import FormWrapper from 'components/form/FormWrapper';

interface ExportModalProps {
  open: boolean;
  onClose(): void;
  onConfirm(dateFrom: Date, dateTo: Date): void;
}

export default function UsageReportModal({ open, onClose, onConfirm }: ExportModalProps) {
  const intl = useIntl();
  const form = useForm({
    defaultValues: {
      usageReportDateFrom: [] as Date[],
      usageReportDateTo: [] as Date[],
    },
  });
  const usageReportDateFrom = form.watch('usageReportDateFrom');
  const usageReportDateTo = form.watch('usageReportDateTo');

  return (
    <Dialog
      size="sm"
      title={intl.formatMessage(messages.usageReportModalTitle)}
      actions={
        <div className="flex flex-col w-full">
          <div className="flex justify-end gap-2 mb-4">
            <Button
              onClick={onClose}
              variant="outlined"
              disabled={!usageReportDateFrom.length || !usageReportDateTo.length}
            >
              <FormattedMessage {...messages.cancel} />
            </Button>
            <Button
              onClick={() => onConfirm(usageReportDateFrom[0], usageReportDateTo[0])}
              disabled={!usageReportDateFrom.length || !usageReportDateTo.length}
            >
              <FormattedMessage {...messages.generate} />
            </Button>
          </div>
        </div>
      }
      open={open}
      onClose={onClose}
    >
      <div className="flex flex-col">
        <label
          tabIndex={0}
          className="text-subTitle font-medium leading-4 uppercase text-primary-gray-400 cursor-pointer"
        >
          <FormattedMessage {...messages.range} />
        </label>
        <FormWrapper form={form}>
          <div className="flex">
            <FormDatepicker
              label={intl.formatMessage(messages.chooseStartDatePlaceholder)}
              name="usageReportDateFrom"
              maxDate={
                usageReportDateTo ? new Date(usageReportDateTo as unknown as Date) : undefined
              }
            />
            <div className="h-12 flex items-center p-2">-</div>
            <FormDatepicker
              label={intl.formatMessage(messages.chooseEndDatePlaceholder)}
              minDate={
                usageReportDateFrom ? new Date(usageReportDateFrom as unknown as Date) : undefined
              }
              maxDate={new Date()}
              name="usageReportDateTo"
            />
          </div>
        </FormWrapper>
      </div>
    </Dialog>
  );
}
