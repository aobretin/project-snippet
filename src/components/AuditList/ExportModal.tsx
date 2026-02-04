import Button from 'components/Button/Button';
import { FormattedMessage, useIntl } from 'react-intl';
import { messages } from './messages';
import Dialog from 'components/Dialog/Dialog';
import Radio from 'components/Radio/Radio';
import { useState } from 'react';

interface ExportModalProps {
  open: boolean;
  onClose(): void;
  onConfirm(filtering?: boolean): void;
}

export default function ExportModal({ open, onClose, onConfirm }: ExportModalProps) {
  const intl = useIntl();
  const [isFiltering, setIsFiltering] = useState<boolean>(false);

  return (
    <Dialog
      size="sm"
      title={intl.formatMessage(messages.exportModalTitle)}
      actions={
        <div className="flex flex-col w-full">
          <div className="flex justify-end gap-2 mb-4">
            <Button onClick={onClose} variant="outlined">
              <FormattedMessage {...messages.cancel} />
            </Button>
            <Button onClick={() => onConfirm(isFiltering)}>
              <FormattedMessage {...messages.confirm} />
            </Button>
          </div>
          <span className="font-medium">
            <FormattedMessage {...messages.infoMessage} />
          </span>
        </div>
      }
      open={open}
      onClose={onClose}
    >
      <div>
        <Radio
          disabled
          id="export-modal-current-data-radio"
          name="radioGroup"
          label={intl.formatMessage(messages.exportCurrentDataLabel)}
          onChange={() => setIsFiltering(false)}
          defaultChecked={isFiltering}
        />

        <Radio
          id="export-modal-all-data-radio"
          defaultChecked={!isFiltering}
          label={intl.formatMessage(messages.exportAllLabel)}
          name="radioGroup"
          onChange={() => setIsFiltering(false)}
        />
      </div>
    </Dialog>
  );
}
