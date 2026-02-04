import { filterConfigurable } from './utils';
import clsx from 'clsx';
import { ConfigField } from './ConfigField';
import { ActionMeta } from 'api-gen/api';

type ConfigFormProps = {
  action?: ActionMeta & { layout?: { columns?: number } };
};
export default function ConfigForm({ action }: ConfigFormProps) {
  const id = action?.id;

  if (!action) {
    return null;
  }

  return <ConfigFormContents key={id || 'no-action-selected'} action={action} />;
}

function ConfigFormContents({ action }: Required<ConfigFormProps>) {
  const { configuration, layout } = action;
  const config = filterConfigurable(configuration);

  if (!config) {
    return null;
  }

  const columns = layout?.columns || Object.keys(config).length;

  return (
    <div className="py-3 flex flex-row flex-wrap gap-3">
      {Object.keys(config).map((name) => (
        <ConfigField
          className={clsx('flex-grow', {
            'w-full': columns === 1,
            'w-[49%]': columns === 2,
            'w-[32%]': columns === 3,
          })}
          key={name}
          name={name}
          config={config[name]}
          skipRequiredValidation
        />
      ))}
    </div>
  );
}
