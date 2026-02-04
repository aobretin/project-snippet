import {
  FileOptions,
  VariantTwinsApi,
  MetaData,
  VariantTwinApproach,
  ReadableEndpoint,
} from 'api-gen/api';
import { ExtractedFirstArgument, ExtractedReturnType } from 'query';
import { useApi } from 'query/api';
import { UseMutationResult, useQueryClient, useMutation } from '@tanstack/react-query';

interface CreateVariantTwinRequest {
  name: string;
  description?: string;
  dataSetId?: string;
  input?: object;
  inputFile?: File;
  inputFileOptions?: FileOptions;
  projectId: string;
  tags?: MetaData[];
  type: VariantTwinApproach;
}

export const useCreateVariantTwin = (): UseMutationResult<
  ExtractedReturnType<VariantTwinsApi['addVariantTwin']>,
  unknown,
  CreateVariantTwinRequest,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: CreateVariantTwinRequest) => {
      const { dataSetId, input, inputFile, inputFileOptions, ...variantTwinConfig } = config;

      const { data } = await api.variantTwins.addVariantTwin(
        dataSetId ? { id: dataSetId } : undefined,
        input as ReadableEndpoint,
        inputFile,
        inputFileOptions,
        variantTwinConfig
      );
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getVariantTwins'] });
    },
  });
};

export const useUpdateVariantTwin = (): UseMutationResult<
  ExtractedReturnType<VariantTwinsApi['updateVariantTwin']>,
  unknown,
  ExtractedFirstArgument<VariantTwinsApi['updateVariantTwin']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<VariantTwinsApi['updateVariantTwin']>) => {
      const { data } = await api.variantTwins.updateVariantTwin(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getVariantTwins'] });
      queryClient.invalidateQueries({ queryKey: ['getVariantTwinById'] });
    },
  });
};

export const useDeleteVariantTwin = (): UseMutationResult<
  ExtractedReturnType<VariantTwinsApi['deleteVariantTwin']>,
  unknown,
  ExtractedFirstArgument<VariantTwinsApi['deleteVariantTwin']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<VariantTwinsApi['deleteVariantTwin']>) => {
      const { data } = await api.variantTwins.deleteVariantTwin(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getVariantTwins'] });
    },
  });
};

export const useStartVariantTwin = (): UseMutationResult<
  ExtractedReturnType<VariantTwinsApi['startVariantTwin']>,
  unknown,
  ExtractedFirstArgument<VariantTwinsApi['startVariantTwin']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<VariantTwinsApi['startVariantTwin']>) => {
      const { data } = await api.variantTwins.startVariantTwin(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getVariantTwinById'] });
    },
  });
};

export const useStopVariantTwin = (): UseMutationResult<
  ExtractedReturnType<VariantTwinsApi['stopVariantTwinBy']>,
  unknown,
  ExtractedFirstArgument<VariantTwinsApi['stopVariantTwinBy']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<VariantTwinsApi['stopVariantTwinBy']>) => {
      const { data } = await api.variantTwins.stopVariantTwinBy(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getVariantTwinById'] });
    },
  });
};

export const useUpdateConfigVariantTwin = (): UseMutationResult<
  ExtractedReturnType<VariantTwinsApi['updateConfig']>,
  unknown,
  ExtractedFirstArgument<VariantTwinsApi['updateConfig']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<VariantTwinsApi['updateConfig']>) => {
      const { data } = await api.variantTwins.updateConfig(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getVariantTwinById'] });
    },
  });
};

export const useGetVariantTwinSynthesisReport = (): UseMutationResult<
  ExtractedReturnType<VariantTwinsApi['getVariantTwinSynthesisReport']>,
  unknown,
  ExtractedFirstArgument<VariantTwinsApi['getVariantTwinSynthesisReport']>,
  unknown
> => {
  const api = useApi();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<VariantTwinsApi['getVariantTwinSynthesisReport']>
    ) => {
      const { data } = await api.variantTwins.getVariantTwinSynthesisReport(config);
      return data;
    },
  });
};

export const useDeleteVariantTwinResult = (): UseMutationResult<
  ExtractedReturnType<VariantTwinsApi['deleteResults']>,
  unknown,
  ExtractedFirstArgument<VariantTwinsApi['deleteResults']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<VariantTwinsApi['deleteResults']>) => {
      const { data } = await api.variantTwins.deleteResults(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getVariantTwinById'] });
    },
  });
};

export const useExportVariantTwinResult = (): UseMutationResult<
  ExtractedReturnType<VariantTwinsApi['startExport']>,
  unknown,
  ExtractedFirstArgument<VariantTwinsApi['startExport']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<VariantTwinsApi['startExport']>) => {
      const { data } = await api.variantTwins.startExport(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getExportTasks'] });
    },
  });
};

interface DownloadVariantTwin {
  id: string;
  filename: string;
}

export const useDownloadVariantTwinResult = (): UseMutationResult<
  ExtractedReturnType<VariantTwinsApi['getLocalFileExportStream']>,
  unknown,
  DownloadVariantTwin,
  unknown
> => {
  const api = useApi();

  return useMutation({
    mutationFn: async (config: DownloadVariantTwin) => {
      const { data } = await api.variantTwins.getLocalFileExportStream(config.id, config.filename);
      return data;
    },
  });
};

export const useDownloadVariantTwinOutputSimulate = (): UseMutationResult<
  ExtractedReturnType<VariantTwinsApi['tablesOutput']>,
  unknown,
  ExtractedFirstArgument<VariantTwinsApi['tablesOutput']>,
  unknown
> => {
  const api = useApi();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<VariantTwinsApi['tablesOutput']>) => {
      const { data } = await api.variantTwins.tablesOutput(config);
      return data;
    },
  });
};

export const useUpdateVariantTwinStatus = (): UseMutationResult<
  ExtractedReturnType<VariantTwinsApi['updateVariantTwinStatus']>,
  unknown,
  ExtractedFirstArgument<VariantTwinsApi['updateVariantTwinStatus']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<VariantTwinsApi['updateVariantTwinStatus']>
    ) => {
      const { data } = await api.variantTwins.updateVariantTwinStatus(config);
      return data;
    },

    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getVariantTwinById'] });
      queryClient.invalidateQueries({ queryKey: ['getLicenseLimits'] });
    },
  });
};

export const useReverseVariantTwinPseudonyms = (): UseMutationResult<
  ExtractedReturnType<VariantTwinsApi['reverseVariantTwinPseudonyms']>,
  unknown,
  ExtractedFirstArgument<VariantTwinsApi['reverseVariantTwinPseudonyms']>,
  unknown
> => {
  const api = useApi();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<VariantTwinsApi['reverseVariantTwinPseudonyms']>
    ) => {
      const { data } = await api.variantTwins.reverseVariantTwinPseudonyms(config);
      return data;
    },
  });
};

export const useReverseVariantTwinFieldNames = (): UseMutationResult<
  ExtractedReturnType<VariantTwinsApi['getVariantTwin']>,
  unknown,
  ExtractedFirstArgument<VariantTwinsApi['getVariantTwin']>,
  unknown
> => {
  const api = useApi();

  return useMutation({
    mutationFn: async (config: ExtractedFirstArgument<VariantTwinsApi['getVariantTwin']>) => {
      const { data } = await api.variantTwins.getVariantTwin(config);
      return data;
    },
  });
};

export const usePreviewTransformationOutput = (): UseMutationResult<
  ExtractedReturnType<VariantTwinsApi['previewTransformation']>,
  unknown,
  ExtractedFirstArgument<VariantTwinsApi['previewTransformation']>,
  unknown
> => {
  const api = useApi();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<VariantTwinsApi['previewTransformation']>
    ) => {
      const { data } = await api.variantTwins.previewTransformation(config);
      return data;
    },
  });
};

export const useAutoConfigureVariantTwin = (): UseMutationResult<
  ExtractedReturnType<VariantTwinsApi['autoConfigureVariantTwin']>,
  unknown,
  ExtractedFirstArgument<VariantTwinsApi['autoConfigureVariantTwin']>,
  unknown
> => {
  const api = useApi();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      config: ExtractedFirstArgument<VariantTwinsApi['autoConfigureVariantTwin']>
    ) => {
      const { data } = await api.variantTwins.autoConfigureVariantTwin(config);
      return data;
    },
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ['getVariantTwinById'] });
    },
  });
};
