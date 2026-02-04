import { useState } from 'react';
import Columns from './Columns';
import Tables from './Tables';
import { VARIANT_TWIN_DETAILS } from 'router/ids';
import { usePolledVariantTwinDetails } from 'router/loaders/variantTwins';
import {
  SimulateActionConfig,
  SimulateVariantTwinActionConfig,
  SimulateVariantTwinConfig,
  TypeConfig,
} from 'api-gen/api';
import { UseFormReturn, useForm } from 'react-hook-form';
import SdkActionsConfig from './SdkActionsConfig/SdkActionsConfig';
import FormWrapper from 'components/form/FormWrapper';
import { useNotifications } from 'lib/contexts/notifications';
import { isDouble, isInt } from 'lib/utils';
import { NotificationTypes } from 'models/notifications';
import { VariantTwinWithGenericConfig } from 'models/variantTwins';
import { useUpdateConfigVariantTwin } from 'query/variantTwins/mutations';
import { messages } from './messages';
import { useIntl } from 'react-intl';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { SIMULATE, VARIANT_TWIN_SIMULATE } from 'lib/types';

export interface SimulateActionProps {
  actionConfig: { [key: string]: TypeConfig };
  form: UseFormReturn<TableWithForm>;
  configForm: UseFormReturn<{ [key: string]: string | number | Date }>;
}

export interface TablesWithColumns extends Omit<SimulateActionConfig, 'columnConfigs'> {
  name: string;
  columns: Array<{
    name: string;
    type: string;
    config?: { [key: string]: string | number | Date };
  }>;
}

export interface TableWithForm {
  tablesWithFields: TablesWithColumns[];
}

export const DEFAULT_TABLE: TablesWithColumns = {
  name: 'Table 1',
  size: 1000,
  type: SIMULATE,
  columns: [],
};

const mapConfigToTablesWithColumns = (tableConfigs: {
  [key: string]: SimulateActionConfig;
}): TablesWithColumns[] => {
  return Object.entries(tableConfigs).map(([tableName, tableConfig]) => ({
    name: tableName,
    size: tableConfig.size,
    type: SIMULATE,
    columns: Object.entries(tableConfig.columnConfigs).map(([columnName, columnConfig]) => {
      const { type: _type, ...restOfConfig } = columnConfig;

      return {
        name: columnName,
        type: columnConfig.type,
        config: restOfConfig,
      };
    }),
  }));
};

const ensureDoubleOrIntInConfig = (config: Record<string, unknown>): Record<string, unknown> => {
  const configCopy = { ...config };

  for (const configName in configCopy) {
    if (!configCopy[configName]) continue;

    const configValue = (configCopy[configName] as number).toString();

    if (!isInt(configValue) && !isDouble(configValue)) {
      continue;
    }

    if (isDouble(configValue)) {
      configCopy[configName] = parseFloat(configValue);
    } else if (isInt(configValue)) {
      configCopy[configName] = parseInt(configValue, 10);
    }
  }

  return configCopy;
};

export default function Database() {
  const intl = useIntl();
  const { variantTwin: variantTwinWithAllConfigs, isApproved } =
    usePolledVariantTwinDetails(VARIANT_TWIN_DETAILS);
  const { addNotification } = useNotifications();

  const variantTwin =
    variantTwinWithAllConfigs as VariantTwinWithGenericConfig<SimulateVariantTwinActionConfig>;

  const { mutate: callUpdateConfigVariantTwin, isPending: isUpdating } =
    useUpdateConfigVariantTwin();

  const requestTablesWithColumns = variantTwin.config as SimulateVariantTwinConfig;
  const defaultTablesWithColumns = Object.keys(requestTablesWithColumns.tableConfigs).length
    ? mapConfigToTablesWithColumns(requestTablesWithColumns.tableConfigs)
    : [DEFAULT_TABLE];

  const [selectedTableIndex, setSelectedTableIndex] = useState<number>(0);
  const [selectedColumnConfigIndex, setSelectedColumnConfigIndex] = useState<number | null>(null);

  const form = useForm<TableWithForm>({
    mode: 'onChange',
    defaultValues: {
      tablesWithFields: defaultTablesWithColumns,
    },
    // Using this here as pleasing TS with the exact dynamic shape of the form is a bit of a pain
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    resolver: yupResolver(
      yup.object().shape({
        tablesWithFields: yup.array().of(
          yup.object().shape({
            name: yup
              .string()
              .required(intl.formatMessage(messages.nameRequired))
              .max(500, intl.formatMessage(messages.longTableNameError))
              .test({
                name: 'duplicateTableNameError',
                test(value, { createError }) {
                  const otherTableNames = form
                    .getValues()
                    .tablesWithFields.map((table) => table.name)
                    .filter((mappedTableName) => !!mappedTableName);

                  return (
                    otherTableNames.length === new Set(otherTableNames).size ||
                    createError({
                      message: intl.formatMessage(messages.duplicateTableError, {
                        tableName: value,
                      }),
                    })
                  );
                },
              }),
            size: yup
              .number()
              .required(intl.formatMessage(messages.recordsNoRequredError))
              .min(1, intl.formatMessage(messages.recordsNoPositiveError)),
            columns: yup
              .array()
              .min(1)
              .of(
                yup.object().shape({
                  config: yup.object(),
                  name: yup
                    .string()
                    .required(intl.formatMessage(messages.nameRequired))
                    .max(500, intl.formatMessage(messages.longFieldNameError))
                    .test({
                      name: 'duplicateFieldNameError',
                      test(value, { createError }) {
                        const otherFieldNames = form
                          .getValues()
                          .tablesWithFields[selectedTableIndex].columns.map((field) => field.name)
                          .filter((mappedFieldName) => !!mappedFieldName);

                        return (
                          otherFieldNames.length === new Set(otherFieldNames).size ||
                          createError({
                            message: intl.formatMessage(messages.duplicateFieldError, {
                              fieldName: value,
                            }),
                          })
                        );
                      },
                    }),

                  type: yup.string().required(),
                })
              ),
          })
        ),
      })
    ),
  });

  const { isValid } = form.formState;

  const handleSelectCurrentTable = (tableName: number) => {
    setSelectedTableIndex(tableName);
  };

  const handleSelectColumnConfig = (columnConfigIndex: number | null) => {
    setSelectedColumnConfigIndex(columnConfigIndex);
  };

  const handleSaveConfig = (formValues: { tablesWithFields: TablesWithColumns[] }) => {
    const tableConfigs = formValues.tablesWithFields;

    callUpdateConfigVariantTwin(
      {
        id: variantTwin.id,
        actionConfig: {
          tableConfigs: Object.fromEntries(
            tableConfigs.map((tableConfig) => {
              return [
                tableConfig.name,
                {
                  size: tableConfig.size,
                  type: tableConfig.type,
                  columnConfigs: Object.fromEntries(
                    tableConfig.columns.map((column) => {
                      return [
                        column.name,
                        {
                          type: column.type,
                          ...(column.config ? ensureDoubleOrIntInConfig(column.config) : {}),
                        },
                      ];
                    })
                  ),
                } as SimulateActionConfig,
              ];
            })
          ),
          type: VARIANT_TWIN_SIMULATE,
        } as SimulateVariantTwinActionConfig,
      },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.updateConfigSuccessMessage),
            type: NotificationTypes.SUCCESS,
          });
        },
        onError() {
          addNotification({
            message: intl.formatMessage(messages.updateConfigErrorMessage),
            type: NotificationTypes.ERROR,
          });
        },
      }
    );
  };

  return (
    <FormWrapper className="h-full" form={form}>
      <div className="flex h-full" key={selectedTableIndex}>
        {selectedColumnConfigIndex !== null && !isApproved ? (
          <SdkActionsConfig
            form={form}
            columnIndex={selectedColumnConfigIndex}
            currentTableIndex={selectedTableIndex}
            onSelectColumnConfig={handleSelectColumnConfig}
          />
        ) : (
          <>
            <Tables
              form={form}
              currentTableIndex={selectedTableIndex}
              onSelectCurrentTable={handleSelectCurrentTable}
            />
            <Columns
              form={form}
              currentTableIndex={selectedTableIndex}
              onSelectColumnConfig={handleSelectColumnConfig}
              onSaveConfig={handleSaveConfig}
              isUpdating={isUpdating}
              isFormInvalid={!isValid}
            />
          </>
        )}
      </div>
    </FormWrapper>
  );
}
