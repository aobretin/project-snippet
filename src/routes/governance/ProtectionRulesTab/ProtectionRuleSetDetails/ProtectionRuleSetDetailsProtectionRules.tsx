import { useState } from 'react';
import { FormattedMessage, IntlShape, useIntl } from 'react-intl';
import { Link } from 'react-router';
import { Typography } from '@material-tailwind/react';
import { ProtectionRuleSet } from 'api-gen';

import Button from 'components/Button/Button';
import { formatDate } from 'components/Datepicker/utils';
import EmptyResults from 'components/EmptyResults/EmptyResults';
import EmptyProjectsIcon from 'components/Icons/EmptyProjects';
import Pagination from 'components/Table/Pagination';
import Table, { Header } from 'components/Table/Table';
import TruncatedText from 'components/TruncatedText/TruncatedText';
import { extractMetaDataValuesAndJoin } from 'lib/metaData';

import { messages } from './messages';

const generateTableHeader = (intl: IntlShape): Header[] => [
  {
    name: 'name',
    label: intl.formatMessage(messages.ruleName),
    hideSort: true,
  },
  {
    name: 'jurisdictions',
    label: intl.formatMessage(messages.jurisdictions),
    hideSort: true,
  },
  {
    name: 'useCases',
    label: intl.formatMessage(messages.useCases),
    hideSort: true,
  },
  {
    name: 'fieldTags',
    label: intl.formatMessage(messages.fieldTypeTags),
    hideSort: true,
  },
  {
    name: 'transformation',
    label: intl.formatMessage(messages.transformation),
    hideSort: true,
  },
  {
    name: 'pseudonymization',
    label: intl.formatMessage(messages.pseudonymization),
    hideSort: true,
  },
  {
    name: 'enabled',
    label: intl.formatMessage(messages.enabled),
    hideSort: true,
  },
  {
    name: 'created',
    label: intl.formatMessage(messages.created),
    hideSort: true,
  },
];

const DEFAULT_ITEMS_PER_PAGE = 10;

export default function ProtectionRuleSetDetailsProtectionRules({
  protectionRuleSet,
}: {
  protectionRuleSet: ProtectionRuleSet;
}) {
  const intl = useIntl();
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [numberOfItems, setNumberOfItems] = useState<number>(DEFAULT_ITEMS_PER_PAGE);
  const { protectionRules } = protectionRuleSet;

  return (
    <div className="h-full">
      {protectionRules?.length ? (
        <>
          <Table
            cellWidth={12}
            headers={generateTableHeader(intl)}
            rows={
              protectionRules?.map(
                ({
                  id,
                  displayName,
                  jurisdictions,
                  useCases,
                  fieldTags,
                  enabled,
                  created,
                  action,
                  pseudonymizeConfig,
                }) => {
                  return {
                    id,
                    name: (
                      <Typography
                        as={Link}
                        // we need this because Typography doesn't have the "to" prop
                        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                        // @ts-ignore
                        to={`protection-rule/${id}`}
                        variant="small"
                        color="blue"
                        className="font-normal w-full flex"
                      >
                        <span className="flex-1 truncate mr-2">
                          <TruncatedText text={displayName} />
                        </span>
                      </Typography>
                    ),
                    jurisdictions: extractMetaDataValuesAndJoin(jurisdictions),
                    useCases: extractMetaDataValuesAndJoin(useCases),
                    fieldTags: extractMetaDataValuesAndJoin(fieldTags),
                    transformation: action.name,
                    pseudonymization: intl.formatMessage(
                      pseudonymizeConfig ? messages[pseudonymizeConfig.type] : messages.none
                    ),
                    enabled: enabled
                      ? intl.formatMessage(messages.yes)
                      : intl.formatMessage(messages.no),
                    created: created && formatDate(created),
                  };
                }
              ) || []
            }
          />
          <Pagination
            currentPage={pageNumber}
            totalItems={3}
            setPageNumber={setPageNumber}
            numberOfItems={numberOfItems}
            setNumberOfItems={setNumberOfItems}
          />
        </>
      ) : (
        <EmptyResults
          icon={<EmptyProjectsIcon />}
          title={messages.noProtectionRules}
          paragraph={messages.createParagraph}
          actions={
            <Link className="mt-4" to="create-protection-rule">
              <Button variant="outlined">
                <FormattedMessage {...messages.createButton} />
              </Button>
            </Link>
          }
        />
      )}
    </div>
  );
}
