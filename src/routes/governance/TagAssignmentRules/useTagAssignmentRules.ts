import { useState } from 'react';
import { TagAssignmentRule, TagAssignmentRuleGetRequest, SortOrder } from 'api-gen/api';
import { useGetTagAssignmentRules } from 'query/tagAssignmentRules/queries';

type UseTagAssignmentRulesDataSettings = {
  itemsPerPage?: number;
  searchParam: string;
} & TagAssignmentRuleGetRequest;

export type SortParams = {
  sortColumn: string;
  sortOrder: SortOrder;
};

export interface UseTagAssignmentRulesResponse {
  tagAssignmentRules: TagAssignmentRule[];
  pageNumber: number;
  setPageNumber: (pageNumber: number) => void;
  numberOfItems: number;
  setNumberOfItems: (numberOfItems: number) => void;
  totalItems: number;
  sortByHeader: (header: string) => void;
  sortParams: SortParams;
  isLoading: boolean;
}

export default function useTagAssignmentRules({
  itemsPerPage,
  searchParam,
  ...restOfProps
}: UseTagAssignmentRulesDataSettings): UseTagAssignmentRulesResponse {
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

  const { data, isLoading } = useGetTagAssignmentRules({
    numberOfItems: numberOfItems,
    pageNumber,
    name: searchParam,
    ...restOfProps,
    ...sortParams,
  });
  const tagAssignmentRulesResponse = data?.data;
  const { content: tagAssignmentRules = [] } = tagAssignmentRulesResponse ?? {};

  return {
    tagAssignmentRules,
    pageNumber,
    setPageNumber,
    numberOfItems: numberOfItems || 0,
    setNumberOfItems,
    totalItems: (tagAssignmentRulesResponse?.totalElements || 0) as number,
    sortByHeader,
    sortParams,
    isLoading,
  };
}
