import { Outlet } from 'react-router';
import { protectionRuleSetLoader } from 'router/loaders/protectionRuleSet';
import { customName } from 'router/utils';

export const clientLoader = protectionRuleSetLoader;

export const handle = {
  getCrumb: customName,
};

export default function ViewProtectionRuleSetLayout() {
  return <Outlet />;
}
