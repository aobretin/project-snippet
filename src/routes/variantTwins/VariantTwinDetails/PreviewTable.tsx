import Table, { GenericSortOrderEnum, GenericSortParams, Header } from 'components/Table/Table';
import { useMemo, useState } from 'react';
import { FormattedMessage, MessageDescriptor } from 'react-intl';
import Pagination from 'components/Table/Pagination';

import { Loader } from 'components/Loader/Loader';

const DEFAULT_ROWS_PER_PAGE = 10;

interface PreviewOutputProps {
  title?: MessageDescriptor;
  isLoading: boolean;
  data: object[];
}

export default function PreviewTable({ title, isLoading, data }: PreviewOutputProps) {
  const [sortParams, setSortParams] = useState<GenericSortParams>();
  const [pageNumber, setPageNumber] = useState(1);
  const [numberOfItems, setNumberOfItems] = useState(DEFAULT_ROWS_PER_PAGE);

  const headers: Header[] =
    Object.keys(data[0] || {}).map((name) => ({
      name,
      label: name,
    })) || [];

  const sortByHeader = (header: string) => {
    let newSortOrder = GenericSortOrderEnum.Ascending;
    if (sortParams?.sortColumn === header && newSortOrder === sortParams?.sortOrder) {
      newSortOrder = GenericSortOrderEnum.Descending;
    }

    setSortParams({
      sortColumn: header,
      sortOrder: newSortOrder,
    });
  };

  const rows = useMemo(() => {
    if (!data || !sortParams?.sortColumn) return data || [];
    const { sortColumn } = sortParams;

    return data.sort((a, b) => {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      //@ts-ignore
      if (a[sortColumn] === b[sortColumn]) return 0;
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      //@ts-ignore
      if (a[sortColumn] > b[sortColumn]) {
        return sortParams?.sortOrder === GenericSortOrderEnum.Ascending ? 1 : -1;
      } else {
        return sortParams?.sortOrder === GenericSortOrderEnum.Ascending ? -1 : 1;
      }
    });
  }, [sortParams, data]);

  const paginatedRows = useMemo(() => {
    return rows.slice(
      (pageNumber - 1) * numberOfItems,
      (pageNumber - 1) * numberOfItems + numberOfItems
    );
  }, [rows, numberOfItems, pageNumber]);

  return (
    <div>
      {title && (
        <div>
          <FormattedMessage {...title} />
        </div>
      )}
      {isLoading ? (
        <Loader />
      ) : (
        <div>
          <div className="overflow-x-scroll">
            <Table
              headers={headers}
              sortByHeader={sortByHeader}
              rows={paginatedRows}
              {...sortParams}
            />
          </div>
          <div className="mt-4">
            <Pagination
              currentPage={pageNumber}
              totalItems={(data.length || 1) - 1}
              setPageNumber={setPageNumber}
              numberOfItems={numberOfItems}
              setNumberOfItems={setNumberOfItems}
            />
          </div>
        </div>
      )}
    </div>
  );
}
