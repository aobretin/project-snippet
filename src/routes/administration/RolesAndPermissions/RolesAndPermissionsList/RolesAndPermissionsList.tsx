import { IntlShape, useIntl } from 'react-intl';
import { Link } from 'react-router';
import { Typography } from '@material-tailwind/react';

import { Loader } from 'components/Loader/Loader';
import Pagination from 'components/Table/Pagination';
import Table, { Header } from 'components/Table/Table';
import TruncatedText from 'components/TruncatedText/TruncatedText';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';

import useRoles from '../useRoles';
import EmptyRoles from '../EmptyRoles/EmptyRoles';
import { messages } from './messages';

const generateTableHeader = (intl: IntlShape): Header[] => [
  { name: 'name', label: intl.formatMessage(messages.name) },
  { name: 'description', label: intl.formatMessage(messages.description), hideSort: true },
];

const DEFAULT_ITEMS_PER_PAGE = 10;

export default function RolesAndPermissionsList() {
  const intl = useIntl();
  const tableHeader = generateTableHeader(intl);

  const {
    sortByHeader,
    sortParams,
    roles,
    pageNumber,
    totalItems,
    setPageNumber,
    setNumberOfItems,
    numberOfItems,
    isLoading,
  } = useRoles({
    itemsPerPage: DEFAULT_ITEMS_PER_PAGE,
  });

  if (isLoading) {
    return <Loader />;
  }

  return !roles?.length ? (
    <EmptyRoles />
  ) : (
    <div className="flex flex-col h-full overflow-hidden">
      <Table
        headers={tableHeader}
        sortByHeader={sortByHeader}
        {...sortParams}
        rows={
          roles.map(({ id, name, description }) => {
            return {
              id,
              name: (
                <Typography
                  as={Link}
                  // we need this because Typography doesn't have the "to" prop
                  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                  // @ts-ignore
                  to={id}
                  variant="small"
                  color="blue"
                  className="font-normal w-full flex"
                >
                  <span className="flex-1 truncate mr-2">
                    <TruncatedText text={name} />
                  </span>
                </Typography>
              ),
              description: <TruncatedText text={description || NO_VALUE_PLACEHOLDER} />,
            };
          }) || []
        }
      />
      <Pagination
        currentPage={pageNumber}
        totalItems={totalItems}
        setPageNumber={setPageNumber}
        numberOfItems={numberOfItems}
        setNumberOfItems={setNumberOfItems}
      />
    </div>
  );
}
