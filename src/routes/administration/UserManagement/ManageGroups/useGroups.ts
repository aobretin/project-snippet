import { useState } from 'react';
import { SortOrder, User } from 'api-gen/api';
import { useGetUsers } from 'query/groups/queries';

export type SortParams = {
  sortColumn: string;
  sortOrder: SortOrder;
};

type UseGroupsDataSettings = {
  itemsPerPage?: number;
  searchParam: string;
};

export interface UseUsersResponse {
  users: User[];
  pageNumber: number;
  setPageNumber: (pageNumber: number) => void;
  numberOfItems: number;
  setNumberOfItems: (numberOfItems: number) => void;
  totalItems: number;
  sortByHeader: (header: string) => void;
  sortParams: SortParams;
  isLoading: boolean;
}

export default function useGroups({
  itemsPerPage,
  searchParam,
  ...restOfProps
}: UseGroupsDataSettings) {
  const [pageNumber, setPageNumber] = useState(1);
  const [numberOfItems, setNumberOfItems] = useState(itemsPerPage);
  const [sortParams, setSortParams] = useState<SortParams>({
    sortColumn: 'name',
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

  const { data, isLoading } = useGetUsers({
    numberOfItems: numberOfItems,
    pageNumber,
    searchParam,
    ...restOfProps,
    ...sortParams,
  });

  const groupsResponse = data?.data;
  const groups = groupsResponse ?? {};

  // update to this when/if be implements it
  // const { content: groups = [] } = groupsResponse ?? {};

  return {
    groups,
    pageNumber,
    setPageNumber,
    numberOfItems: numberOfItems || 0,
    setNumberOfItems,
    totalItems: (groupsResponse?.totalElements || 0) as number,
    sortByHeader,
    sortParams,
    isLoading,
  };
}
