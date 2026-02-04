import { FormattedMessage, IntlShape, useIntl } from 'react-intl';
import { Link, useParams } from 'react-router';
import { Typography } from '@material-tailwind/react';
import { TaskStatus, VariantTwinApproach, VariantTwinApprovalStatus } from 'api-gen/api';

import Button from 'components/Button/Button';
import { formatDateTime } from 'components/Datepicker/utils';
import EmptyResults from 'components/EmptyResults/EmptyResults';
import EmptyProjectsIcon from 'components/Icons/EmptyProjects';
import { InlineLoader } from 'components/Loader/Loader';
import ScoreChart from 'components/ScoreChart/ScoreChart';
import Table, { Header } from 'components/Table/Table';
import TruncatedText from 'components/TruncatedText/TruncatedText';
import { formatNumberWithSeparator } from 'lib/utils';
import { getDestination } from 'lib/variantTwins';
import {
  ConnectionType,
  VariantTwinWithGenericConfig,
  VariantTwinsWithEvaluation,
} from 'models/variantTwins';
import { convertScores } from 'routes/variantTwins/VariantTwinDetails/result/scoreUtils';

import { messages } from './messages';
import useVariantTwins from 'routes/variantTwins/useVariantTwins';
import { CheckCircleIcon } from '@heroicons/react/24/outline';

interface ProjectDetailsVariantTwinsProps {
  isRelinking?: boolean;
}
const generateTableHeader = (intl: IntlShape): Header[] => [
  {
    name: 'name',
    label: intl.formatMessage(messages.jobName),
  },
  {
    name: 'approach',
    label: intl.formatMessage(messages.jobApproach),
  },
  {
    name: 'inputDataset',
    label: intl.formatMessage(messages.jobInputDataset),
  },
  {
    name: 'outputRecords',
    label: intl.formatMessage(messages.jobOutputRecords),
  },
  {
    name: 'scorecard',
    label: intl.formatMessage(messages.jobScorecard),
  },
  {
    name: 'startDate',
    label: intl.formatMessage(messages.jobStartDate),
  },
  {
    name: 'approvalStatus',
    label: intl.formatMessage(messages.approvalStatus),
  },
  {
    name: 'status',
    label: intl.formatMessage(messages.jobStatus),
  },
];

const Score = ({
  variantTwin,
}: {
  variantTwin: VariantTwinWithGenericConfig<VariantTwinsWithEvaluation>;
}) => {
  const { config, id, task } = variantTwin;
  const scores = config.evaluation ? convertScores(config.evaluation) : null;

  if (task?.status !== TaskStatus.Completed || !scores) return null;

  return (
    <div className="flex gap-2">
      <ScoreChart
        height={40}
        width={40}
        score={scores.privacy.score || 0}
        id={`privacy-${id}`}
        color={scores.privacy.color}
        small
      />
      <ScoreChart
        height={40}
        width={40}
        score={scores.utility.score || 0}
        id={`utility-${id}`}
        color={scores.utility.color}
        small
      />
    </div>
  );
};

export default function ProjectDetailsVariantTwins({
  isRelinking,
}: ProjectDetailsVariantTwinsProps) {
  const intl = useIntl();
  const { projectId } = useParams();
  const { variantTwins, isLoading } = useVariantTwins({
    projectId: projectId as string,
    isRelinking,
  });
  const buttonAction = isRelinking
    ? { text: messages.relinkVariantTwinButtonLabel, href: `/projects/${projectId}/relink-job` }
    : { text: messages.newVariantTwinButtonLabel, href: `/projects/${projectId}/create-job` };

  if (!variantTwins || isLoading) {
    return <InlineLoader />;
  }

  return (
    <div className="h-full">
      {variantTwins?.length ? (
        <>
          <Table
            headers={generateTableHeader(intl).map((tabledHeader) => ({
              ...tabledHeader,
              hideSort: true,
            }))}
            rows={
              variantTwins?.map((variantTwin) => {
                const { id, name, type, outputRecords, task } = variantTwin;
                const variantTwinsDetailsLink =
                  task?.status === TaskStatus.Completed
                    ? `../../job/${id}/${type?.toLowerCase()}/result`
                    : `../../job/${id}/${type?.toLowerCase()}`;

                return {
                  id,
                  name: (
                    <Typography
                      as={Link}
                      // we need this because Typography doesn't have the "to" prop
                      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                      // @ts-ignore
                      to={variantTwinsDetailsLink}
                      variant="small"
                      color="blue"
                      className="font-normal w-full flex"
                    >
                      <span className="flex-1 truncate mr-2">
                        <TruncatedText text={name} />
                      </span>
                    </Typography>
                  ),
                  approach: intl.formatMessage(messages[type]),
                  inputDataset: getDestination(variantTwin.inputEndpoint as ConnectionType),
                  outputRecords: outputRecords && formatNumberWithSeparator(outputRecords),
                  scorecard: type !== VariantTwinApproach.Simulate && (
                    <Score
                      variantTwin={
                        variantTwin as VariantTwinWithGenericConfig<VariantTwinsWithEvaluation>
                      }
                    />
                  ),
                  startDate: task?.startDate && formatDateTime(task?.startDate),
                  approvalStatus:
                    variantTwin.approvalStatus === VariantTwinApprovalStatus.Approved ? (
                      <span className="flex items-center text-notification-success">
                        <CheckCircleIcon className="h-5 w-5 mr-1" />
                        <FormattedMessage {...messages[VariantTwinApprovalStatus.Approved]} />
                      </span>
                    ) : (
                      <span>
                        <FormattedMessage {...messages[VariantTwinApprovalStatus.Unapproved]} />
                      </span>
                    ),
                  status: task?.status && intl.formatMessage(messages[task.status]),
                };
              }) || []
            }
          />
        </>
      ) : (
        <EmptyResults
          icon={<EmptyProjectsIcon />}
          title={
            isRelinking ? messages.emptyVariantTwinsRelinkTitle : messages.emptyVariantTwinsTitle
          }
          paragraph={messages.emptyVariantTwinsRelinkParagraph}
          actions={
            <Link className="mt-4" to={buttonAction.href}>
              <Button variant="outlined">
                <FormattedMessage {...buttonAction.text} />
              </Button>
            </Link>
          }
        />
      )}
    </div>
  );
}
