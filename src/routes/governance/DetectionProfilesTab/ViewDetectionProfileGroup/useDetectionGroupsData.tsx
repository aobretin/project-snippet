import { useState } from 'react';
import { DetectionGroup, SortOrder } from 'api-gen/api';
import {
  useGetDetectionGroups,
  useGetDetectionGroupsInfinite,
} from 'query/detectionProfileGroups/queries';

type UseDetectionGroupsDataSettings = {
  itemsPerPage?: number;
  searchParam: string;
};

type UseDetectionGroupsInfiniteParams = {
  searchParam: string;
};

export type SortParams = {
  sortColumn: string;
  sortOrder: SortOrder;
};

export default function useDetectionGroupsData({
  itemsPerPage,
  searchParam,
}: UseDetectionGroupsDataSettings) {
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

  const { data } = useGetDetectionGroups({
    numberOfItems: numberOfItems,
    pageNumber,
    searchString: searchParam,
    ...sortParams,
  });

  const detectionGroupsResponse = data?.data;
  const detectionGroups = detectionGroupsResponse ?? {};

  return {
    detectionGroups,
    pageNumber,
    setPageNumber,
    numberOfItems: numberOfItems || 0,
    setNumberOfItems,
    totalItems: (detectionGroupsResponse?.totalElements || 0) as number,
    sortByHeader,
    sortParams,
  };
}

export const useDetectionGroupsInfiniteData = ({
  searchParam,
}: UseDetectionGroupsInfiniteParams) => {
  const { data, hasNextPage, fetchNextPage, isFetchingNextPage, isLoading } =
    useGetDetectionGroupsInfinite({
      searchString: searchParam,
      sortColumn: 'created',
      sortOrder: SortOrder.Descending,
    });
  const detectionGroupsResponse =
    data?.pages?.map((detectionGroup: DetectionGroup) => detectionGroup.data) || [];

  const formattedDetectionGroups = detectionGroupsResponse.reduce((allDetectionGroups, page) => {
    return [...allDetectionGroups, ...page];
  }, []);

  return {
    detectionGroups: formattedDetectionGroups,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  };
};

export const formatDetectionGroupData = (detectionGroup: DetectionGroup) => {
  const { id, name, description, created, profilesCount } = detectionGroup;
  return {
    id,
    name,
    description,
    created,
    profilesCount,
  };
};
