import CardHeader from 'components/layout/CardHeader/CardHeader';
import { ReverseVariantTwinFormattedReponse } from './ReversePseudonym';
import { messages } from './messages';
import Button from 'components/Button/Button';
import { FormattedMessage, IntlShape, useIntl } from 'react-intl';
import { Link } from 'react-router';
import Table, { Header } from 'components/Table/Table';

interface OutputFieldsProps {
  onPrev: () => void;
  originalDataFields: ReverseVariantTwinFormattedReponse;
}

const generateTableHeader = (intl: IntlShape): Header[] => [
  {
    name: 'pseudonym',
    label: intl.formatMessage(messages.pseudonymHeader),
    hideSort: true,
    width: '40%',
  },
  {
    name: 'field',
    label: intl.formatMessage(messages.fieldHeader),
    hideSort: true,
    width: '20%',
  },
  {
    name: 'type',
    label: intl.formatMessage(messages.typeHeader),
    hideSort: true,
    width: '20%',
  },
  {
    name: 'value',
    label: intl.formatMessage(messages.originalValueHeader),
    hideSort: true,
    width: '20%',
  },
];

export default function OutputFields({ onPrev, originalDataFields }: OutputFieldsProps) {
  const intl = useIntl();

  return (
    <div>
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
        <div className="flex gap-4">
          <span>
            <FormattedMessage {...messages.originalProjectLabel} />
          </span>

          <span>
            <Link
              to={`/projects/${originalDataFields.originalProject.id}`}
              className="text-primary-blue-700"
            >
              {originalDataFields.originalProject.name}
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
              to={`/projects/${originalDataFields.originalProject.id}/job/${originalDataFields.originalVariantTwin.id}/${originalDataFields.originalVariantTwin.type.toLowerCase()}`}
            >
              {originalDataFields.originalVariantTwin.name}
            </Link>
          </span>
        </div>
      </div>

      <Table headers={generateTableHeader(intl)} rows={originalDataFields.rows.map((row) => row)} />
    </div>
  );
}
