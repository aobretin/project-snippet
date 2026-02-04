import { useState } from 'react';
import { SortOrder, User } from 'api-gen/api';
import { useGetUsers } from 'query/users/queries';

export type SortParams = {
  sortColumn: string;
  sortOrder: SortOrder;
};

type UseUsersDataSettings = {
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

export default function useUsers({
  itemsPerPage,
  searchParam,
  ...restOfProps
}: UseUsersDataSettings) {
  const [pageNumber, setPageNumber] = useState(1);
  const [numberOfItems, setNumberOfItems] = useState(itemsPerPage);
  const [sortParams, setSortParams] = useState<SortParams>({
    sortColumn: 'username',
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
  const usersResponse = data?.data;
  const { content: users = [] } = usersResponse ?? {};

  return {
    users,
    pageNumber,
    setPageNumber,
    numberOfItems: numberOfItems || 0,
    setNumberOfItems,
    totalItems: (usersResponse?.totalElements || 0) as number,
    sortByHeader,
    sortParams,
    isLoading,
  };
}
