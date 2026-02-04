import { FormattedMessage, useIntl } from 'react-intl';
import { Link, useParams, useRouteLoaderData } from 'react-router';
import {
  Project,
  RiskScoreCategory,
  TransformationRiskScore,
  VariantTwin,
  VariantTwinApproach,
} from 'api-gen/api';

import Chip from 'components/Chip/Chip';
import { RowComponent } from 'components/RowComponent/RowComponent';
import TruncatedText from 'components/TruncatedText/TruncatedText';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';
import { extractMetaDataValuesAndJoin } from 'lib/metaData';
import { extractGroupsValuesAndJoin } from 'lib/system';
import { formatNumberWithSeparator } from 'lib/utils';

import VariantTwinPillStatus from './VariantTwinPillStatus';
import { messages } from './messages';
import { getDestination } from 'lib/variantTwins';
import { ConnectionType } from 'models/variantTwins';
import { VARIANT_TWIN_DETAILS_RISK_SCORE } from 'router/ids';
import { useState } from 'react';
import {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
  IconButton,
} from '@material-tailwind/react';
import { VariantTwinRiskScoreLoaderReturnType } from 'router/loaders/variantTwins';
import Button from 'components/Button/Button';
import H2 from 'components/Text/H2';
import H3 from 'components/Text/H3';
import Caption from 'components/Text/Caption';
import { RiskScoreChip, RiskScoreValueChip } from 'components/RiskScoreChip';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';

export default function VariantTwinDetailsSidebar({
  variantTwin,
  project,
}: {
  variantTwin: VariantTwin;
  project: Project;
}) {
  const intl = useIntl();
  const { addNotification } = useNotifications();

  const handleCopyVTId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);

      addNotification({
        type: NotificationTypes.SUCCESS,
        message: intl.formatMessage(messages.copiedToClipboard),
      });
    } catch (_error) {
      addNotification({
        type: NotificationTypes.ERROR,
        message: intl.formatMessage(messages.failedToCopyToClipboard),
      });
    }
  };

  return (
    <div>
      <h2 className="mb-5 font-medium">
        <FormattedMessage {...messages.sidebarTitle} />
      </h2>

      <div className="mb-5">
        <VariantTwinPillStatus variantTwin={variantTwin} />
      </div>

      <div className="border-b border-primary-gray-50 mb-4 pb-4">
        <RowComponent
          label={intl.formatMessage(messages.projectLabel)}
          multiLine={0}
          isTruncated={false}
        >
          <Link to={`/projects/${project.id}`}>
            <span className="text-title-4 leading-5 text-primary-blue-700">
              <TruncatedText text={project.name} />
            </span>
          </Link>
        </RowComponent>

        <RowComponent label={intl.formatMessage(messages.jobTypeLabel)}>
          New Variant Twin
        </RowComponent>
      </div>

      <div>
        <RowComponent label={intl.formatMessage(messages.approachLabel)}>
          <FormattedMessage {...messages[variantTwin.type]} />
        </RowComponent>

        <RowComponent label={intl.formatMessage(messages.idLabel)}>
          <span onClick={() => handleCopyVTId(variantTwin.id)}>
            <TruncatedText toolTipContentClassName="cursor-copy" text={variantTwin.id} />
          </span>
        </RowComponent>

        <RowComponent label={intl.formatMessage(messages.groupsLabel)}>
          {extractGroupsValuesAndJoin(project.accessGroups)}
        </RowComponent>

        <RowComponent label={intl.formatMessage(messages.recipientLabel)}>
          {extractMetaDataValuesAndJoin(project.recipients)}
        </RowComponent>

        {variantTwin.type !== VariantTwinApproach.Simulate && (
          <>
            <RowComponent label={intl.formatMessage(messages.datasetLabel)}>
              {getDestination(variantTwin.inputEndpoint as ConnectionType)}
            </RowComponent>

            <RowComponent label={intl.formatMessage(messages.numberOfRecordsLabel)}>
              {formatNumberWithSeparator(variantTwin.dataSet?.records ?? 0)}
            </RowComponent>
          </>
        )}

        <RowComponent label={intl.formatMessage(messages.tagsLabel)} isTruncated={false}>
          {variantTwin.tags?.length
            ? variantTwin.tags.map((tag) => (
                <Chip variant="outlined" className="mr-1 mb-1" key={tag._id} value={tag.value} />
              ))
            : NO_VALUE_PLACEHOLDER}
        </RowComponent>
        <RiskScore />
      </div>
    </div>
  );
}

function RiskScore() {
  const intl = useIntl();
  const { jobType } = useParams();
  const [isOpen, setIsOpen] = useState(false);
  const riskScoreDetails = useRouteLoaderData(
    VARIANT_TWIN_DETAILS_RISK_SCORE
  ) as VariantTwinRiskScoreLoaderReturnType;

  if (jobType !== 'pseudonymized' || riskScoreDetails === null) {
    return null;
  }

  const toggleDialog = () => setIsOpen((c) => !c);

  const [high, med, low] = riskScoreDetails.configuration.categories;

  const { riskScoreTip1, riskScoreTip2, riskScoreTip3, riskScoreTip4, riskScoreTip5 } = messages;
  const riskScoreTips = [riskScoreTip1, riskScoreTip2, riskScoreTip3, riskScoreTip4, riskScoreTip5];

  return (
    <>
      <hr />
      <RowComponent label={intl.formatMessage(messages.riskScoreTitle)} className="pt-4">
        <button onClick={toggleDialog}>
          <RiskScoreChip
            category={riskScoreDetails.calculation.overallRiskScore?.averageCategory}
          />
        </button>
      </RowComponent>
      <Dialog open={isOpen} handler={toggleDialog} size="md" className="p-6">
        <DialogHeader className="flex justify-between">
          <H2>
            <FormattedMessage {...messages.riskScoreTitle} />
          </H2>
          <IconButton color="blue-gray" size="sm" variant="text" onClick={toggleDialog}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              className="h-5 w-5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </IconButton>
        </DialogHeader>
        <DialogBody>
          <div className="flex flex-col gap-8">
            <div className="flex flex-row gap-12">
              <div className="w-1/2 flex flex-col gap-4">
                <div className="flex flex-row gap-4">
                  <H3>
                    <FormattedMessage {...messages.averageRisk} />
                  </H3>
                  <RiskScoreValueChip
                    category={riskScoreDetails.calculation.overallRiskScore?.averageCategory}
                    value={riskScoreDetails.calculation.overallRiskScore?.averageScore}
                  />
                </div>
                <RangeIndicator
                  lowLabel={low.name}
                  lowColor={low.color}
                  moderateLabel={med.name}
                  moderateColor={med.color}
                  highLabel={high.name}
                  highColor={high.color}
                  moderateThreshold={med.cumulativeThreshold}
                  highThreshold={high.cumulativeThreshold}
                  value={riskScoreDetails.calculation.overallRiskScore?.averageScore}
                />
                <Caption>
                  <FormattedMessage {...messages.averageRiskDescription} />
                </Caption>
              </div>
              <div className="w-1/2 flex flex-col gap-4">
                <div className="flex flex-row gap-4">
                  <H3>
                    <FormattedMessage {...messages.cumulativeRisk} />
                  </H3>
                  <RiskScoreValueChip
                    category={riskScoreDetails.calculation.overallRiskScore?.cumulativeCategory}
                    value={riskScoreDetails.calculation.overallRiskScore?.cumulativeScore}
                  />
                </div>
                <RangeIndicator
                  lowLabel={low.name}
                  lowColor={low.color}
                  moderateLabel={med.name}
                  moderateColor={med.color}
                  highLabel={high.name}
                  highColor={high.color}
                  moderateThreshold={med.cumulativeThreshold}
                  highThreshold={high.cumulativeThreshold}
                  value={riskScoreDetails.calculation.overallRiskScore?.cumulativeScore}
                />
                <Caption>
                  <FormattedMessage {...messages.cumulativeRiskDescription} />
                </Caption>
              </div>
            </div>
            <hr />
            <div className="flex flex-col">
              <H3>
                <FormattedMessage {...messages.individualFieldScores} />
              </H3>
              <FieldCounts
                categories={riskScoreDetails.configuration.categories}
                scores={riskScoreDetails.calculation.transformationScores}
              />
            </div>
            <hr />
            <div>
              <H3>
                <FormattedMessage {...messages.howToLower} />
              </H3>
              <ul className="list-inside list-disc">
                {riskScoreTips.map((t, i) => (
                  <li key={`risk-score-tip-${i}`}>
                    <FormattedMessage {...t} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </DialogBody>
        <DialogFooter>
          <Button variant="outlined" onClick={toggleDialog}>
            <FormattedMessage {...messages.close} />
          </Button>
        </DialogFooter>
      </Dialog>
    </>
  );
}

function FieldCounts({
  categories,
  scores,
}: {
  categories: RiskScoreCategory[];
  scores: Array<TransformationRiskScore | null>;
}) {
  const [high, med, low] = categories;
  const lowCount = scores.filter((s) => s && s.category.name === low.name).length;
  const medCount = scores.filter((s) => s && s.category.name === med.name).length;
  const highCount = scores.filter((s) => s && s.category.name === high.name).length;

  return (
    <div className="flex flex-row gap-3 justify-between">
      <FieldCount category={low.name} color={low.color} count={lowCount} />
      <FieldCount category={med.name} color={med.color} count={medCount} />
      <FieldCount category={high.name} color={high.color} count={highCount} />
    </div>
  );
}

type RangeIndicatorProps = {
  lowLabel: string;
  lowColor: string;
  moderateLabel: string;
  moderateColor: string;
  highLabel: string;
  highColor: string;
  moderateThreshold: number;
  highThreshold: number;
  value: number | undefined | null;
};
function RangeIndicator({
  lowLabel,
  lowColor,
  moderateLabel,
  moderateColor,
  highLabel,
  highColor,
  moderateThreshold,
  highThreshold,
  value,
}: RangeIndicatorProps) {
  const isValid = value !== null && !Number.isNaN(Number(value));
  const cleanValue = isValid ? Number(value) : 0;
  const extrapolatedMax = highThreshold + (highThreshold - moderateThreshold);

  let position = 0;
  if (cleanValue <= moderateThreshold) {
    // Low risk range
    position = Math.max((cleanValue / moderateThreshold) * 25, 0);
  } else if (cleanValue > moderateThreshold && cleanValue <= highThreshold) {
    // Moderate risk range
    const range = highThreshold - moderateThreshold;
    const percentage = 50 / range;
    const pVal = 25 + (cleanValue - range) * percentage;
    position = Math.min(Math.max(25, pVal), 75);
  } else {
    // High risk range
    const range = extrapolatedMax - highThreshold;
    const percentage = 25 / range;
    const pVal = 75 + (cleanValue - highThreshold) * percentage;
    position = Math.min(Math.max(75, pVal), 100);
  }

  return (
    <div className="relative w-full h-8 flex items-center mb-4">
      <div className="absolute inset-0 rounded-full flex">
        <div
          className="relative w-1/4 rounded-l-full flex justify-center items-center text-white font-bold"
          style={{ backgroundColor: lowColor }}
        >
          <span className="text-white">{lowLabel}</span>
          <div className="absolute right-0 w-[2px] transform translate-x-1/2 h-[37px] bg-primary-gray-200 z-10" />
          <span className="absolute right-0 transform translate-x-1/2 translate-y-8 text-black font-normal">
            {moderateThreshold}
          </span>
        </div>
        <div
          className="relative w-2/4 flex justify-center items-center text-white font-bold"
          style={{ backgroundColor: moderateColor }}
        >
          <span className="text-white">{moderateLabel}</span>
          <div className="absolute right-0 w-[2px] transform translate-x-1/2 h-[37px] bg-primary-gray-200 z-10" />
          <span className="absolute right-0 transform translate-x-1/2 translate-y-8 text-black font-normal">
            {highThreshold}
          </span>
        </div>
        <div
          className="w-1/4 rounded-r-full flex justify-center items-center text-white font-bold"
          style={{ backgroundColor: highColor }}
        >
          <span className="text-white">{highLabel}</span>
        </div>
      </div>
      {isValid && (
        <div
          className="absolute z-20 transform -translate-x-1/2 w-2 h-12 bg-white rounded-full border border-blue-400 shadow"
          style={{ left: `${position}%` }}
        />
      )}
    </div>
  );
}

type FieldCountProps = {
  category: string;
  color: string;
  count: number;
};
function FieldCount({ category, color, count }: FieldCountProps) {
  return (
    <div className="flex flex-row gap-3 items-center">
      <FormattedMessage {...messages.numberOfFields} values={{ category }} />
      <Chip value={count} style={{ backgroundColor: color }} />
    </div>
  );
}
