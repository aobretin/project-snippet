import { useState } from 'react';
import { SortOrder } from 'api-gen/api';
import { useGetDataSets } from 'query/dataSet/queries';

type UseDataSetsDataSettings = {
  itemsPerPage?: number;
  projectId: string;
};

export type SortParams = {
  sortColumn: string;
  sortOrder: SortOrder;
};

export default function useDataSetsData({ itemsPerPage, projectId }: UseDataSetsDataSettings) {
  const [pageNumber, setPageNumber] = useState(1);
  const [numberOfItems, setNumberOfItems] = useState(itemsPerPage);
  const [sortParams, setSortParams] = useState<SortParams>({
    sortColumn: 'created',
    sortOrder: SortOrder.Descending,
  });
  const sortByHeader = (header: string) => {
    let newSortOrder = SortOrder.Ascending;
    if (sortParams.sortColumn === header && newSortOrder === sortParams.sortOrder) {
      newSortOrder = SortOrder.Descending;
    }

    setSortParams({
      sortColumn: header,
      sortOrder: newSortOrder,
    });
  };

  const { data, isLoading } = useGetDataSets({
    projectId,
    pageNumber,
    numberOfItems: numberOfItems,
    ...sortParams,
  });
  const dataSetsResponse = data?.data;
  const { content: dataSets } = dataSetsResponse ?? {};

  return {
    dataSets,
    pageNumber,
    setPageNumber,
    numberOfItems: numberOfItems || 0,
    setNumberOfItems,
    totalItems: (dataSetsResponse?.totalElements || 0) as number,
    sortByHeader,
    sortParams,
    isLoading,
  };
}
