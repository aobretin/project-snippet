// There is still a discrepancy between the test and the real app axios versions.
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
import { Configuration, ConfigurationParameters } from 'api-gen/configuration';

import {
  AuditApi,
  ConnectionProfilesApi,
  DataSetControllerApi,
  DetectionProfilesApi,
  EulaControllerApi,
  ExportApi,
  GroupsApi,
  JdbcMetadataControllerApi,
  KAnonymityRulesApi,
  LicenseApi,
  MetaDataApi,
  ProjectsApi,
  ProtectionRulesApi,
  ProtectionRuleSetsApi,
  RiskScoreProfileApi,
  RolesApi,
  SdkActionApi,
  SystemApi,
  TagAssignmentRuleApi,
  UsageReportApi,
  UsersApi,
  VariantTwinRecordsApi,
  VariantTwinsApi,
  DetectionGroupsApi,
  PolicyApi,
  ClassificationSetsApi,
  ClassificationProfilesApi,
} from 'api-gen/api';

import axios, { AxiosInstance } from 'axios';
import { IApiError, generateAPIError } from '.';
import React, { PropsWithChildren } from 'react';

export type Api = {
  system: SystemApi;
  eula: EulaControllerApi;
  metaData: MetaDataApi;
  dataSet: DataSetControllerApi;
  jdbc: JdbcMetadataControllerApi;
  metrics: MetricsApi;
  connectionProfiles: ConnectionProfilesApi;
  projects: ProjectsApi;
  sdkAction: SdkActionApi;
  exportDataController: ExportDataControllerApi;
  variantTwins: VariantTwinsApi;
  variantTwinRecords: VariantTwinRecordsApi;
  license: LicenseApi;
  audit: AuditApi;
  protectionRuleSets: ProtectionRuleSetsApi;
  protectionRules: ProtectionRulesApi;
  tagAssignmentRules: TagAssignmentRuleApi;
  export: ExportApi;
  roles: RolesApi;
  users: UsersApi;
  usageReport: UsageReportApi;
  groups: GroupsApi;
  kAnonymityRules: KAnonymityRulesApi;
  riskScoreProfile: RiskScoreProfileApi;
  detectionProfile: DetectionProfilesApi;
  detectionGroups: DetectionGroupsApi;
  protectionPolicy: PolicyApi;
  classificationProfileSets: ClassificationSetsApi;
  classificationProfiles: ClassificationProfilesApi;
};

type ApiContext = {
  api: Api;
};

const apiContext = React.createContext<ApiContext | null>(null);

export const withFormattedApiError =
  (callback: (err: IApiError<unknown>) => void) =>
  (error: unknown, variables: unknown): void => {
    callback(
      generateAPIError(
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore: err is AxiosError
        error,
        variables
      )
    );
  };

export const Provider: React.FC<PropsWithChildren<ApiContext>> = ({ api, children }) => {
  return <apiContext.Provider value={{ api }}>{children}</apiContext.Provider>;
};

export const useApi = (): Api => {
  const contextValue = React.useContext(apiContext);

  if (contextValue === null) {
    throw new Error('You may only call useApi from a component within the api provider context');
  }
  return contextValue.api;
};

export function getAxios() {
  if (!import.meta.env.DEV || !import.meta.env.VITE_SNOWFLAKE_USER) return axios;
  return axios.create({
    headers: { 'Sf-Context-Current-User': import.meta.env.VITE_SNOWFLAKE_USER },
  });
}

export const createApi = (
  accessToken: ConfigurationParameters['accessToken'],
  axiosInstance?: AxiosInstance
): Api => {
  const config = new Configuration({ accessToken });

  return {
    audit: new AuditApi(config, undefined, axiosInstance),
    connectionProfiles: new ConnectionProfilesApi(config, undefined, axiosInstance),
    dataSet: new DataSetControllerApi(config, undefined, axiosInstance),
    eula: new EulaControllerApi(config, undefined, axiosInstance),
    export: new ExportApi(config, undefined, axiosInstance),
    jdbc: new JdbcMetadataControllerApi(config, undefined, axiosInstance),
    kAnonymityRules: new KAnonymityRulesApi(config, undefined, axiosInstance),
    license: new LicenseApi(config, undefined, axiosInstance),
    metaData: new MetaDataApi(config, undefined, axiosInstance),
    projects: new ProjectsApi(config, undefined, axiosInstance),
    protectionRules: new ProtectionRulesApi(config, undefined, axiosInstance),
    protectionRuleSets: new ProtectionRuleSetsApi(config, undefined, axiosInstance),
    riskScoreProfile: new RiskScoreProfileApi(config, undefined, axiosInstance),
    roles: new RolesApi(config, undefined, axiosInstance),
    sdkAction: new SdkActionApi(config, undefined, axiosInstance),
    system: new SystemApi(config, undefined, axiosInstance),
    tagAssignmentRules: new TagAssignmentRuleApi(config, undefined, axiosInstance),
    users: new UsersApi(config, undefined, axiosInstance),
    groups: new GroupsApi(config, undefined, axiosInstance),
    usageReport: new UsageReportApi(config, undefined, axiosInstance),
    variantTwinRecords: new VariantTwinRecordsApi(config, undefined, axiosInstance),
    variantTwins: new VariantTwinsApi(config, undefined, axiosInstance),
    detectionProfile: new DetectionProfilesApi(config, undefined, axiosInstance),
    detectionGroups: new DetectionGroupsApi(config, undefined, axiosInstance),
    protectionPolicy: new PolicyApi(config, undefined, axiosInstance),
    classificationProfiles: new ClassificationProfilesApi(config, undefined, axiosInstance),
    classificationProfileSets: new ClassificationSetsApi(config, undefined, axiosInstance),
  };
};
