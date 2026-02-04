import { LoaderFunctionArgs } from 'react-router';
import { getApi, getQueryClient } from 'router/utils';
import { getClassificationProfileSetByIdQuery } from 'query/classificationProfileSets/queries';

export async function classificationProfileSetLoader({ params }: LoaderFunctionArgs) {
  const api = getApi();
  const queryClient = getQueryClient();

  const query = getClassificationProfileSetByIdQuery(params.classificationProfileSetId || '', api);

  return queryClient.fetchQuery(query);
}

export type ClassificationProfileSetLoaderReturnType = Awaited<
  ReturnType<typeof classificationProfileSetLoader>
>;
