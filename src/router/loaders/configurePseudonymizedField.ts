import { PseudonymizedVariantTwinConfig, Transformation } from 'api-gen/api';
import { getMatchingRulesQuery } from 'query/protectionRules/queries';
import { getVariantTwinByIdQuery } from 'query/variantTwins/queries';
import { LoaderFunctionArgs } from 'react-router';
import { getApi, getQueryClient } from 'router/utils';

export async function loadConfigureFieldData({ params }: LoaderFunctionArgs) {
  const api = getApi();
  const queryClient = getQueryClient();

  const { jobId, transformationId } = params;
  if (!jobId) {
    throw new Error('invalid route');
  }

  // First, load the VT
  const vtQuery = getVariantTwinByIdQuery(jobId, api);

  const vt = await queryClient.fetchQuery(vtQuery);
  if (vt.data.config.type !== 'PSEUDONYMIZED') {
    throw new Error('wrong job type');
  }
  const config = vt.data.config as PseudonymizedVariantTwinConfig;

  const transform = config.transformations.find(
    (t) => t.transformationId === transformationId
  ) as Transformation;
  if (!transform) {
    throw new Error('invalid field');
  }

  const query = getMatchingRulesQuery(
    api,
    jobId,
    transform.inputField.name,
    transform.inputField.source
  );

  const rules = await queryClient.fetchQuery(query);

  return { rules: rules.data, transformation: transform, variantTwin: vt.data };
}

export type loadConfigureFieldDataReturnType = Awaited<ReturnType<typeof loadConfigureFieldData>>;
