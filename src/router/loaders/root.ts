import { Api } from 'query/api';
import { getStatusEulaQuery, getLatestEulaQuery } from 'query/eula/queries';
import { getMetaDataQuery } from 'query/metadata/queries';
import { getLicenseInfoQuery } from 'query/license/queries';
import {
  getActionsQuery,
  getBuildInfoQuery,
  getFeatureFlagsQuery,
  getGroupsQuery,
} from 'query/system/queries';
import { QueryClient } from '@tanstack/react-query';
import { DataEmbassyPermissions } from 'lib/useAuth';
import { data } from 'react-router';
import { INVALID_LICENSE } from 'components/Errors/constants';
import { getAuditEventTypesQuery } from 'query/audit/queries';
import { getSdkActionsQuery } from 'query/sdk/queries';
import { getRiskScoreQuery } from 'query/riskScore/queries';
import { getApi, getAuth, getQueryClient } from 'router/utils';

export const groupsLoader =
  (queryClient: QueryClient, api: Api, shouldMakeCall: boolean) => async () => {
    const query = getGroupsQuery({}, api, shouldMakeCall);

    if (!shouldMakeCall) return;

    return queryClient.fetchQuery(query);
  };

export const sdkActionsLoader = (queryClient: QueryClient, api: Api) => async () => {
  const query = getSdkActionsQuery({}, api);

  return queryClient.fetchQuery(query);
};

export const metaDataLoader = (queryClient: QueryClient, api: Api) => async () => {
  const query = getMetaDataQuery({}, api);

  return queryClient.fetchQuery(query);
};

export const eulaStatusLoader = (queryClient: QueryClient, api: Api) => async (token: string) => {
  const query = getStatusEulaQuery(token, api);

  return queryClient.fetchQuery(query);
};

export const eulaLatestEulaLoader = (queryClient: QueryClient, api: Api) => async () => {
  const query = getLatestEulaQuery(api);

  return queryClient.fetchQuery(query);
};

export const licenseInfoLoader = (queryClient: QueryClient, api: Api) => () => {
  const query = getLicenseInfoQuery(api);
  return queryClient.fetchQuery(query);
};

export const auditEventTypes =
  (queryClient: QueryClient, api: Api, isAuditor: boolean) => async () => {
    if (!isAuditor) {
      return null;
    }
    const query = getAuditEventTypesQuery(api);

    return queryClient.fetchQuery(query);
  };

export const actionsLoader = (queryClient: QueryClient, api: Api) => async () => {
  const query = getActionsQuery(api);
  return queryClient.fetchQuery(query);
};

export const riskScoreLoader = (queryClient: QueryClient, api: Api) => async () => {
  const query = getRiskScoreQuery(api);
  return queryClient.fetchQuery(query);
};

export const featureFlagsLoader = (queryClient: QueryClient, api: Api) => async () => {
  const query = getFeatureFlagsQuery(api);
  return queryClient.fetchQuery(query);
};

export const buildInfoLoader = (queryClient: QueryClient, api: Api) => async () => {
  const query = getBuildInfoQuery(api);
  return queryClient.fetchQuery(query);
};

export async function rootLoader() {
  const api = getApi();
  const client = getQueryClient();
  const auth = getAuth();

  const shouldMakeGroupsCall =
    auth.isAdmin || auth.hasPermission(DataEmbassyPermissions.CanWriteDataSources);
  const isAuditor = auth.isAdmin || auth.hasPermission(DataEmbassyPermissions.CanManageAudit);

  const results = await Promise.all([
    metaDataLoader(client, api)(),
    eulaStatusLoader(client, api)(auth.authToken as string),
    eulaLatestEulaLoader(client, api)(),
    groupsLoader(client, api, shouldMakeGroupsCall)(),
    licenseInfoLoader(client, api)(),
    auditEventTypes(client, api, isAuditor)(),
    actionsLoader(client, api)(),
    featureFlagsLoader(client, api)(),
    sdkActionsLoader(client, api)(),
    riskScoreLoader(client, api)(),
    buildInfoLoader(client, api)(),
  ]);

  const [
    metaData,
    eulaStatus,
    eulaAgreement,
    groups,
    licenseInfo,
    auditEventsTypes,
    actions,
    featureFlags,
    sdkActions,
    riskScore,
    buildInfo,
  ] = results;

  // Show error for invalid license
  if (!licenseInfo || !licenseInfo.data || !licenseInfo.data.isLicenseValid) {
    throw data({ errorCode: INVALID_LICENSE }, { status: 401 });
  }

  return {
    metaData: metaData?.data,
    eula: eulaStatus?.data?.eula,
    agreement: eulaAgreement?.data.agreement,
    groups: groups?.data?.groups,
    license: licenseInfo?.data,
    auditEventsTypes: auditEventsTypes?.data?.eventTypes || {},
    featureFlags: featureFlags?.data?.features.reduce(
      (processedFeatures, { id, enabled }) => ({ ...processedFeatures, [id]: enabled }),
      {}
    ) as Record<string, boolean>,
    actions,
    sdkActions,
    riskScore,
    buildInfo: buildInfo?.data,
  };
}

export type RootDataLoaderReturnValue = Awaited<ReturnType<typeof rootLoader>>;
