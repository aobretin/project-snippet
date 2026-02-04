import { useState } from 'react';
import { useGetVariantTwins } from 'query/variantTwins/queries';
import { SortOrder, VariantTwin, VariantTwinGetRequest } from 'api-gen/api';

type UseTagManagementDataSettings = {
  itemsPerPage?: number;
} & VariantTwinGetRequest;

export type SortParams = {
  sortColumn: string;
  sortOrder: SortOrder;
};

export interface UseVariantTwinResponse {
  variantTwins: VariantTwin[];
  totalItems: number;
  sortByHeader: (header: string) => void;
  sortParams: SortParams;
  isLoading: boolean;
  isRelinking?: boolean;
}

export default function useVariantTwins({
  isRelinking,
  ...restOfProps
}: UseTagManagementDataSettings): UseVariantTwinResponse {
  const [sortParams, setSortParams] = useState<SortParams>({
    sortColumn: 'created',
    sortOrder: SortOrder.Descending,
  });

  const sortByHeader = (header: string) => {
    let newSortOrder = SortOrder.Descending;
    if (sortParams.sortColumn === header && newSortOrder === sortParams.sortOrder) {
      newSortOrder = SortOrder.Ascending;
    }

    setSortParams({
      sortColumn: header,
      sortOrder: newSortOrder,
    });
  };

  const { data, isLoading } = useGetVariantTwins({
    isRelinking,
    ...restOfProps,
    ...sortParams,
  });

  const variantTwinsResponse = data?.data;
  const { content: variantTwins = [] } = variantTwinsResponse ?? {};

  return {
    variantTwins: variantTwins,
    totalItems: (variantTwinsResponse?.totalElements || 0) as number,
    sortByHeader,
    sortParams,
    isLoading,
  };
}
