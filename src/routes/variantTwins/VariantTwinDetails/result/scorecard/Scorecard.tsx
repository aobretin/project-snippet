import { VARIANT_TWIN_DETAILS } from 'router/ids';
import { FormattedMessage, IntlShape, useIntl } from 'react-intl';
import { TrashIcon } from '@heroicons/react/24/outline';

import { usePolledVariantTwinDetails } from 'router/loaders/variantTwins';

import { messages } from './messages';
import dayjs from 'dayjs';
import Table, { Header } from 'components/Table/Table';
import { generateVariantTwinTextStatus } from '../../VariantTwinPillStatus';
import { SyntheticVariantTwinConfig, TaskStatus, VariantTwinApproach } from 'api-gen/api';
import Button from 'components/Button/Button';
import { PropsWithChildren, useState } from 'react';
import ViewProgressModal from '../ViewProgressModal';
import { RESULT_DATE_FORMAT } from '../constants';
import { convertScores, getPrivacyRiskColor, TViewScore } from '../scoreUtils';
import { useParams } from 'react-router';
import {
  useDeleteVariantTwinResult,
  useGetVariantTwinSynthesisReport,
} from 'query/variantTwins/mutations';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';
import ConfirmDialog from 'components/Dialog/ConfirmDialog';
import ScoreChart from 'components/ScoreChart/ScoreChart';
import { VariantTwinWithGenericConfig } from 'models/variantTwins';

const generateTableHeader = (intl: IntlShape): Header[] => [
  {
    name: 'status',
    label: intl.formatMessage(messages.taskStatus),
    hideSort: true,
  },
  {
    name: 'processStep',
    label: intl.formatMessage(messages.taskStep),
    hideSort: true,
    width: '15%',
  },
  {
    name: 'startTime',
    label: intl.formatMessage(messages.taskStartTime),
    hideSort: true,
  },
  {
    name: 'endTime',
    label: intl.formatMessage(messages.taskEndTime),
    hideSort: true,
  },
  {
    name: 'result',
    label: intl.formatMessage(messages.taskResult),
    hideSort: true,
    width: '15%',
  },
  {
    name: 'actions',
    label: '',
    hideSort: true,
  },
];

const PieContainer = ({ children }: PropsWithChildren) => (
  <div className="flex-1 relative flex-row min-w-[500px]">{children}</div>
);

const PieTitle = ({ children }: PropsWithChildren) => (
  <div className="w-[300px] text-center text-title-2 font-medium mb-2">{children}</div>
);

const SubScore = ({ score }: { score: number | null }) => {
  const color = getPrivacyRiskColor(score);
  return (
    <div className={`font-medium min-w-[40px] inline-block`} style={{ color }}>
      {score}%
    </div>
  );
};

export default function Scorecard() {
  const intl = useIntl();
  const params = useParams();
  const { variantTwin: variantTwinWithAllConfigs, isSimulate } =
    usePolledVariantTwinDetails(VARIANT_TWIN_DETAILS);
  const variantTwin =
    variantTwinWithAllConfigs as VariantTwinWithGenericConfig<SyntheticVariantTwinConfig>;

  const isSynth = variantTwin.type === VariantTwinApproach.Synthetic;
  const isTaskCompleted = variantTwin.task?.status === TaskStatus.Completed;
  const scores = isTaskCompleted ? convertScores(variantTwin.config.evaluation) : null;

  const [isViewProgressModalOpen, setIsViewProgressModalOpen] = useState<boolean>(false);
  const [isDeleteResultModalOpen, setIsDeleteResultModalOpen] = useState<boolean>(false);

  const progressUpdate = variantTwin.config?.progressUpdate;
  const currentProcessStep = progressUpdate
    ? `${progressUpdate.currentStep}/${progressUpdate.totalSteps} (${progressUpdate?.stage})`
    : null;

  const { addNotification } = useNotifications();
  const { mutate: getVariantTwinSynthesisReport } = useGetVariantTwinSynthesisReport();
  const { mutate: deleteVariantTwinResult, isPending: isDeleteLoading } =
    useDeleteVariantTwinResult();

  const handleDeleteVariantTwinResult = () => {
    deleteVariantTwinResult(
      {
        id: variantTwin.id,
      },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.deleteVariantTwinResultSuccessMessage),
            type: NotificationTypes.SUCCESS,
          });
          setIsDeleteResultModalOpen(false);
        },
        onError() {
          addNotification({
            message: intl.formatMessage(messages.deleteVariantTwinResultErrorMessage),
            type: NotificationTypes.ERROR,
          });
        },
      }
    );
  };

  const handleGetSynthesisReport = (id: string | undefined) => {
    if (!id) return null;

    addNotification({
      message: intl.formatMessage(messages.getReportOpeningInfoMessage),
      type: NotificationTypes.INFO,
    });

    getVariantTwinSynthesisReport(id, {
      onSuccess(data) {
        const winUrl = URL.createObjectURL(new Blob([data], { type: 'text/html' }));

        window.open(winUrl);
      },
      onError() {
        addNotification({
          message: intl.formatMessage(messages.getReportErrorMessage),
          type: NotificationTypes.ERROR,
        });
      },
    });
  };

  const renderResultTab = () => {
    if (variantTwin.task?.status === TaskStatus.Completed) {
      return intl.formatMessage(messages.jobCompletedStatus);
    } else if (variantTwin.task?.status === TaskStatus.Failed) {
      return intl.formatMessage(messages.jobFailedStatus);
    } else {
      return null;
    }
  };

  const generatedTableHeader = generateTableHeader(intl);
  const filteredTableHeader = isSynth
    ? generatedTableHeader
    : generatedTableHeader.filter((header) => header.name !== 'processStep');

  const resultBody = !variantTwin.task ? (
    <div className="text-title-4 text-center">
      <FormattedMessage {...messages.noResult} />
    </div>
  ) : (
    <Table
      headers={filteredTableHeader}
      rows={[variantTwin.task].map(({ startDate, endDate }) => {
        return {
          status: generateVariantTwinTextStatus(variantTwin, intl),
          ...(isSynth ? { processStep: currentProcessStep } : {}),
          startDate: startDate ? dayjs(startDate).format(RESULT_DATE_FORMAT) : null,
          endDate: endDate ? dayjs(endDate).format(RESULT_DATE_FORMAT) : null,
          result: renderResultTab(),
          actions: (
            <div className="flex">
              {isSynth && (
                <Button onClick={() => setIsViewProgressModalOpen(true)} variant="ghost">
                  <FormattedMessage {...messages.viewProgressBtnText} />
                </Button>
              )}

              {isTaskCompleted && (
                <Button variant="ghost" onClick={() => setIsDeleteResultModalOpen(true)}>
                  <TrashIcon className="h-6 w-6 text-primary-gray-300" />
                </Button>
              )}
            </div>
          ),
        };
      })}
    />
  );

  const stats =
    (!isSimulate && scores && (
      <div className="flex-1">
        <div className="min-h-[380px] h-1 flex p-4">
          <PieContainer>
            <PieTitle>
              <FormattedMessage {...messages.privacyScoreTitle} />
            </PieTitle>
            <ScoreChart
              id="privacy"
              score={scores.privacy.score || 0}
              color={scores.privacy.color}
              message={scores.privacy.message}
            />
            <div className="absolute top-[150px] left-[320px]">
              {isSynth ? (
                <SyntheticScores scores={scores} />
              ) : (
                <PseudonymizedScores scores={scores} />
              )}
            </div>
          </PieContainer>
          <PieContainer>
            <div className="absolute right-0">
              <Button variant="outlined" onClick={() => handleGetSynthesisReport(params.jobId)}>
                <FormattedMessage {...messages.viewFullReportBtnText} />
              </Button>
            </div>
            <PieTitle>
              <FormattedMessage {...messages.utilityScoreTitle} />
            </PieTitle>
            <ScoreChart
              id="utility"
              score={scores.utility.score || 0}
              color={scores.utility.color}
              message={scores.utility.message}
            />
          </PieContainer>
        </div>
      </div>
    )) ||
    null;

  return (
    <div className="text-black h-full flex flex-col">
      {resultBody}
      {stats}
      {isSynth && (
        <ViewProgressModal
          open={isViewProgressModalOpen}
          onClose={() => setIsViewProgressModalOpen(false)}
          variantTwin={variantTwin}
        />
      )}

      <ConfirmDialog
        text={intl.formatMessage(messages.deleteModalText)}
        confirmButtonText={intl.formatMessage(messages.deleteButtonLabel)}
        confirmButtonAction={handleDeleteVariantTwinResult}
        confirmButtonIsLoading={isDeleteLoading}
        icon={<TrashIcon className="text-notification-error" />}
        confirmButtonClassName="text-primary-gray-white bg-notification-error hover:bg-secondary-red-400 disabled:bg-secondary-red-400 disabled:text-primary-gray-white"
        onClose={() => setIsDeleteResultModalOpen(false)}
        open={isDeleteResultModalOpen}
        title={intl.formatMessage(messages.deleteModalTitle)}
        hasConfirm={false}
      />
    </div>
  );
}

function SyntheticScores({ scores }: { scores: TViewScore }) {
  return (
    <>
      <div>
        <SubScore score={scores.inference.score} />{' '}
        <FormattedMessage {...messages.inferenceScoreLabel} />
      </div>
      <div>
        <SubScore score={scores.linkability.score} />{' '}
        <FormattedMessage {...messages.linkabilityScoreLabel} />
      </div>
      <div>
        <SubScore score={scores.singlingOut.score} />{' '}
        <FormattedMessage {...messages.singlingOutScoreLabel} />
      </div>
    </>
  );
}

function PseudonymizedScores({ scores }: { scores: TViewScore }) {
  return (scores.reconstructionRisks || []).map((risk) => {
    const msg =
      risk.threshold === 100
        ? messages.fullReconstructionScore
        : messages.partialReconstructionScore;
    return (
      <div key={`reconstruction-score-${risk.threshold}`}>
        <SubScore score={risk.score} />{' '}
        <FormattedMessage {...msg} values={{ threshold: risk.threshold }} />
      </div>
    );
  });
}
