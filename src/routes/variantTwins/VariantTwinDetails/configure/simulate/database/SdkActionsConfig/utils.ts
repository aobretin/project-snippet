import { TypeConfig } from 'api-gen';

export const extractActionNamesAndConfigs = (actionConfig: {
  [key: string]: TypeConfig;
}): Record<string, { name: string; config: TypeConfig }> => {
  return Object.fromEntries(
    Object.entries(actionConfig).map(([actionName, actionProps]) => [
      actionName,
      { name: actionName, config: actionProps },
    ])
  );
};
