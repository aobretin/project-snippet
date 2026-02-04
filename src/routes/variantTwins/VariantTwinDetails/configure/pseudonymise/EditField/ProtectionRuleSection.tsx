import { Popover, PopoverContent, PopoverHandler, Typography } from '@material-tailwind/react';
import Button from 'components/Button/Button';
import CollapseCard from 'components/CollapseCard';
import PopoverIcon from 'components/PopoverIcon';
import H2 from 'components/Text/H2';
import H3 from 'components/Text/H3';
import FormInput from 'components/form/FormInput';
import FormRadio from 'components/form/FormRadio';
import FormSelect from 'components/form/FormSelect';
import FormSwitch from 'components/form/FormSwitch';
import { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { FormattedMessage, useIntl } from 'react-intl';
import {
  ASSOCIATIVE,
  KEYBASED,
  PROTECTION,
  RANDOM,
  RELINKABLE,
  REVERSIBLE,
  STORAGE,
} from 'routes/governance/ProtectionRulesTab/ProtectionRules/CreateProtectionRule/constants';
import { isValidFormat } from 'routes/governance/ProtectionRulesTab/ProtectionRules/CreateProtectionRule/utils';
import { messages } from './messages';
import { ActionMeta, Field, InputSourceType, ProtectionRule, VariantTwin } from 'api-gen/api';
import { InformationCircleIcon } from '@heroicons/react/24/outline';
import { ArrowPathIcon } from '@heroicons/react/20/solid';
import {
  EditFieldFormValues,
  collapseRuleConfig,
  generateKey,
  getDefaultPseudonymizationValuesForRule,
  isResetable,
} from './helpers';
import VariantTwinConfigField from './VariantTwinConfigField';

function getOptionsForRules(rules: ProtectionRule[]) {
  return rules.map((r) => ({ label: r.displayName, value: r.id || r.displayName }));
}

function toFieldOption(
  source: InputSourceType
): (field: Field) => { name: string; source: InputSourceType } {
  return (field) => ({ name: field['name'], source });
}

type ProtectionRuleSectionProps = {
  actions: ActionMeta[];
  rules: ProtectionRule[];
  variantTwin: VariantTwin;
};

export default function ProtectionRuleSection({
  actions,
  rules,
  variantTwin,
}: ProtectionRuleSectionProps) {
  const intl = useIntl();
  const [isLocked, setIsLocked] = useState(true);
  const [previousValues, setPreviousValues] = useState<Partial<EditFieldFormValues> | null>(null);
  const form = useFormContext();
  const { watch, setValue, getValues, trigger } = form;
  const [
    selectedActionId,
    selectedActionDescription,
    pseudonymize,
    reversibility,
    pseudonymType,
    optimizeFor,
    generationMethod,
    linkField,
  ] = watch([
    'actionId',
    'actionDescription',
    'pseudonymize',
    'reversibility',
    'pseudonymType',
    'optimizeFor',
    'generationMethod',
    'linkField',
  ]);
  const selectedAction = actions.find((a) => a.id === selectedActionId);
  const config = selectedAction?.configuration || {};

  // Build the list of fields for the concatenate action
  const relinkFields =
    variantTwin.dataSet?.variantTwinRelinkSource?.variantTwin.dataSet?.schema?.fields || [];
  const inputFields = variantTwin.dataSet?.schema?.fields || [];
  const fields = [
    ...relinkFields.map(toFieldOption(InputSourceType.OriginalRecord)),
    ...inputFields.map(toFieldOption(InputSourceType.InputData)),
  ];

  const isPrefixVisible = pseudonymize;
  const isFormatVisible = pseudonymize && reversibility === 'relinkable';
  const isOptimizeForVisible =
    pseudonymize && reversibility === 'reversible' && pseudonymType === 'associative';
  const isGenerationMethodVisible =
    pseudonymize && isOptimizeForVisible && optimizeFor === 'protection';
  const isBlockSizeVisible = isOptimizeForVisible && optimizeFor === 'storage';
  const isKeyVisible = pseudonymize && generationMethod !== RANDOM;

  const onToggleChangeRequest = () => {
    if (isLocked) {
      const currentValues = JSON.parse(JSON.stringify(getValues()));
      setPreviousValues(currentValues);
      setIsLocked(false);
      return;
    }

    if (previousValues === null) {
      setIsLocked(true);
      return;
    }

    for (const [k, v] of Object.entries(previousValues).filter(isResetable)) {
      setValue(k, v);
    }
    setIsLocked(true);
    setPreviousValues(null);
  };

  return (
    <>
      <H2>
        <FormattedMessage {...messages.protectionRule} />
      </H2>
      <section className="flex flex-row gap-6">
        <FormSelect
          name="protectionRuleId"
          label={intl.formatMessage(messages.protectionRule)}
          options={getOptionsForRules(rules)}
          disabled={linkField}
          onChange={(ruleId) => {
            if (!ruleId) return;
            const rule = rules.find((r) => r.id === ruleId);
            if (!rule) return;

            const newValues: Partial<EditFieldFormValues> = {
              protectionRuleId: rule.id,
              actionId: rule.action.id,
              actionName: rule.action.name,
              actionDescription: rule.action.description,
              config: collapseRuleConfig(rule),
              ...getDefaultPseudonymizationValuesForRule(rule.pseudonymizeConfig),
            };
            for (const [k, v] of Object.entries(newValues)) {
              setValue(k, v, { shouldDirty: true });
            }
            trigger();
          }}
          rules={{
            required: true,
          }}
        />
        <div className="w-1/3">
          <FormInput
            name="actionName"
            label={intl.formatMessage(messages.transformation)}
            disabled
            iconRight={
              <Popover>
                <PopoverHandler>
                  <InformationCircleIcon className="h-5 w-5 hover:cursor-pointer" />
                </PopoverHandler>
                <PopoverContent
                  className="bg-primary-blue-700 text-white max-w-xl"
                  placeholder={undefined}
                  onPointerEnterCapture={undefined}
                  onPointerLeaveCapture={undefined}
                >
                  <div className="flex flex-col gap-3">
                    <Typography
                      placeholder={undefined}
                      onPointerEnterCapture={undefined}
                      onPointerLeaveCapture={undefined}
                    >
                      {selectedActionDescription}
                    </Typography>
                  </div>
                </PopoverContent>
              </Popover>
            }
          />
        </div>
      </section>
      <section className="flex flex-row items-center justify-between">
        <H2>
          <FormattedMessage {...messages.configuration} />
        </H2>
        <Button disabled={linkField} variant="ghost" size="S" onMouseDown={onToggleChangeRequest}>
          {isLocked
            ? intl.formatMessage(messages.changeSettings)
            : intl.formatMessage(messages.cancelChanges)}
        </Button>
      </section>
      <section>
        <H3>
          <FormattedMessage {...messages.transformationSettings} />
        </H3>
        <div className="flex flex-row flex-wrap gap-6">
          {Object.keys(config).map((name) => (
            <VariantTwinConfigField
              formFieldName="config"
              key={name}
              name={name}
              config={config[name]}
              className="flex-grow flex-shrink-0"
              disabled={linkField || isLocked}
              inputFields={fields}
            />
          ))}
        </div>
      </section>
      <section>
        <CollapseCard title={intl.formatMessage(messages.advancedSettings)} isInitialOpened>
          <div className="flex flex-col gap-5">
            <div className="flex flex-row gap-5">
              <FormSwitch
                name="includeInKScore"
                label={intl.formatMessage(messages.includeInKScore)}
                disabled={isLocked}
              />
              <FormSwitch
                name="pseudonymize"
                id="pseudonymize"
                label={intl.formatMessage(messages.pseudonymize)}
                disabled={isLocked}
              />
            </div>
            {pseudonymize && (
              <div className="flex flex-row gap-5">
                <div className="flex flex-col">
                  <H3>
                    <FormattedMessage {...messages.pseudonymType} />
                  </H3>
                  <div className="flex flex-row gap-5">
                    <FormRadio
                      disabled={isLocked}
                      id="pseudonymType-associative"
                      name="pseudonymType"
                      value={ASSOCIATIVE}
                      label={intl.formatMessage(messages.associative)}
                      onClick={() => setValue('prefix', 'AD-')}
                    />
                    <FormRadio
                      disabled={isLocked}
                      id="pseudonymType-random"
                      name="pseudonymType"
                      value={RANDOM}
                      label={intl.formatMessage(messages.random)}
                      onClick={() => setValue('prefix', 'RD-')}
                    />
                  </div>
                </div>
                <div className="flex flex-col">
                  <H3>
                    <FormattedMessage {...messages.reversibility} />
                  </H3>
                  <div className="flex flex-row gap-5">
                    <FormRadio
                      disabled={isLocked}
                      id="reversibility-relinkable"
                      name="reversibility"
                      value={RELINKABLE}
                      label={intl.formatMessage(messages.relinkable)}
                    />
                    <FormRadio
                      disabled={isLocked}
                      id="reversibility-reversible"
                      name="reversibility"
                      value={REVERSIBLE}
                      label={intl.formatMessage(messages.reversible)}
                    />
                  </div>
                </div>
              </div>
            )}
            <div className="flex flex-row gap-5">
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
                  <div className="flex flex-row gap-5">
                    <FormRadio
                      id="optimizeFor-protection"
                      name="optimizeFor"
                      label={intl.formatMessage(messages.protection)}
                      value={PROTECTION}
                      disabled={isLocked}
                    />
                    <FormRadio
                      id="optimizeFor-storage"
                      name="optimizeFor"
                      label={intl.formatMessage(messages.storage)}
                      value={STORAGE}
                      disabled={isLocked}
                    />
                  </div>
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
                        <FormattedMessage
                          {...messages.generationMethodInfo}
                          values={{ br: <br /> }}
                        />
                      </p>
                    </PopoverIcon>
                  </div>
                  <div className="flex flex-row">
                    <FormRadio
                      id="generationMethod-random"
                      name="generationMethod"
                      label={intl.formatMessage(messages.random)}
                      value={RANDOM}
                      disabled={isLocked}
                    />
                    <FormRadio
                      id="generationMethod-keybased"
                      name="generationMethod"
                      label={intl.formatMessage(messages.keyBased)}
                      value={KEYBASED}
                      disabled={isLocked}
                    />
                  </div>
                </div>
              )}
            </div>
            <div className="flex flex-row gap-5">
              {isPrefixVisible && (
                <FormInput
                  name="prefix"
                  label={intl.formatMessage(messages.prefix)}
                  rules={{
                    maxLength: {
                      value: 255,
                      message: intl.formatMessage(messages.fieldLengthError, {
                        field: 'Prefix',
                        v: 255,
                      }),
                    },
                  }}
                />
              )}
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
                      <PopoverContent
                        className="bg-primary-blue-700 text-white max-w-xl"
                        placeholder={undefined}
                        onPointerEnterCapture={undefined}
                        onPointerLeaveCapture={undefined}
                      >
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
            {isKeyVisible && (
              <FormInput
                name="key"
                label={intl.formatMessage(messages.key)}
                hint={intl.formatMessage(messages.keyInfo)}
                required
                iconRight={
                  <ArrowPathIcon
                    className="h-5 w-5 text-primary-gray-300 hover:cursor-pointer"
                    onMouseDown={() => setValue('key', generateKey())}
                  />
                }
              />
            )}
          </div>
        </CollapseCard>
      </section>
    </>
  );
}
