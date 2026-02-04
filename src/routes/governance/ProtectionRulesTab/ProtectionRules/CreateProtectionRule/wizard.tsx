import { ReactNode, createContext, useContext, useReducer } from 'react';
import { useSubmit as useRRSubmit } from 'react-router';
import { ProtectionRule, ProtectionRulePseudonymizeConfig } from 'api-gen';

import { RANDOM, RELINKABLE, STORAGE } from './constants';
import { NewRuleValues, StepOneValues, StepTwoValues, defaultValues } from './form';
import { getPseudoConfigElements } from './utils';

type ActionType = 'next' | 'back' | 'save';
type Action = {
  type: ActionType;
  payload: Partial<NewRuleValues>;
};

export enum Steps {
  One,
  Two,
}

type WizardData = {
  step: Steps;
  data: NewRuleValues;
};

type WizardContext = WizardData & {
  dispatch: React.Dispatch<Action>;
  protectionRuleSetId: string;
  protectionRuleId: string;
};

function reducer(state: WizardData, action: Action) {
  switch (action.type) {
    case 'next':
      return { ...state, data: { ...state.data, ...action.payload }, step: Steps.Two };
    case 'back':
      return { ...state, data: { ...state.data, ...action.payload }, step: Steps.One };
    case 'save':
      return { ...state, data: { ...state.data, ...action.payload } };
  }
  return state;
}

const wizardContext = createContext<null | WizardContext>(null);

export function WizardProvider({
  children,
  protectionRuleSetId,
  protectionRuleId,
}: {
  children: ReactNode;
  protectionRuleSetId: string;
  protectionRuleId: string;
}) {
  const [state, dispatch] = useReducer(reducer, { step: Steps.One, data: defaultValues });
  return (
    <wizardContext.Provider value={{ ...state, dispatch, protectionRuleSetId, protectionRuleId }}>
      {children}
    </wizardContext.Provider>
  );
}

export function useCreateOrUpdateProtectionRuleWizard() {
  const ctx = useContext(wizardContext);
  if (ctx === null) {
    throw new Error(
      'you must only call useCreateOrUpdateProtectionRuleWizard from within a WizardProvider'
    );
  }

  return ctx;
}

export function useStep() {
  const ctx = useCreateOrUpdateProtectionRuleWizard();
  return ctx.step;
}

export function useNext() {
  const ctx = useCreateOrUpdateProtectionRuleWizard();
  return (values: StepOneValues) => {
    ctx.dispatch({ type: 'next', payload: { ...values } });
  };
}

export function usePrevious() {
  const ctx = useCreateOrUpdateProtectionRuleWizard();
  return (values: StepTwoValues) => {
    ctx.dispatch({ type: 'back', payload: { ...values } });
  };
}

export function useSave() {
  const ctx = useCreateOrUpdateProtectionRuleWizard();
  return (values: StepTwoValues) => {
    ctx.dispatch({ type: 'save', payload: { ...values } });
  };
}

export function useSubmitCreate() {
  const { protectionRuleSetId } = useCreateOrUpdateProtectionRuleWizard();
  const stepOneValues = useStepOneValues();
  const save = useSave();
  const submit = useRRSubmit();

  return (values: StepTwoValues) => {
    save(values);
    submit(JSON.parse(JSON.stringify({ ...stepOneValues, ...values })), {
      encType: 'application/json',
      method: 'POST',
      action: `/governance/protection-rules/${protectionRuleSetId}/create-protection-rule`,
    });
  };
}

export function useStepOneValues() {
  const ctx = useCreateOrUpdateProtectionRuleWizard();
  const { name, description, jurisdictions, useCases, fieldTypeTags, enabled } = ctx.data;
  return { name, description, jurisdictions, useCases, fieldTypeTags, enabled };
}

export function useStepTwoValues() {
  const ctx = useCreateOrUpdateProtectionRuleWizard();
  const {
    action,
    configuration,
    pseudonymize,
    pseudonymType,
    reversibility,
    optimizeFor,
    generationMethod,
    prefix,
    blockSize,
  } = ctx.data;
  return {
    action,
    configuration,
    pseudonymize,
    pseudonymType,
    reversibility,
    optimizeFor,
    generationMethod,
    prefix,
    blockSize,
  };
}

// These are used for update

export function useGetExistingConfigurationValues(protectionRule: ProtectionRule) {
  const {
    action,
    configuration,
    pseudonymizeConfig,
    displayName,
    id,
    enabled,
    useCases,
    fieldTags,
    jurisdictions,
    description,
    created,
    protectionRuleSetId,
  } = protectionRule;
  const pseudonymConfig = getPseudoConfigElements(
    pseudonymizeConfig as ProtectionRulePseudonymizeConfig
  );
  return {
    id,
    protectionRuleSetId,
    enabled,
    useCases,
    jurisdictions,
    description,
    created,
    action,
    configuration: configuration as unknown as { [x: string]: string | undefined },
    name: displayName,
    fieldTypeTags: fieldTags,
    pseudonymize: !!pseudonymizeConfig,
    pseudonymType: pseudonymConfig?.pseudonymType || RANDOM,
    reversibility: pseudonymConfig?.reversibility || RELINKABLE,
    optimizeFor: pseudonymConfig?.optimizeFor || STORAGE,
    generationMethod: pseudonymConfig?.generationMethod || RANDOM,
    prefix: pseudonymizeConfig?.prefix || 'RD-',
    blockSize: pseudonymizeConfig?.blockSize || 16,
    format: pseudonymizeConfig?.format || '',
  };
}

export function useSubmitUpdate() {
  const { protectionRuleSetId } = useCreateOrUpdateProtectionRuleWizard();
  const { protectionRuleId } = useCreateOrUpdateProtectionRuleWizard();

  const stepOneValues = useStepOneValues();
  const save = useSave();
  const submit = useRRSubmit();

  return (values: StepTwoValues) => {
    save(values);
    submit(JSON.parse(JSON.stringify({ ...stepOneValues, ...values })), {
      encType: 'application/json',
      method: 'POST',
      action: `/governance/protection-rules/${protectionRuleSetId}/protection-rule/${protectionRuleId}`,
    });
  };
}

export function useSubmitDelete() {
  const { protectionRuleSetId } = useCreateOrUpdateProtectionRuleWizard();
  const { protectionRuleId } = useCreateOrUpdateProtectionRuleWizard();
  const submit = useRRSubmit();

  return () => {
    submit(null, {
      method: 'DELETE',
      action: `/governance/protection-rules/${protectionRuleSetId}/protection-rule/${protectionRuleId}`,
    });
  };
}
