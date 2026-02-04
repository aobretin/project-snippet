import { useState } from 'react';
import { ProtectionRuleSet, SortOrder } from 'api-gen/api';
import {
  useGetProtectionRuleSets,
  useGetProtectionRuleSetsInfinite,
} from 'query/protectionRuleSets/queries';

type UseProtectionRuleSetsDataSettings = {
  itemsPerPage?: number;
  searchParam: string;
};

type UseProtectionRuleSetsInfiniteParams = {
  searchParam: string;
};

export type SortParams = {
  sortColumn: string;
  sortOrder: SortOrder;
};

export default function useProtectionRuleSetsData({
  itemsPerPage,
  searchParam,
}: UseProtectionRuleSetsDataSettings) {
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

  const { data } = useGetProtectionRuleSets({
    numberOfItems: numberOfItems,
    pageNumber,
    searchString: searchParam,
    ...sortParams,
  });
  const protectionRuleSetsResponse = data?.data;
  const { content: protectionRuleSets } = protectionRuleSetsResponse ?? {};

  return {
    protectionRuleSets,
    pageNumber,
    setPageNumber,
    numberOfItems: numberOfItems || 0,
    setNumberOfItems,
    totalItems: (protectionRuleSetsResponse?.totalElements || 0) as number,
    sortByHeader,
    sortParams,
  };
}

export const useProtectionRuleSetsInfiniteData = ({
  searchParam,
}: UseProtectionRuleSetsInfiniteParams) => {
  const { data, hasNextPage, fetchNextPage, isFetchingNextPage, isLoading } =
    useGetProtectionRuleSetsInfinite({
      searchString: searchParam,
      sortColumn: 'created',
      sortOrder: SortOrder.Descending,
    });
  const protectionRuleSetsResponse =
    data?.pages?.map((protectionRuleSet) => protectionRuleSet.data?.content) || [];

  const formattedProtectionRuleSets = protectionRuleSetsResponse.reduce(
    (allProtectionRuleSets, page) => {
      return [...allProtectionRuleSets, ...page];
    },
    []
  );

  return {
    protectionRuleSets: formattedProtectionRuleSets,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  };
};

export const formatProtectionRuleSetData = (ruleSet: ProtectionRuleSet) => {
  const { id, name, description, protectionRules } = ruleSet;
  return {
    id,
    name,
    description,
    protectionRules,
  };
};
