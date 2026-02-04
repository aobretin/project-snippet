import { useState } from 'react';
import { MetaData, SortOrder, MetaDataGetRequest } from 'api-gen/api';
import { useGetMetaData } from 'query/metadata/queries';

type UseTagManagementDataSettings = {
  itemsPerPage?: number;
  searchParam: string;
} & MetaDataGetRequest;

export type SortParams = {
  sortColumn: string;
  sortOrder: SortOrder;
};

export interface UseTagManagementResponse {
  tags: MetaData[];
  pageNumber: number;
  setPageNumber: (pageNumber: number) => void;
  numberOfItems: number;
  setNumberOfItems: (numberOfItems: number) => void;
  totalItems: number;
  sortByHeader: (header: string) => void;
  sortParams: SortParams;
  isLoading: boolean;
}

export default function useTags({
  itemsPerPage,
  searchParam,
  ...restOfProps
}: UseTagManagementDataSettings): UseTagManagementResponse {
  const [pageNumber, setPageNumber] = useState(1);
  const [numberOfItems, setNumberOfItems] = useState(itemsPerPage);
  const [sortParams, setSortParams] = useState<SortParams>({
    sortColumn: 'value',
    sortOrder: SortOrder.Ascending,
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

  const { data, isLoading } = useGetMetaData({
    numberOfItems: numberOfItems,
    pageNumber,
    value: searchParam,
    ...restOfProps,
    ...sortParams,
  });
  const tagsResponse = data?.data;
  const { content: tags = [] } = tagsResponse ?? {};

  return {
    tags,
    pageNumber,
    setPageNumber,
    numberOfItems: numberOfItems || 0,
    setNumberOfItems,
    totalItems: (tagsResponse?.totalElements || 0) as number,
    sortByHeader,
    sortParams,
    isLoading,
  };
}
