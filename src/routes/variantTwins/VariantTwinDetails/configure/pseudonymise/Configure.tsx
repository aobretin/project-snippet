import { useState } from 'react';
import { FormattedMessage, IntlShape, useIntl } from 'react-intl';
import { Link, Outlet, useNavigate, useRouteLoaderData } from 'react-router';
import { PencilIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline';
import {
  InputSourceType,
  LinkedTransformation,
  PseudonymizedVariantTwinConfig,
  RiskScoreCategory,
  TaskStatus,
  Transformation,
  TransformationRiskScore,
} from 'api-gen/api';

import Button from 'components/Button/Button';
import ConfirmDialog from 'components/Dialog/ConfirmDialog';
import SearchElement from 'components/SearchElement/SearchElement';
import Pagination, { usePagination } from 'components/Table/Pagination';
import Table, { Header } from 'components/Table/Table';
import Body1 from 'components/Text/Body1';
import H2 from 'components/Text/H2';
import { NO_VALUE_PLACEHOLDER, PREVIEW_OUTPUT } from 'lib/constants';
import { useNotifications } from 'lib/contexts/notifications';
import { PSEUDONYMIZE } from 'lib/types';
import { NotificationTypes } from 'models/notifications';
import {
  ROW_RDDID_ID,
  TRANSFORMATION_TYPES,
  VariantTwinWithGenericConfig,
} from 'models/variantTwins';
import { useUpdateConfigVariantTwin } from 'query/variantTwins/mutations';
import { VARIANT_TWIN_DETAILS, VARIANT_TWIN_DETAILS_RISK_SCORE } from 'router/ids';
import {
  usePolledVariantTwinDetails,
  VariantTwinRiskScoreLoaderReturnType,
} from 'router/loaders/variantTwins';

import AddFieldModal from './AddFieldModal';
import { messages } from './messages';
import { RiskScoreChip } from 'components/RiskScoreChip';

const CUSTOM_ITEMS_PER_PAGE_OPTIONS = [20, 50, 100, 'All'] as const;

const generateTableHeader = (intl: IntlShape): Header[] => [
  {
    name: 'source',
    label: intl.formatMessage(messages.source),
    hideSort: true,
  },
  {
    name: 'input',
    label: intl.formatMessage(messages.input),
    hideSort: true,
  },
  {
    name: 'output',
    label: intl.formatMessage(messages.output),
    hideSort: true,
  },
  {
    name: 'protectionRule',
    label: intl.formatMessage(messages.protectionRule),
    hideSort: true,
  },
  {
    name: 'transformation',
    label: intl.formatMessage(messages.transformation),
    hideSort: true,
  },
  {
    name: 'kSored',
    label: intl.formatMessage(messages.kScored),
    hideSort: true,
  },
  {
    name: 'pseudonymization',
    label: intl.formatMessage(messages.pseudonymization),
    hideSort: true,
  },
  {
    name: 'riskscore',
    label: intl.formatMessage(messages.riskScore),
    hideSort: true,
  },
  {
    name: 'actions',
    label: '',
    hideSort: true,
  },
];

export default function Configure({ isPreview }: { isPreview: boolean }) {
  const intl = useIntl();

  const riskScoreDetails = useRouteLoaderData(
    VARIANT_TWIN_DETAILS_RISK_SCORE
  ) as VariantTwinRiskScoreLoaderReturnType;

  const navigate = useNavigate();
  const { addNotification } = useNotifications();
  const { variantTwin: variantTwinWithAllConfigs } =
    usePolledVariantTwinDetails(VARIANT_TWIN_DETAILS);
  const variantTwin =
    variantTwinWithAllConfigs as VariantTwinWithGenericConfig<PseudonymizedVariantTwinConfig>;
  const transformations = variantTwin.config?.transformations as unknown as Transformation[];
  const originalDataFields = variantTwin.dataSet?.variantTwinRelinkSource;
  const hasRelink = !!originalDataFields;
  const isTaskCompleted = variantTwin.task?.status === TaskStatus.Completed;

  const { mutate: startDeleteTransformation, isPending } = useUpdateConfigVariantTwin();

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [toDeleteTransformation, setToDeleteTransformation] = useState<string | null>(null);
  const [isAddFieldModalOpen, setIsAddFieldModalOpen] = useState<boolean>(false);
  const { page, setPage, itemsPerPage, setItemsPerPage, firstIndex, lastIndex } =
    usePagination(100);

  const searchInFields = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
    setPage(1);
  };

  const handleDeleteTransformation = () => {
    startDeleteTransformation(
      {
        id: variantTwin.id,
        actionConfig: {
          transformations: transformations.filter(
            (transformation) => transformation.transformationId !== toDeleteTransformation
          ),
          type: PSEUDONYMIZE,
          kAnonymityThreshold: variantTwin.config.kAnonymityThreshold,
        },
      },
      {
        onSuccess() {
          addNotification({
            type: NotificationTypes.SUCCESS,
            message: intl.formatMessage(messages.deleteTransformationSuccess),
          });
          setToDeleteTransformation(null);
        },
        onError() {
          addNotification({
            type: NotificationTypes.ERROR,
            message: intl.formatMessage(messages.deleteTransformationError),
          });
        },
      }
    );
  };

  const filteredTransformations = transformations.filter((transformation: Transformation) =>
    ['inputField.name', 'outputField.name', 'name'].some((field) => {
      const fieldValue = field
        .split('.')
        .reduce((obj, key) => obj?.[key], transformation) as unknown as string;
      return fieldValue && fieldValue.toLowerCase().includes(searchQuery.toLowerCase());
    })
  );

  const visibleTransformations = filteredTransformations.slice(firstIndex, lastIndex);

  // Because we're filtering, sorting, paginating, etc:
  const riskScoresByTransformationId = mapRiskScoresToTransformations(
    transformations,
    riskScoreDetails?.calculation.transformationScores || []
  );

  const searchElement = (
    <div className="flex gap-2 ml-auto items-center">
      <div className="flex justify-between w-full mb-5">
        <div>{!!transformations.length && <SearchElement onChange={searchInFields} />}</div>
        <div className="flex flex-row gap-2 pb-2 w-[50%] justify-end">
          <Button onClick={() => setIsAddFieldModalOpen(true)}>
            <PlusIcon className="h-4 w-4 text-black" />
            <FormattedMessage {...messages.addFieldText} />
          </Button>
          {isTaskCompleted && (
            <Button size="S" variant="ghost" onClick={() => navigate(PREVIEW_OUTPUT)}>
              <FormattedMessage {...messages.outputPreview} />
            </Button>
          )}
        </div>
      </div>
    </div>
  );

  const tableHeaders = generateTableHeader(intl);

  const renderTableRowMarkup = ({
    transformationId,
    isRowRddid,
    source,
    inputFieldName,
    outputFieldName,
    protectionRule,
    transformationName,
    pseudonymizeConfig,
    kScore,
  }) => {
    return {
      key: transformationId,
      ...(hasRelink
        ? {
            source: isRowRddid ? NO_VALUE_PLACEHOLDER : source,
          }
        : {}),
      input: inputFieldName,
      output: outputFieldName,
      protectionRule: isRowRddid ? NO_VALUE_PLACEHOLDER : protectionRule,
      transformation: transformationName,
      kScored: intl.formatMessage(messages[kScore]),
      pseudonymization: intl.formatMessage(
        pseudonymizeConfig ? messages[pseudonymizeConfig?.type] : messages.none
      ),
      riskscore: <RiskScoreChip category={riskScoresByTransformationId.get(transformationId)} />,
      actions: !isRowRddid ? (
        <div className="flex">
          <Link to={transformationId || 'invalid'}>
            <Button variant="ghost" disabled={isPending} isIconButton>
              <PencilIcon className="h-4 w-4 text-gray-600" />
            </Button>
          </Link>
          <Button
            onClick={() => setToDeleteTransformation(transformationId)}
            variant="ghost"
            disabled={isPending}
            isIconButton
          >
            <TrashIcon className="h-4 w-4 text-gray-600" />
          </Button>
        </div>
      ) : (
        <span />
      ),
    };
  };

  const renderTransformationTableRow = (transformation: Transformation) => {
    const { transformationId, inputField, outputField, protectionRuleSummary, name, id } =
      transformation;
    const kScore = outputField.includeInRiskScore ? 'yes' : 'no';
    const isRowRddid = id === ROW_RDDID_ID;
    const source =
      inputField.source === InputSourceType.InputData
        ? variantTwin.dataSet?.name
        : variantTwin.dataSet?.variantTwinRelinkSource?.variantTwin.dataSet?.name;

    const protectionRule = protectionRuleSummary
      ? protectionRuleSummary?.name
      : intl.formatMessage(messages.noRule);

    return renderTableRowMarkup({
      transformationId,
      kScore,
      isRowRddid,
      source,
      inputFieldName: inputField.name,
      outputFieldName: outputField.name,
      protectionRule,
      transformationName: name,
      pseudonymizeConfig: outputField.pseudonymizeConfig,
    });
  };

  const renderLinkedTransformationTableRow = (transformation: LinkedTransformation) => {
    const { transformationId, inputField, outputFieldName, parent, includeInRiskScore } =
      transformation;

    const kScore = includeInRiskScore ? 'yes' : 'no';
    const isRowRddid = false;
    const source =
      inputField.source === InputSourceType.InputData
        ? variantTwin.dataSet?.name
        : variantTwin.dataSet?.variantTwinRelinkSource?.variantTwin.dataSet?.name;

    const protectionRule = parent.protectionRuleSummary
      ? parent.protectionRuleSummary?.name
      : intl.formatMessage(messages.noRule);

    return renderTableRowMarkup({
      transformationId,
      kScore,
      isRowRddid,
      source,
      inputFieldName: inputField.name,
      outputFieldName: outputFieldName,
      protectionRule,
      transformationName: parent.name,
      pseudonymizeConfig: parent.outputField.pseudonymizeConfig,
    });
  };

  const renderRelinkInfo = (
    <div className="flex gap-12 text-[14px] font-medium mb-6">
      <div className="flex gap-4">
        <span>
          <FormattedMessage {...messages.originalProjectLabel} />
        </span>

        <span>
          <Link
            to={`/projects/${originalDataFields?.variantTwin.project.id}`}
            className="text-primary-blue-700"
          >
            {originalDataFields?.variantTwin.project.name}
          </Link>
        </span>
      </div>

      <div className="flex gap-4">
        <span>
          <FormattedMessage {...messages.originalVariantTwinLabel} />
        </span>

        <span>
          <Link
            className="text-primary-blue-700"
            to={`/projects/${originalDataFields?.variantTwin.project.id}/job/${originalDataFields?.variantTwin.id}/pseudonymized`}
          >
            {originalDataFields?.variantTwin.name}
          </Link>
        </span>
      </div>
    </div>
  );

  function toTableRow(transformation: Transformation | LinkedTransformation) {
    if (isLinked(transformation)) {
      return renderLinkedTransformationTableRow(transformation);
    }
    return renderTransformationTableRow(transformation);
  }

  return (
    <div className="text-black h-full">
      <div className="pt-2 pb-4">
        <H2>
          <FormattedMessage {...messages.title} />
        </H2>
        <Body1>
          <FormattedMessage {...messages.subtitle} />
        </Body1>
      </div>
      {isPreview ? (
        <Outlet />
      ) : (
        <>
          {searchElement}
          {hasRelink && renderRelinkInfo}
          <div className="w-full overflow-x-auto">
            <Table
              headers={hasRelink ? tableHeaders : tableHeaders.slice(1)}
              rows={visibleTransformations?.map(toTableRow)}
            />
          </div>
        </>
      )}
      <Pagination
        currentPage={page}
        totalItems={filteredTransformations.length}
        setPageNumber={setPage}
        numberOfItems={itemsPerPage}
        setNumberOfItems={setItemsPerPage}
        customItemsPerPageOptions={CUSTOM_ITEMS_PER_PAGE_OPTIONS}
      />
      {isAddFieldModalOpen && (
        <AddFieldModal
          isOpen={isAddFieldModalOpen}
          onClose={() => setIsAddFieldModalOpen(false)}
          variantTwin={variantTwin}
        />
      )}

      <ConfirmDialog
        text={intl.formatMessage(messages.deleteModalText)}
        confirmButtonText={intl.formatMessage(messages.deleteButtonLabel)}
        confirmButtonAction={handleDeleteTransformation}
        confirmButtonIsLoading={isPending}
        icon={<TrashIcon className="text-notification-error" />}
        confirmButtonClassName="text-primary-gray-white bg-notification-error hover:bg-secondary-red-400 disabled:bg-secondary-red-400 disabled:text-primary-gray-white"
        onClose={() => setToDeleteTransformation(null)}
        open={!!toDeleteTransformation}
        title={intl.formatMessage(messages.deleteModalTitle)}
        hasConfirm={false}
      />
    </div>
  );
}

export function mapRiskScoresToTransformations(
  transformations: Transformation[],
  scores: TransformationRiskScore[]
): Map<string, RiskScoreCategory | null> {
  const result = new Map<string, RiskScoreCategory>();
  for (let i = 0; i < transformations.length; i++) {
    const transformation = transformations[i];
    if (scores[i]) {
      result.set(
        transformation.transformationId || `anonymous-transformation-${i}`,
        scores[i].category
      );
    }
  }
  return result;
}

function isLinked(
  transformation: Transformation | LinkedTransformation
): transformation is LinkedTransformation {
  return transformation.type === TRANSFORMATION_TYPES.LINKED_TRANSFORMATION;
}
