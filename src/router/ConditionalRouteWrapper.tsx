import React, { ReactNode } from 'react';
import { useRouteLoaderData } from 'react-router';

import Nav from 'components/layout/Nav/Nav';
import NotFound from 'components/Errors/NotFound';
import {
  ADMINISTRATION_CONNECTION_PROFILES,
  ADMINISTRATION_TAG_MANAGEMENT,
  GOVERNANCE_K_ANONYMITY_RULES,
  GOVERNANCE_PROTECTION_RULES,
  GOVERNANCE_RISK_SCORE_RULES,
  GOVERNANCE_TAG_ASSIGNMENT_RULES,
  PROJECTS,
} from 'lib/constants';
import { RootDataLoaderReturnValue } from 'router/loaders/root';
import { ROOT_LOADER } from 'router/ids';

interface ConditionalRouteWrapperProps {
  children: ReactNode;
}

const enableStructuredProcessingRestrictedRoutes = [
  `/${GOVERNANCE_PROTECTION_RULES}`,
  `/${GOVERNANCE_K_ANONYMITY_RULES}`,
  `/${GOVERNANCE_TAG_ASSIGNMENT_RULES}`,
  `/${GOVERNANCE_RISK_SCORE_RULES}`,
  `/${ADMINISTRATION_CONNECTION_PROFILES}`,
  `/${ADMINISTRATION_TAG_MANAGEMENT}`,
];

const ConditionalRouteWrapper: React.FC<ConditionalRouteWrapperProps> = ({ children }) => {
  const { featureFlags } = useRouteLoaderData(ROOT_LOADER) as RootDataLoaderReturnValue;

  const routePath = window.location.pathname;

  if (
    (enableStructuredProcessingRestrictedRoutes.includes(routePath) ||
      routePath.startsWith(`/${PROJECTS}`)) &&
    !featureFlags.enableStructuredProcessing
  ) {
    return (
      <div className="h-full flex flex-col" data-testid="app-wrapper">
        <Nav />
        <div className="flex flex-col flex-1 px-6 pt-4">
          <NotFound />
        </div>
        <div className="text-center text-subTitle font-medium leading-8">
          © 2012-{new Date().getFullYear()} Anonos
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default ConditionalRouteWrapper;
