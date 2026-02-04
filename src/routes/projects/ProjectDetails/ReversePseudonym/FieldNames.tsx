import CardHeader from 'components/layout/CardHeader/CardHeader';
import { ReverseFieldNameRows } from './ReversePseudonym';
import { messages } from './messages';
import Button from 'components/Button/Button';
import { FormattedMessage, IntlShape, useIntl } from 'react-intl';
import { Link } from 'react-router';
import Table, { Header } from 'components/Table/Table';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';

interface FieldNamesProps {
  onPrev: () => void;
  fieldNameFields: ReverseFieldNameRows[];
}

const generateTableHeader = (intl: IntlShape): Header[] => [
  {
    name: 'pseudonym',
    label: intl.formatMessage(messages.pseudonymHeader),
    hideSort: true,
    width: '40%',
  },
  {
    name: 'inputField',
    label: intl.formatMessage(messages.inputFieldNameHeader),
    hideSort: true,
    width: '20%',
  },
  {
    name: 'originalProject',
    label: intl.formatMessage(messages.originalProjectLabel),
    hideSort: true,
    width: '20%',
  },
  {
    name: 'originalVariantTwin',
    label: intl.formatMessage(messages.originalVariantTwinLabel),
    hideSort: true,
    width: '20%',
  },
];

export default function FieldNames({ onPrev, fieldNameFields }: FieldNamesProps) {
  const intl = useIntl();

  return (
    <>
      <CardHeader
        hasBorder={false}
        className="!pb-0"
        title={
          <span className="text-main font-medium text-black">
            <FormattedMessage {...messages.stepTwoTitle} />
          </span>
        }
      >
        <Button variant="outlined" onClick={onPrev}>
          <FormattedMessage {...messages.backBtnText} />
        </Button>
      </CardHeader>

      <div className="flex gap-12 text-[14px] font-medium mb-6">
        <Table
          headers={generateTableHeader(intl)}
          rows={
            fieldNameFields.map(({ pseudonym, field, originalProject, originalVariantTwin }) => {
              return {
                pseudonym,
                inputField: field,
                originalProject: originalProject ? (
                  <span className="text-primary-blue-400">
                    <Link to={`/projects/${originalProject.id}`}>{originalProject.name}</Link>
                  </span>
                ) : (
                  NO_VALUE_PLACEHOLDER
                ),
                originalVariantTwin:
                  originalProject && originalVariantTwin ? (
                    <span className="text-primary-blue-400">
                      <Link to={`/projects/${originalProject.id}/job/${originalVariantTwin.id}`}>
                        {originalVariantTwin.name}
                      </Link>
                    </span>
                  ) : (
                    NO_VALUE_PLACEHOLDER
                  ),
              };
            }) || []
          }
        />
      </div>
    </>
  );
}
