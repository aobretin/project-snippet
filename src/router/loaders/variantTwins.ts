import {
  getVariantTwinByIdQuery,
  getVariantTwinRiskScoreQuery,
  useGetVariantTwinById,
} from 'query/variantTwins/queries';
import { LoaderFunctionArgs, useRouteLoaderData } from 'react-router';
import {
  SimulateVariantTwinConfig,
  VariantTwin,
  VariantTwinApprovalStatus,
  TaskStatus,
  VariantTwinApproach,
  RiskScoreCalculation,
  RiskScoreConfig,
} from 'api-gen/api';
import { useEffect, useMemo, useState } from 'react';
import { isPseudonymizeConfig } from 'lib/types';
import { getRiskScoreQuery } from 'query/riskScore/queries';
import { getApi, getQueryClient } from 'router/utils';

const POLL_INTERVAL = 2_500;

export async function variantTwinLoader({ params }: LoaderFunctionArgs) {
  const api = getApi();
  const queryClient = getQueryClient();

  const query = getVariantTwinByIdQuery(params.jobId || 'invalid-id', api);

  return queryClient.fetchQuery(query);
}

export type VariantTwinLoaderReturnType = Awaited<ReturnType<typeof variantTwinLoader>>;

export function isVariantTwinIngesting(vt: VariantTwin): boolean {
  return (
    !!vt.dataSet?.ingestStatus &&
    [TaskStatus.Created, TaskStatus.Submitted, TaskStatus.Running].includes(vt.dataSet.ingestStatus)
  );
}

export function isTaskProcessing(vt: VariantTwin): boolean {
  return (
    !!vt.task &&
    [TaskStatus.Created, TaskStatus.Submitted, TaskStatus.Running].includes(vt.task.status)
  );
}

// usePolledVariantTwinDetails combines a route loader with a polling system to keep data fetching
// logic together and components simple
export function usePolledVariantTwinDetails(route: string) {
  const { data: initialData } = useRouteLoaderData(route) as VariantTwinLoaderReturnType;
  const [latestVariantTwin, setLatestVariantTwin] = useState(initialData);
  const isSimulate = initialData.config.type === VariantTwinApproach.Simulate;
  const isPseudonymise = initialData.config.type === VariantTwinApproach.Pseudonymized;

  const { data: polledVariantTwin } = useGetVariantTwinById({
    id: latestVariantTwin.id,
    refetchInterval:
      isVariantTwinIngesting(latestVariantTwin) || isTaskProcessing(latestVariantTwin)
        ? POLL_INTERVAL
        : undefined,
  });

  const variantTwin = useMemo(
    () => polledVariantTwin?.data ?? initialData,
    [polledVariantTwin, initialData]
  );

  const isCompleted = variantTwin.task?.status === TaskStatus.Completed;
  const isApproved = variantTwin.approvalStatus === VariantTwinApprovalStatus.Approved;
  const isStartJobDisabledIfSimulate =
    isSimulate &&
    !Object.keys((variantTwin.config as SimulateVariantTwinConfig)?.tableConfigs).length;

  useEffect(() => {
    setLatestVariantTwin(variantTwin);
  }, [setLatestVariantTwin, variantTwin]);

  return {
    variantTwin,
    isSimulate,
    isPseudonymise,
    isCompleted,
    isApproved,
    isStartJobDisabledIfSimulate,
    isAnalyzing: isVariantTwinIngesting(variantTwin),
    isProcessing: isTaskProcessing(variantTwin),
  };
}

export async function variantTwinRiskScoreLoader({ params }: LoaderFunctionArgs): Promise<null | {
  calculation: RiskScoreCalculation;
  configuration: RiskScoreConfig;
}> {
  const api = getApi();
  const queryClient = getQueryClient();

  const { jobId } = params;
  const vt = await api.variantTwins.getVariantTwinById({ id: jobId || '' });
  const dataSetId = vt.data.dataSet?.id || '';
  if (!isPseudonymizeConfig(vt.data.config)) {
    return null;
  }
  const transformations = vt.data.config.transformations;

  const riskScoreConfig = await queryClient.fetchQuery(getRiskScoreQuery(api));

  const riskScoreCalculation = await queryClient.fetchQuery(
    getVariantTwinRiskScoreQuery(api, {
      dataSetId,
      transformations,
      kAnonymityThreshold: vt.data.config.kAnonymityThreshold,
    })
  );
  return {
    configuration: riskScoreConfig.data,
    calculation: riskScoreCalculation.data,
  };
}

export type VariantTwinRiskScoreLoaderReturnType = Awaited<
  ReturnType<typeof variantTwinRiskScoreLoader>
>;
