import { FormattedMessage, useIntl } from 'react-intl';
import { UseFormReturn } from 'react-hook-form';
import { useRouteLoaderData } from 'react-router';
import { InformationCircleIcon } from '@heroicons/react/24/outline';
import { Popover, PopoverContent, PopoverHandler } from '@material-tailwind/react';

import FormInput from 'components/form/FormInput';
import FormRadio from 'components/form/FormRadio';
import FormSwitch from 'components/form/FormSwitch';
import Select from 'components/Select/Select';
import PopoverIcon from 'components/PopoverIcon';
import { ROOT_LOADER } from 'router/ids';
import { RootDataLoaderReturnValue } from 'router/loaders/root';

import ConfigForm from './ConfigForm';
import {
  ASSOCIATIVE,
  KEYBASED,
  PROTECTION,
  RANDOM,
  RELINKABLE,
  REVERSIBLE,
  STORAGE,
} from './constants';
import { StepTwoValues } from './form';
import { getDefaultConfig, isValidFormat } from './utils';
import { messages } from './messages';
import { useEffect, useState } from 'react';

type ConfigurationProps = {
  form: UseFormReturn<StepTwoValues>;
};
export default function Configuration({ form }: Required<ConfigurationProps>) {
  const intl = useIntl();
  const { register, resetField, setValue, watch } = form;

  const { actions: actionsResponse } = useRouteLoaderData(ROOT_LOADER) as RootDataLoaderReturnValue;
  const { data: actionsArray } = actionsResponse;

  const actions = actionsArray || [];
  const actionOptions = actions.map((a) => ({ label: a.name, value: a.id }));

  const { onChange: _onChange, ref: _ref, ...selectProps } = register('action', { required: true });

  const selectedAction = watch('action') || actions[0];

  const [defaultAction] = useState(selectedAction);

  const [pseudonymType, reversibility, optimizeFor, pseudonymize] = watch([
    'pseudonymType',
    'reversibility',
    'optimizeFor',
    'pseudonymize',
  ]);

  const isFormatVisible = reversibility === 'relinkable';
  const isOptimizeForVisible = reversibility === 'reversible' && pseudonymType === 'associative';
  const isGenerationMethodVisible = isOptimizeForVisible && optimizeFor === 'protection';
  const isBlockSizeVisible = isOptimizeForVisible && optimizeFor === 'storage';

  useEffect(() => {
    setValue('action', defaultAction);
  }, [defaultAction, setValue]);

  useEffect(() => {
    if (!isBlockSizeVisible) {
      setValue('blockSize', 16);
    }
  }, [pseudonymize, isBlockSizeVisible, setValue]);

  useEffect(() => {
    if (!isFormatVisible) {
      setValue('format', '');
    }
  }, [pseudonymize, isFormatVisible, setValue]);

  function updateAction(id: string | undefined) {
    if (typeof id === 'undefined') {
      setValue('action', null);
      resetField('configuration', { defaultValue: {} });
      return;
    }

    const newAction = actions.find((a) => a.id === id);
    if (!newAction) {
      setValue('action', null);
      resetField('configuration', { defaultValue: {} });
      return;
    }

    setValue('action', {
      id: newAction.id,
      name: newAction.name,
      description: newAction.description,
    });
    resetField('configuration', { defaultValue: getDefaultConfig(newAction) });
  }

  return (
    <>
      <div className="w-1/2">
        <Select
          {...selectProps}
          value={selectedAction?.id || ''}
          options={actionOptions}
          onChange={updateAction}
          hint={selectedAction?.description || ''}
        />
        <ConfigForm action={actions.find((a) => a.id === selectedAction?.id)} />
      </div>
      <div className="py-2">
        <FormSwitch name="pseudonymize" label={intl.formatMessage(messages.pseudonymize)} />
      </div>

      {pseudonymize && (
        <div className="flex flex-row gap-5">
          <div className="flex flex-col">
            <div className="flex flex-row items-center">
              <h3>
                <FormattedMessage {...messages.pseudonymType} />
              </h3>
              <PopoverIcon>
                <p>
                  <FormattedMessage {...messages.pseudonymTypeInfo} values={{ br: <br /> }} />
                </p>
              </PopoverIcon>
            </div>
            <FormRadio
              id="pseudonymType"
              name="pseudonymType"
              label={intl.formatMessage(messages.associative)}
              value={ASSOCIATIVE}
              onChange={() => {
                setValue('prefix', 'AD-');
              }}
            />
            <FormRadio
              id="pseudonymType"
              name="pseudonymType"
              label={intl.formatMessage(messages.random)}
              value={RANDOM}
              onChange={() => {
                setValue('prefix', 'RD-');
              }}
            />
          </div>
          <div className="flex flex-col">
            <div className="flex flex-row items-center">
              <h3>
                <FormattedMessage {...messages.reversibility} />
              </h3>
              <PopoverIcon>
                <p>
                  <FormattedMessage {...messages.reversibilityInfo} values={{ br: <br /> }} />
                </p>
              </PopoverIcon>
            </div>
            <FormRadio
              id="reversibility"
              name="reversibility"
              label={intl.formatMessage(messages.relinkable)}
              value={RELINKABLE}
            />
            <FormRadio
              id="reversibility"
              name="reversibility"
              label={intl.formatMessage(messages.reversible)}
              value={REVERSIBLE}
            />
          </div>
          {isOptimizeForVisible && (
            <div className="flex flex-col">
              <div className="flex flex-row items-center">
                <h3>
                  <FormattedMessage {...messages.optimizeFor} />
                </h3>
                <PopoverIcon>
                  <p>
                    <FormattedMessage {...messages.optimizeForLine} values={{ br: <br /> }} />
                  </p>
                </PopoverIcon>
              </div>
              <FormRadio
                id="optimizeFor"
                name="optimizeFor"
                label={intl.formatMessage(messages.protection)}
                value={PROTECTION}
              />
              <FormRadio
                id="optimizeFor"
                name="optimizeFor"
                label={intl.formatMessage(messages.storage)}
                value={STORAGE}
              />
            </div>
          )}
          {isGenerationMethodVisible && (
            <div className="flex flex-col">
              <div className="flex flex-row items-center">
                <h3>
                  <FormattedMessage {...messages.generationMethod} />
                </h3>
                <PopoverIcon>
                  <p>
                    <FormattedMessage {...messages.generationMethodInfo} values={{ br: <br /> }} />
                  </p>
                </PopoverIcon>
              </div>
              <FormRadio
                id="generationMethod"
                name="generationMethod"
                label={intl.formatMessage(messages.random)}
                value={RANDOM}
              />
              <FormRadio
                id="generationMethod"
                name="generationMethod"
                label={intl.formatMessage(messages.keyBased)}
                value={KEYBASED}
              />
            </div>
          )}
        </div>
      )}
      {pseudonymize && (
        <div className="flex flex-row w-1/2 gap-2 pt-3">
          <FormInput
            name="prefix"
            label={intl.formatMessage(messages.prefix)}
            rules={{
              maxLength: {
                value: 255,
                message: intl.formatMessage(messages.fieldLengthError, { field: 'Prefix', v: 255 }),
              },
            }}
          />
          {isBlockSizeVisible && (
            <FormInput
              name="blockSize"
              label={intl.formatMessage(messages.blockSize)}
              rules={{
                min: {
                  value: 0,
                  message: intl.formatMessage(messages.positiveNumberError),
                },
                max: {
                  value: 1_000_000,
                  message: intl.formatMessage(messages.maxNumberError, { v: 1_000_000 }),
                },
                validate: {
                  isNumber: (val) =>
                    Number.isInteger(Number(val)) ||
                    intl.formatMessage(messages.integerNumberError),
                },
              }}
            />
          )}
          {isFormatVisible && (
            <FormInput
              name="format"
              label={intl.formatMessage(messages.format)}
              rules={{
                validate: {
                  isValid: (format) =>
                    isValidFormat(format) || intl.formatMessage(messages.pseudonymFormatError),
                },
              }}
              iconRight={
                <Popover>
                  <PopoverHandler>
                    <InformationCircleIcon className="h-5 w-5 hover:cursor-pointer" />
                  </PopoverHandler>
                  <PopoverContent className="bg-primary-blue-700 text-white max-w-xl">
                    <div className="flex flex-col gap-3">
                      <p>
                        <FormattedMessage {...messages.formatInfo1} values={{ br: <br /> }} />
                      </p>
                    </div>
                  </PopoverContent>
                </Popover>
              }
            />
          )}
        </div>
      )}
    </>
  );
}
