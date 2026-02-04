import { Api } from 'query/api';
import { getProjectByIdQuery } from 'query/project/queries';
import { QueryClient } from '@tanstack/react-query';
import { LoaderFunctionArgs } from 'react-router';

export const projectLoader =
  (queryClient: QueryClient, api: Api) =>
  async ({ params }: LoaderFunctionArgs) => {
    const query = getProjectByIdQuery(params.projectId as string, api);

    return queryClient.fetchQuery(query);
  };

export type ProjectLoaderReturnType = Awaited<ReturnType<ReturnType<typeof projectLoader>>>;
