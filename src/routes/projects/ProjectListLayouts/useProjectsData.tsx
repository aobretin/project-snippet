import { useState } from 'react';
import { Project, SortOrder } from 'api-gen/api';
import { useGetProjects, useGetProjectsInfinite } from 'query/project/queries';

import { formatDate } from 'components/Datepicker/utils';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';
import { extractGroupsValuesAndJoin } from 'lib/system';
import { extractMetaDataValuesAndJoin } from 'lib/metaData';

type UseProjectsDataSettings = {
  itemsPerPage?: number;
  searchParam: string;
};

type UseProjectsInfiniteParams = {
  searchParam: string;
};

export type SortParams = {
  sortColumn: string;
  sortOrder: SortOrder;
};

export default function useProjectsData({ itemsPerPage, searchParam }: UseProjectsDataSettings) {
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

  const { data, isLoading } = useGetProjects({
    numberOfItems: numberOfItems,
    pageNumber,
    searchParam,
    ...sortParams,
  });
  const projectsResponse = data?.data;
  const { content: projects } = projectsResponse ?? {};

  return {
    projects,
    pageNumber,
    setPageNumber,
    numberOfItems: numberOfItems || 0,
    setNumberOfItems,
    totalItems: (projectsResponse?.totalElements || 0) as number,
    sortByHeader,
    sortParams,
    isLoading,
  };
}

export const useProjectsInfiniteData = ({ searchParam }: UseProjectsInfiniteParams) => {
  const { data, hasNextPage, fetchNextPage, isFetchingNextPage, isLoading } =
    useGetProjectsInfinite({
      searchParam,
      sortColumn: 'created',
      sortOrder: SortOrder.Descending,
    });
  const projectsResponse = data?.pages?.map((p) => p.data?.content) || [];

  const formattedProjects = projectsResponse.reduce((allProjects, page) => {
    return [...allProjects, ...page];
  }, []);

  return {
    projects: formattedProjects,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  };
};

export const formatProjectData = (project: Project) => {
  const {
    id,
    name,
    description,
    accessGroups,
    tags,
    created,
    owner,
    dataController,
    recipients,
    jurisdictions,
    useCases,
  } = project;
  return {
    id,
    name,
    description,
    tags: tags?.map((t) => t.value),
    accessGroups: extractGroupsValuesAndJoin(accessGroups),
    created: created && formatDate(created),
    owner: owner || NO_VALUE_PLACEHOLDER,
    dataController: dataController ? dataController.value : NO_VALUE_PLACEHOLDER,
    recipients: extractMetaDataValuesAndJoin(recipients),
    jurisdictions: extractMetaDataValuesAndJoin(jurisdictions),
    useCases: extractMetaDataValuesAndJoin(useCases),
  };
};
