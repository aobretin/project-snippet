import Input from 'components/Input/Input';
import Dialog, { DialogProps } from './Dialog';
import { FormattedMessage, useIntl } from 'react-intl';
import { messages } from './messages';
import { useState } from 'react';
import Button from 'components/Button/Button';

export interface ConfirmDialogProps extends Omit<DialogProps, 'children' | 'actions'> {
  hasConfirm?: boolean;
  text?: string;
  confirmWord?: string;
  confirmButtonText: string;
  confirmButtonClassName?: string;
  confirmButtonIsLoading?: boolean;
  confirmButtonAction: () => void;
  'data-testid'?: string;
}

export default function ConfirmDialog({
  hasConfirm = true,
  confirmWord = 'DELETE',
  text,
  confirmButtonText,
  confirmButtonClassName,
  confirmButtonAction,
  confirmButtonIsLoading,
  'data-testid': dataTestId,
  onClose,
  ...dialogProps
}: ConfirmDialogProps) {
  const intl = useIntl();
  const [confirm, setConfirm] = useState<string>('');

  const isConfirmDisabled = hasConfirm && confirm !== confirmWord;

  const handleClose = () => {
    setConfirm('');
    onClose?.();
  };

  return (
    <Dialog
      data-testid={dataTestId}
      size="xs"
      actions={
        <div className="flex gap-2">
          <Button size="S" onClick={handleClose} variant="outlined">
            <FormattedMessage {...messages.cancelBtnLabel} />
          </Button>

          <Button
            isLoading={confirmButtonIsLoading}
            disabled={confirmButtonIsLoading || isConfirmDisabled}
            size="S"
            className={confirmButtonClassName}
            onClick={confirmButtonAction}
          >
            {confirmButtonText}
          </Button>
        </div>
      }
      onClose={handleClose}
      {...dialogProps}
    >
      {text && <p className="mb-7">{text}</p>}

      {hasConfirm && (
        <div className="max-w-[200px]">
          <span className="font-medium mb-1.5 block">
            <FormattedMessage {...messages.confirmDialogWordLabel} values={{ word: confirmWord }} />
          </span>
          <Input
            onPaste={(e) => e.preventDefault()}
            data-testid="confirm-input"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            name="confirm"
            label={intl.formatMessage(messages.confirmDialogLabel)}
          />
        </div>
      )}
    </Dialog>
  );
}
