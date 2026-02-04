import { Outlet } from 'react-router';
import { tagAssignmentRuleLoader } from 'router/loaders/tagAssignmentRule';
import { customName } from 'router/utils';

export const clientLoader = tagAssignmentRuleLoader;

export const handle = {
  getCrumb: customName,
};

export default function EditTagAssignmentRuleRoute() {
  return <Outlet />;
}
