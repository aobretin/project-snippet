import { IntlShape, useIntl } from 'react-intl';
import { messages } from './messages';
import Chip, { ChipProps } from 'components/Chip/Chip';
import { VariantTwin, TaskStatus } from 'api-gen/api';
import { isTaskProcessing } from 'router/loaders/variantTwins';

export const generateVariantTwinTextStatus = (variantTwin: VariantTwin, intl: IntlShape) => {
  if (!variantTwin.task) {
    return intl.formatMessage(messages.variantTwinDraft);
  }

  if (isTaskProcessing(variantTwin)) {
    return intl.formatMessage(messages.variantTwinProcessing);
  } else if (variantTwin.task.status === TaskStatus.Failed) {
    return intl.formatMessage(messages.variantTwinFailed);
  } else if (variantTwin.task.status === TaskStatus.Completed) {
    return intl.formatMessage(messages.variantTwinCompleted);
  } else {
    return intl.formatMessage(messages.variantTwinStopped);
  }
};

export const generateVariantTwinColorStatus = (variantTwin: VariantTwin) => {
  if (!variantTwin.task || variantTwin.task.status === TaskStatus.Stopped) {
    return 'bg-primary-gray-30';
  } else if (isTaskProcessing(variantTwin)) {
    return 'bg-primary-blue-100';
  } else if (variantTwin.task.status === TaskStatus.Failed) {
    return 'bg-secondary-red-50';
  } else {
    return 'bg-secondary-green-50';
  }
};

export default function VariantTwinPillStatus({
  variantTwin,
  size = 'L',
}: {
  variantTwin: VariantTwin;
  size?: ChipProps['size'];
}) {
  const intl = useIntl();

  const pillText = generateVariantTwinTextStatus(variantTwin, intl);
  const pillColor = generateVariantTwinColorStatus(variantTwin);

  return <Chip value={pillText} size={size} className={pillColor} />;
}
