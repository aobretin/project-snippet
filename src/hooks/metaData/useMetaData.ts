import { useCallback } from 'react';
import { useGetMetaData } from 'query/metadata/queries';
import {
  useAddMetaData,
  useAddMultipleMetaData,
  useDeleteMetaData,
  useReplaceMetaData,
} from 'query/metadata/mutations';
import {
  IdRequest,
  MetaData,
  MetaDataAddMultipleResponse,
  MetaDataCategory,
  MetaDataReplaceRequest,
  MetaDataAddMultipleRequest,
  SuccessResponse,
} from 'api-gen/api';
import { groupMetaData } from 'lib/metaData';
import { MutateOptions } from '@tanstack/react-query';
import { SelectOption } from 'components/Select/Select';
import { Messages } from 'lib/createMessages';
import { IntlShape } from 'react-intl';

interface UseMetaData {
  handleAddMetaData: (
    metaDataValue: string,
    category: MetaDataCategory,
    callback?: MutateOptions<MetaData, unknown, MetaData, unknown> | undefined
  ) => void;
  handleReplaceMetaData: (
    id: string,
    metaDataValue: string,
    category: MetaDataCategory,
    callback?: MutateOptions<MetaData, unknown, MetaDataReplaceRequest, unknown> | undefined
  ) => void;
  handleDeleteMetaData: (
    id: string,
    callback?: MutateOptions<SuccessResponse, unknown, IdRequest, unknown> | undefined
  ) => void;
  handleAddMultipleMetaData: (
    metaDataCollection: MetaData[],
    callback?:
      | MutateOptions<MetaDataAddMultipleResponse, unknown, MetaDataAddMultipleRequest, unknown>
      | undefined
  ) => void;
  getMetaDataByCategory: (category: MetaDataCategory) => MetaData[];
  createMetaDataLabels: (
    messages: Messages,
    intl: IntlShape,
    enableSdsOnly: boolean
  ) => SelectOption[];
  metaData: MetaData[];
  isLoading: boolean;
}

enum metaDataCategoriesS3 {
  TAG = 'tag',
  FIELD_TYPE = 'fieldType',
  DATA_CONTROLLER = 'dataController',
  DATA_SOURCE_IDENTIFIER = 'dataSourceIdentifier',
}

export const useMetaData = (): UseMetaData => {
  const { data: result } = useGetMetaData({});

  const metaData = result?.data.content ?? [];

  const { mutate: addMetaData, isPending: isAddingMetaData } = useAddMetaData();
  const { mutate: addMultipleMetaData, isPending: isAddingMultipleMetaData } =
    useAddMultipleMetaData();
  const { mutate: deleteMetaData, isPending: isDeletingMetaData } = useDeleteMetaData();
  const { mutate: replaceMetaData, isPending: isReplacingMetaData } = useReplaceMetaData();

  const groupedMetaData = groupMetaData(metaData);

  const handleAddMetaData = useCallback(
    (
      metaDataValue: string,
      category: MetaDataCategory,
      callback?: MutateOptions<MetaData, unknown, MetaData, unknown> | undefined
    ) => {
      addMetaData({ category, value: metaDataValue }, callback);
    },
    [addMetaData]
  );

  const handleAddMultipleMetaData = useCallback(
    (
      metaDataCollection: MetaData[],
      callback?:
        | MutateOptions<MetaDataAddMultipleResponse, unknown, MetaDataAddMultipleRequest, unknown>
        | undefined
    ) => {
      addMultipleMetaData({ metaDataCollection }, callback);
    },
    [addMultipleMetaData]
  );

  const handleDeleteMetaData = useCallback(
    (
      id: string,
      callback?: MutateOptions<SuccessResponse, unknown, IdRequest, unknown> | undefined
    ) => {
      deleteMetaData({ id }, callback);
    },
    [deleteMetaData]
  );

  const handleReplaceMetaData = useCallback(
    (
      id: string,
      metaDataValue: string,
      category: MetaDataCategory,
      callback?: MutateOptions<MetaData, unknown, MetaDataReplaceRequest, unknown> | undefined
    ) => {
      replaceMetaData({ id, metaData: { value: metaDataValue, category } }, callback);
    },
    [replaceMetaData]
  );

  const getMetaDataByCategory = useCallback(
    (category: MetaDataCategory) => {
      return groupedMetaData[category] || [];
    },
    [groupedMetaData]
  );

  const createMetaDataLabels = (
    messages: Messages,
    intl: IntlShape,
    enableSdsOnly: boolean
  ): SelectOption[] => {
    const metaCategories = enableSdsOnly ? metaDataCategoriesS3 : MetaDataCategory;

    return Object.values(metaCategories).map((category) => ({
      value: category,
      label: intl.formatMessage(messages[category]),
    }));
  };

  const isLoading =
    isAddingMetaData || isDeletingMetaData || isReplacingMetaData || isAddingMultipleMetaData;

  return {
    handleAddMetaData,
    getMetaDataByCategory,
    handleReplaceMetaData,
    handleDeleteMetaData,
    createMetaDataLabels,
    handleAddMultipleMetaData,
    metaData,
    isLoading,
  };
};
