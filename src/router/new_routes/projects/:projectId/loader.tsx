import { getProjectByIdQuery } from 'query/project/queries';
import { LoaderFunctionArgs, Outlet } from 'react-router';
import { getQueryClient, getApi, customName } from 'router/utils';

export function clientLoader({ params }: LoaderFunctionArgs) {
  const queryClient = getQueryClient();
  const api = getApi();
  const query = getProjectByIdQuery(params.projectId || '', api);

  return queryClient.fetchQuery(query);
}

export const handle = {
  getCrumb: customName,
};

export default function ProjectLoader() {
  return <Outlet />;
}
