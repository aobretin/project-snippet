import { LoaderFunctionArgs } from 'react-router';
import { getRoleByIdQuery } from 'query/roles/queries';
import { getApi, getQueryClient } from 'router/utils';

export default function rolesLoader({ params }: LoaderFunctionArgs) {
  const api = getApi();
  const queryClient = getQueryClient();
  const query = getRoleByIdQuery({ id: params.roleId as string }, api);

  return queryClient.fetchQuery(query);
}

export type TagAssignmentRuleLoaderReturnType = Awaited<ReturnType<typeof rolesLoader>>;
