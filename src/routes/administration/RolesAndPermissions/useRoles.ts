import { useState } from 'react';
import { RoleRepresentation, SortOrder } from 'api-gen/api';
import { useGetRoles } from 'query/roles/queries';

export type SortParams = {
  sortColumn: string;
  sortOrder: SortOrder;
};

type UseRolesDataSettings = {
  itemsPerPage?: number;
};

export interface UseRolesResponse {
  roles: RoleRepresentation[];
  pageNumber: number;
  setPageNumber: (pageNumber: number) => void;
  numberOfItems: number;
  setNumberOfItems: (numberOfItems: number) => void;
  totalItems: number;
  sortByHeader: (header: string) => void;
  sortParams: SortParams;
  isLoading: boolean;
}

export default function useRoles({ itemsPerPage }: UseRolesDataSettings) {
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

  const { data, isLoading } = useGetRoles({
    numberOfItems: numberOfItems,
    pageNumber,
    ...sortParams,
  });

  const rolesResponse = data?.data;
  const { content: roles = [] } = rolesResponse ?? {};

  return {
    roles,
    pageNumber,
    setPageNumber,
    numberOfItems: numberOfItems || 0,
    setNumberOfItems,
    totalItems: (rolesResponse?.totalElements || 0) as number,
    sortByHeader,
    sortParams,
    isLoading,
  };
}
