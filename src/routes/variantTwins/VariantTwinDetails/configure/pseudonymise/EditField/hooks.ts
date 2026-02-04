import { useNavigate, useParams } from 'react-router';
import { EditFieldFormValues, getCurrentConfig, mergeTransformation } from './helpers';
import { Api, useApi } from 'query/api';
import {
  InputSourceType,
  PseudonymizeActionConfig,
  Transformation,
  LinkedTransformation,
  ApiErrorCode,
} from 'api-gen/api';
import { QueryClient, useQueryClient } from '@tanstack/react-query';
import { getMatchingRulesQuery } from 'query/protectionRules/queries';
import { getVariantTwinByIdQuery } from 'query/variantTwins/queries';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';
import { useIntl } from 'react-intl';
import { messages } from './messages';
import { PSEUDONYMIZE } from 'lib/types';
import {
  PseudonymizedTransformation,
  PseudonymizedVariantTwinWithCorrectTranformations,
} from 'models/variantTwins';
import { isAxiosError } from 'axios';

type ValidationErrors = Array<Record<string, string>>;

export function useSaveField(onError: (errors: ValidationErrors) => void) {
  const { projectId, jobId, jobType, transformationId } = useParams();
  const navigate = useNavigate();
  const client = useQueryClient();
  const api = useApi();
  const intl = useIntl();
  const { addNotification } = useNotifications();
  return async function saveField(
    values: EditFieldFormValues,
    currentConfig: PseudonymizedVariantTwinWithCorrectTranformations
  ) {
    if (!jobId || !transformationId) {
      throw new Error('invalid id');
    }

    const currentTransformation = getCurrentConfig(currentConfig, transformationId);
    const newTransformation = mergeTransformation(values, currentTransformation);

    const actionConfig: PseudonymizeActionConfig = {
      type: PSEUDONYMIZE,
      transformations: updateTransformations(currentConfig.transformations, newTransformation),
      kAnonymityThreshold: currentConfig.kAnonymityThreshold,
    };
    try {
      api.variantTwins.updateConfig({ id: jobId, actionConfig });
    } catch (e) {
      if (
        !isAxiosError(e) ||
        e.response?.data.errorCode !== ApiErrorCode.InvalidTransformationConfiguration
      ) {
        throw e;
      }
      const errors: ValidationErrors = e.response.data.errorDetails?.validationErrors || [];
      onError(errors);
      return;
    }

    invalidateQueries(
      client,
      api,
      jobId,
      newTransformation.inputField.name,
      newTransformation.inputField.source
    );
    navigate(`/projects/${projectId}/job/${jobId}/${jobType}/configure/`);
    addNotification({
      type: NotificationTypes.SUCCESS,
      message: intl.formatMessage(messages.updateFieldSuccess),
    });
  };
}

function updateTransformations(
  current: PseudonymizedTransformation[],
  updated: Transformation | LinkedTransformation
): Array<Transformation | LinkedTransformation> {
  const transformationsClones: Array<Transformation | LinkedTransformation> = JSON.parse(
    JSON.stringify(current)
  );
  const transformationIndex = transformationsClones.findIndex(
    (t) => t.transformationId === updated.transformationId
  );
  if (transformationIndex === -1) {
    return transformationsClones;
  }

  transformationsClones[transformationIndex] = updated;
  return transformationsClones;
}

function invalidateQueries(
  client: QueryClient,
  api: Api,
  variantTwinId: string,
  inputName: string,
  inputFieldSourceType: InputSourceType
) {
  const vtQuery = getVariantTwinByIdQuery(variantTwinId, api);
  const rulesQuery = getMatchingRulesQuery(api, variantTwinId, inputName, inputFieldSourceType);
  client.invalidateQueries({ queryKey: vtQuery.queryKey });
  client.invalidateQueries({ queryKey: rulesQuery.queryKey });
}
