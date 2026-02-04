import Dialog from 'components/Dialog/Dialog';
import { FormattedMessage, useIntl } from 'react-intl';
import { messages } from './messages';
import Button from 'components/Button/Button';
import { SyntheticVariantTwinConfig } from 'api-gen/api';
import dayjs from 'dayjs';
import VariantTwinPillStatus from '../VariantTwinPillStatus';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';
import { RESULT_DATE_FORMAT } from './constants';
import ProgressBar from 'components/ProgressBar/ProgressBar';
import { VariantTwinWithGenericConfig } from 'models/variantTwins';

interface ViewProgressModalProps {
  variantTwin: VariantTwinWithGenericConfig<SyntheticVariantTwinConfig>;
  open?: boolean;
  onClose?: () => void;
}

const progressSteps = ['Submitting', 'Fitting', 'Sampling', 'Evaluating'];

export default function ViewProgressModal({
  open = true,
  onClose,
  variantTwin,
}: ViewProgressModalProps) {
  const intl = useIntl();

  const renderTopSection = () => {
    const startDate = variantTwin.task?.startDate;
    const endDate = variantTwin.task?.endDate;

    return (
      <div className="flex gap-10 text-[14px]">
        <div>
          <span className="text-primary-gray-300">
            <FormattedMessage {...messages.statusLabel} />
          </span>
          <div>
            <VariantTwinPillStatus size="S" variantTwin={variantTwin} />
          </div>
        </div>

        <div>
          <span className="text-primary-gray-300">
            <FormattedMessage {...messages.startTimeLabel} />
          </span>
          <div>
            {startDate ? dayjs(startDate).format(RESULT_DATE_FORMAT) : NO_VALUE_PLACEHOLDER}
          </div>
        </div>

        <div>
          <span className="text-primary-gray-300">
            <FormattedMessage {...messages.endTimeLabel} />
          </span>
          <div>{endDate ? dayjs(endDate).format(RESULT_DATE_FORMAT) : NO_VALUE_PLACEHOLDER}</div>
        </div>
      </div>
    );
  };

  const renderProgressSection = () => {
    const progressUpdate = variantTwin.config.progressUpdate;
    let currentBarDefaultProgress = progressUpdate ? 100 : 0;

    return (
      <div className="flex flex-col mt-5">
        {progressSteps.map((step) => {
          const isCurrentStep = progressUpdate?.stage === step;

          const progress = isCurrentStep
            ? Math.round(
                (100 * (progressUpdate?.currentStep as number)) /
                  (progressUpdate?.totalSteps as number)
              )
            : currentBarDefaultProgress;

          if (isCurrentStep) currentBarDefaultProgress = 0;

          return (
            <div key={step} className="flex gap-4 items-center mt-5">
              <span className="min-w-[80px]">{step}</span>
              <ProgressBar progress={progress} progressColor="bg-primary-blue-700" />
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <Dialog
      title={intl.formatMessage(messages.viewProgressTitle)}
      actions={
        <Button onClick={onClose} variant="outlined">
          <FormattedMessage {...messages.closeButtonText} />
        </Button>
      }
      open={open}
      onClose={onClose}
    >
      <div>
        {renderTopSection()}
        {renderProgressSection()}
      </div>
    </Dialog>
  );
}
