import { useState } from 'react';
import { useRouteLoaderData } from 'react-router';
import { FormattedMessage, useIntl } from 'react-intl';
import { UseFormReturn, useForm } from 'react-hook-form';
import { SimulateMetaData } from 'api-gen/api';
import clsx from 'clsx';

import { TableWithForm } from '../Database';
import { messages } from './messages';
import { messages as parentMessages } from '../messages';

import Button from 'components/Button/Button';
import FormWrapper from 'components/form/FormWrapper';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import PageCard from 'components/layout/PageCard';
import SearchElement from 'components/SearchElement/SearchElement';
import { ROOT_LOADER } from 'router/ids';
import { RootDataLoaderReturnValue } from 'router/loaders/root';

import { BetaVariate } from './BetaVariate';
import { CreditCardNumber } from './CreditCardNumber';
import { DateActionConfig } from './Date';
import { DateBetween } from './DateBetween';
import { DateOfBirth } from './DateOfBirth';
import { ExpoVariate } from './ExpoVariate';
import { Gaussian } from './Gaussian';
import { RandomInt } from './RandomInt';
import { SequentialIdentifier } from './SequentialIdentifier';
import { Text } from './Text';
import { Uniform } from './Uniform';

interface SdkActionsConfigProps {
  form: UseFormReturn<TableWithForm>;
  currentTableIndex: number;
  columnIndex: number;
  onSelectColumnConfig: (columnIndex: number | null) => void;
}

const simulateActionsWithConfig = {
  CreditCardNumber,
  Date: DateActionConfig,
  DateBetween,
  DateOfBirth,
  Gaussian,
  RandomInt,
  Uniform,
  BetaVariate,
  ExpoVariate,
  SequentialIdentifier,
  Text,
};

export default function SdkActionsConfig({
  form,
  currentTableIndex,
  columnIndex,
  onSelectColumnConfig,
}: SdkActionsConfigProps) {
  const { sdkActions } = useRouteLoaderData(ROOT_LOADER) as RootDataLoaderReturnValue;
  const sdkActionsConfig = sdkActions.data.metadata;

  const intl = useIntl();
  const currentTable = form.watch(`tablesWithFields.${currentTableIndex}`);
  const columnToConfig = currentTable.columns[columnIndex];
  const simulateAction = sdkActionsConfig.find((o) => o.type === columnToConfig?.type);

  const currentConfig: SimulateMetaData | null = simulateAction
    ? {
        schemaType: simulateAction.schemaType,
        type: columnToConfig.type,
        config: columnToConfig.config
          ? Object.entries(simulateAction.config ?? {}).reduce(
              (prevConfig, [configKeyName, configProps]) => {
                return {
                  ...prevConfig,
                  [configKeyName]: {
                    ...configProps,
                    defaultValue: columnToConfig.config?.[configKeyName],
                  },
                };
              },
              {}
            )
          : undefined,
      }
    : null;

  const { name: columnName } = columnToConfig;
  const [selectedSdkAction, setSelectedSdkAction] = useState<SimulateMetaData | null>(
    currentConfig
  );

  const [filteredSdkActions, setFilteredSdkActions] =
    useState<SimulateMetaData[]>(sdkActionsConfig);
  const configForm = useForm<{ config: { [key: string]: string | number | Date } }>({
    mode: 'all',
    shouldUnregister: true,
  });

  const { formState } = configForm;
  const { isValid } = formState;

  const handleCancel = () => {
    onSelectColumnConfig(null);
  };

  const handleSelectSdkActionForConfig = (sdkAction: SimulateMetaData) => {
    setSelectedSdkAction(sdkAction);
  };

  const handleSelectSdkAction = () => {
    if (!selectedSdkAction) return;

    form.setValue(
      `tablesWithFields.${currentTableIndex}.columns.${columnIndex}.type`,
      selectedSdkAction.type
    );

    form.setValue(
      `tablesWithFields.${currentTableIndex}.columns.${columnIndex}.config`,
      configForm.watch().config
    );

    handleCancel();
  };

  const handleFilterSdkActions = (e) => {
    const filterValue = e.target.value;
    const filteredActions = sdkActionsConfig.filter((action) =>
      action.type.toLowerCase().includes(filterValue.toLowerCase())
    );

    setFilteredSdkActions(filteredActions);
  };

  const SimulateAction = selectedSdkAction?.type
    ? simulateActionsWithConfig[selectedSdkAction.type]
    : null;

  return (
    <PageCard className="p-0 pt-4">
      <CardHeader
        title={
          <span className="text-[20px] font-medium text-black">
            <FormattedMessage {...messages.title} />
          </span>
        }
        description={intl.formatMessage(messages.description, {
          tableName: currentTable.name,
          columnName,
        })}
      >
        <Button variant="outlined" onClick={handleCancel}>
          <FormattedMessage {...messages.cancel} />
        </Button>
        <Button onClick={handleSelectSdkAction} disabled={!selectedSdkAction || !isValid}>
          <FormattedMessage {...messages.select} />
        </Button>
      </CardHeader>
      <div className="flex h-full">
        <div className="flex flex-col flex-1 pr-3 h-full border-r border-primary-gray-100">
          <div className="mb-8 bg-white sticky top-8 w-[224px]">
            <SearchElement name={'filter-actions'} onChange={handleFilterSdkActions} />
          </div>
          <div className="flex flex-wrap">
            {filteredSdkActions.map((sdkAction) => {
              return (
                <div
                  className={clsx('flex flex-col flex-[33%] mb-6 p-2 text-main text-black', {
                    ['bg-primary-blue-30']: sdkAction.type === selectedSdkAction?.type,
                  })}
                  key={sdkAction.type}
                >
                  <span
                    onClick={() => handleSelectSdkActionForConfig(sdkAction)}
                    className="font-medium cursor-pointer hover:underline"
                  >
                    {parentMessages[sdkAction.type]
                      ? intl.formatMessage(parentMessages[sdkAction.type])
                      : sdkAction.type}
                  </span>
                  <span className="text-[14px]">
                    {messages[sdkAction.type] && <FormattedMessage {...messages[sdkAction.type]} />}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="w-[250px] pl-3 h-full relative">
          <div className="sticky top-2">
            <span className="block font-medium text-primary-gray-900 mb-6">
              <FormattedMessage {...messages.parametersTitle} />
            </span>
            {SimulateAction ? (
              <FormWrapper form={configForm}>
                <SimulateAction
                  actionConfig={selectedSdkAction?.config}
                  form={form}
                  configForm={configForm}
                />
              </FormWrapper>
            ) : (
              <span>
                <FormattedMessage {...messages.noConfigRequiredText} />
              </span>
            )}
          </div>
        </div>
      </div>
    </PageCard>
  );
}
