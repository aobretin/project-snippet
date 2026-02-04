import { useState } from 'react';
import { ClassificationSet, SortOrder } from 'api-gen/api';
import {
  useGetClassificationProfileSets,
  useGetClassificationProfileSetsInfinite,
} from 'query/classificationProfileSets/queries';

type UseClassificationProfileSetsDataSettings = {
  itemsPerPage?: number;
  searchParam: string;
};

type UseClassificationProfileSetsInfiniteParams = {
  searchParam: string;
};

export type SortParams = {
  sortColumn: string;
  sortOrder: SortOrder;
};

export default function useClassificationProfileSetsData({
  itemsPerPage,
  searchParam,
}: UseClassificationProfileSetsDataSettings) {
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

  const { data } = useGetClassificationProfileSets({
    numberOfItems: numberOfItems,
    pageNumber,
    searchString: searchParam,
    ...sortParams,
  });
  const classificationProfileSetsResponse = data?.data;
  const { content: classificationProfileSets } = classificationProfileSetsResponse ?? {};

  return {
    classificationProfileSets,
    pageNumber,
    setPageNumber,
    numberOfItems: numberOfItems || 0,
    setNumberOfItems,
    totalItems: (classificationProfileSetsResponse?.totalElements || 0) as number,
    sortByHeader,
    sortParams,
  };
}

export const useClassificationProfileSetsInfiniteData = ({
  searchParam,
}: UseClassificationProfileSetsInfiniteParams) => {
  const { data, hasNextPage, fetchNextPage, isFetchingNextPage, isLoading } =
    useGetClassificationProfileSetsInfinite({
      searchString: searchParam,
      sortColumn: 'created',
      sortOrder: SortOrder.Descending,
    });
  const classificationProfileSetsResponse =
    data?.pages?.map(
      (classificationProfileSet: ClassificationSet) => classificationProfileSet.data?.content
    ) || [];

  const formattedClassificationProfileSets = classificationProfileSetsResponse.reduce(
    (allClassificationProfileSets: ClassificationSet[], page) => {
      return [...allClassificationProfileSets, ...page];
    },
    []
  );

  return {
    classificationProfileSets: formattedClassificationProfileSets,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  };
};

export const formatClassificationProfileSetData = (profileSet: ClassificationSet) => {
  const { id, name, description, profilesCount, created } = profileSet;
  return {
    id,
    name,
    description,
    profilesCount,
    created,
  };
};
