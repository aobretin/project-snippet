import { getProjectByIdQuery } from 'query/project/queries';
import { LoaderFunctionArgs, Outlet } from 'react-router';
import { customName, getApi, getQueryClient } from 'router/utils';

export const handle = {
  getCrumb: customName,
};

export function clientLoader({ params }: LoaderFunctionArgs) {
  const queryClient = getQueryClient();
  const api = getApi();
  const query = getProjectByIdQuery(params.projectId || '', api);

  return queryClient.fetchQuery(query);
}

export default function ProjectRoute() {
  return <Outlet />;
}
