import { useEffect, useState } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';

import { messages } from './messages';
import Dialog from 'components/Dialog/Dialog';
import { Alert } from '@material-tailwind/react';
import Button from 'components/Button/Button';

export interface TimeoutModalProps {
  countDownTo: Date;
  onKeepWorking: () => void;
  onLogout: () => void;
  open: boolean;
}

const getTimeRemainingDisplay = (countDownTo: number): string => {
  const pCountDownTo = new Date(countDownTo);
  const nowTime = new Date().getTime();
  const totalSecsRemaining = Math.floor((pCountDownTo.getTime() - nowTime) / 1000);
  const minutesRemaining = Math.floor(totalSecsRemaining / 60);
  const secsRemaining = Math.floor(totalSecsRemaining % 60);
  const padSecs = secsRemaining.toString().padStart(2, '0');
  return `${minutesRemaining}:${padSecs}`;
};

export default function TimeoutModal({
  countDownTo,
  open,
  onKeepWorking,
  onLogout,
}: TimeoutModalProps) {
  const intl = useIntl();
  const [timeRemaining, setTimeRemaining] = useState('...');
  const countDownToMs = countDownTo.valueOf();

  useEffect(() => {
    if (!open) {
      return;
    }
    setTimeRemaining(getTimeRemainingDisplay(countDownToMs));

    let cancelled = false;
    const interval = setInterval(() => {
      if (Date.now() >= countDownToMs) {
        onLogout();
        return;
      }

      if (!cancelled) {
        setTimeRemaining(getTimeRemainingDisplay(countDownToMs));
      }
    }, 1000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [open, countDownToMs, onLogout]);

  return (
    <Dialog
      size="xs"
      open={open}
      onClose={() => {
        onKeepWorking();
        setTimeRemaining('');
      }}
      title={intl.formatMessage(messages.title)}
      actions={
        <div className="flex gap-2">
          <Button size="S" variant="outlined" data-testid="logout-button" onClick={onLogout}>
            <FormattedMessage {...messages.logout} />
          </Button>
          <Button data-testid="keep-working-button" onClick={onKeepWorking}>
            <FormattedMessage {...messages.keepWorking} />
          </Button>
        </div>
      }
    >
      <p className="mb-7">
        <FormattedMessage {...messages.timeoutText} />
      </p>
      <Alert variant="outlined">
        <span>{timeRemaining}</span>
      </Alert>
    </Dialog>
  );
}
