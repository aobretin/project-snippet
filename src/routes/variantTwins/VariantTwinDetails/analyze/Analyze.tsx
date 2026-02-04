import { BasicStatistics, BusinessRules, Relations } from '@anonosdev/data-embassy-evaluations';

// @anonosdev/data-embassy-evaluations does not work
import '../../../../../node_modules/@anonosdev/data-embassy-evaluations/library-dist/style.css';

import { useState } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { NavLink, Outlet } from 'react-router';
import { PencilIcon } from '@heroicons/react/24/outline';
import { Tooltip } from '@material-tailwind/react';
import { Schema as ApiSchema, Field, MetaData } from 'api-gen/api';

import Button from 'components/Button/Button';
import Chip from 'components/Chip/Chip';
import VisibilityIcon from 'components/Icons/Visibility';
import SearchElement from 'components/SearchElement/SearchElement';
import Table, { Header } from 'components/Table/Table';
import Body1 from 'components/Text/Body1';
import H2 from 'components/Text/H2';
import { MAX_INPUT_NAME_LENGTH, NO_VALUE_PLACEHOLDER } from 'lib/constants';
import { getRawSimpleType } from 'lib/variantTwins';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';
import { useAssignFieldTags, useUpdateSchemaTags } from 'query/dataSet/mutations';
import { VARIANT_TWIN_DETAILS } from 'router/ids';
import { usePolledVariantTwinDetails } from 'router/loaders/variantTwins';

import EditFieldTagsModal from './EditFieldTagsModal';
import PreviewInput from './PreviewInput';
import { messages } from './messages';

enum ButtonType {
  SchemaBtn = 'schema',
  RelationshipsBtn = 'relationships',
  BusinessRulesBtn = 'business-rules',
}

export default function Analyze() {
  const { isAnalyzing, isPseudonymise } = usePolledVariantTwinDetails(VARIANT_TWIN_DETAILS);
  const [activeButton, setActiveButton] = useState(ButtonType.SchemaBtn);

  const handleButtonClick = (buttonName: ButtonType) => {
    setActiveButton(buttonName);
  };

  const renderButtonLink = (linkTo: ButtonType, customMessage?: string) => {
    return (
      <NavLink to={linkTo}>
        <Button
          variant={activeButton === linkTo ? 'primary' : 'outlined'}
          size="S"
          onClick={() => handleButtonClick(linkTo)}
        >
          <FormattedMessage {...messages[customMessage || linkTo]} />
        </Button>
      </NavLink>
    );
  };

  const analyzeHeader = (
    <div className="pt-2 pb-4">
      <H2>
        <FormattedMessage {...messages.title} />
      </H2>
      {!isAnalyzing && (
        <Body1>
          <FormattedMessage {...messages.subtitle} />
        </Body1>
      )}
    </div>
  );

  const analyzeBody = isAnalyzing ? (
    <div className="flex flex-col justify-center items-center h-[80%]">
      <FormattedMessage {...messages.analysisInProgress} />
    </div>
  ) : (
    <>
      <div className="pt-4 pb-6 flex flex-row justify-between">
        <div className="flex flex-row gap-3">
          {!isPseudonymise && (
            <>
              {renderButtonLink(ButtonType.SchemaBtn)}
              {renderButtonLink(ButtonType.RelationshipsBtn)}
              {renderButtonLink(ButtonType.BusinessRulesBtn, 'businessRules')}
            </>
          )}
        </div>
        <NavLink to="preview-input">
          <Button variant="ghost" size="S">
            <VisibilityIcon />
            <FormattedMessage {...messages.preview} />
          </Button>
        </NavLink>
      </div>
      <Outlet />
    </>
  );

  return (
    <div className="text-black h-full mb-5">
      {analyzeHeader}
      {analyzeBody}
    </div>
  );
}

function Tags({ tags }: { tags: MetaData[] }) {
  return (
    <div className="flex align-center">
      {tags?.map((tag) => (
        <Chip variant="filled" className="mr-1" key={tag._id} value={tag.value} />
      ))}
    </div>
  );
}

function PseudonymiseSchema() {
  const intl = useIntl();
  const { addNotification } = useNotifications();
  const { variantTwin } = usePolledVariantTwinDetails(VARIANT_TWIN_DETAILS);
  const { mutateAsync: startAsyncAssignFieldTags, isPending: isFetchingTags } =
    useAssignFieldTags();
  const { mutateAsync: startAsyncUpdateSchemaTags } = useUpdateSchemaTags();

  const [fieldToEditTags, setFieldToEditTags] = useState<Field | null>(null);
  const [searchParam, setSearchParam] = useState<string>('');

  const handleAssignFieldsTags = async () => {
    try {
      const schemaWithTagsResponse = await startAsyncAssignFieldTags({
        schema: variantTwin.dataSet?.schema as ApiSchema,
      });

      await startAsyncUpdateSchemaTags({
        dataSetId: variantTwin.dataSet?.id as string,
        tags: Object.fromEntries(
          (schemaWithTagsResponse.schema?.fields ?? []).map((field) => [
            field['name'],
            field['tags'],
          ])
        ),
      });

      addNotification({
        type: NotificationTypes.SUCCESS,
        message: intl.formatMessage(messages.updateFieldTagsSuccess),
      });
    } catch (_e) {
      addNotification({
        type: NotificationTypes.ERROR,
        message: intl.formatMessage(messages.updateFieldTagsError),
      });
    }
  };

  const getTranslatedType = (typeName: string): string => {
    const intlKey = `type_${getRawSimpleType(typeName)}`;
    if (messages[intlKey]) {
      return intl.formatMessage(messages[intlKey]);
    }
    return typeName;
  };

  const generateTableHeader = (): Header[] => [
    {
      name: 'columnName',
      label: intl.formatMessage(messages.columnName),
      hideSort: true,
    },
    {
      name: 'dataType',
      label: intl.formatMessage(messages.dataType),
      hideSort: true,
    },
    {
      name: 'count',
      label: intl.formatMessage(messages.count),
      hideSort: true,
    },
    {
      name: 'fieldTags',
      rightLabelContent: (
        <Tooltip
          content={intl.formatMessage(messages.assignFieldsTagsTooltipText)}
          className="text-[12px] border border-blue-gray-50 bg-white px-4 py-3 shadow-xl shadow-black/10 text-black max-w-xl overflow-x-auto z-[99999]"
          placement="left"
        >
          <Button
            onClick={handleAssignFieldsTags}
            disabled={isFetchingTags}
            isLoading={isFetchingTags}
            className="mr-2"
            size="M"
          >
            <FormattedMessage {...messages.assignTagsButtonText} />
          </Button>
        </Tooltip>
      ),
      label: intl.formatMessage(messages.fieldTags),
      hideSort: true,
      width: '40%',
    },
    {
      name: 'actions',
      label: '',
      hideSort: true,
    },
  ];

  const analyzeResults = variantTwin.dataSet?.analysis?.['tables']?.[0]?.['columns'] || [];
  const filteredFields = (variantTwin.dataSet?.schema?.fields || []).filter((field) => {
    return field['name'].toLowerCase().includes(searchParam.toLowerCase());
  });

  return (
    <>
      <div className="max-w-[200px] mb-6">
        <SearchElement setSearchParam={setSearchParam} />
      </div>
      <Table
        headers={generateTableHeader()}
        rows={
          filteredFields?.map((field) => {
            return {
              columnName: field['name'],
              dataType: getTranslatedType(field['type']),
              count:
                analyzeResults.find((result) => result['column_name'] === field['name'])?.[
                  'count'
                ] || 0,
              fieldTags: field['tags']?.length ? (
                <Tags tags={field['tags']} />
              ) : (
                NO_VALUE_PLACEHOLDER
              ),
              actions: (
                <div className="flex justify-end">
                  <Button
                    variant="ghost"
                    size="S"
                    className="text-primary-gray-300"
                    onClick={() => setFieldToEditTags(field)}
                    isIconButton
                  >
                    <PencilIcon className="h-4 w-4" strokeWidth={2} />
                  </Button>
                </div>
              ),
            };
          }) ?? []
        }
      />
      {fieldToEditTags && (
        <EditFieldTagsModal
          onClose={() => setFieldToEditTags(null)}
          fieldToEdit={fieldToEditTags}
        />
      )}
    </>
  );
}

export function Schema() {
  const { variantTwin, isPseudonymise } = usePolledVariantTwinDetails(VARIANT_TWIN_DETAILS);

  return isPseudonymise ? (
    <PseudonymiseSchema />
  ) : (
    <div className="[&_input]:bg-primary-gray-white">
      {/* eslint-disable-next-line @typescript-eslint/ban-ts-comment */}
      {/* @ts-expect-error */}
      <BasicStatistics tables={variantTwin.dataSet?.analysis?.tables || []} />
    </div>
  );
}

export function RelationshipsReport() {
  const { variantTwin } = usePolledVariantTwinDetails(VARIANT_TWIN_DETAILS);
  // we get "object" from the api generator
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  return <Relations relationships={variantTwin.dataSet?.analysis?.tables || []} />;
}

export function BusinessRulesReport() {
  const { variantTwin } = usePolledVariantTwinDetails(VARIANT_TWIN_DETAILS);
  // we get "object" from the api generator
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  return <BusinessRules tables={variantTwin.dataSet?.analysis?.tables || []} />;
}

export function PreviewInputReport() {
  const { variantTwin } = usePolledVariantTwinDetails(VARIANT_TWIN_DETAILS);
  if (!variantTwin.dataSet?.id) return null;
  return <PreviewInput dataSetId={variantTwin.dataSet?.id} records={MAX_INPUT_NAME_LENGTH} />;
}
