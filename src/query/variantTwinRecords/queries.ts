import { VariantTwinRecordsApi } from 'api-gen/api';
import { ExtractedFirstArgument } from 'query';
import { useApi } from 'query/api';

export const useFindOriginalVariantTwin = (): {
  fetch: (
    params: ExtractedFirstArgument<VariantTwinRecordsApi['findOriginalVariantTwin']>
  ) => ReturnType<VariantTwinRecordsApi['findOriginalVariantTwin']>;
} => {
  const api = useApi();
  return {
    fetch: (params) => {
      return api.variantTwinRecords.findOriginalVariantTwin(params);
    },
  };
};
