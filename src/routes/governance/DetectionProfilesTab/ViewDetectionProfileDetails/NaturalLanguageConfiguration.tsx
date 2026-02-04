import { FormattedMessage, useIntl } from 'react-intl';
import { useFieldArray, useFormContext } from 'react-hook-form';
import PlusIcon from '@heroicons/react/24/outline/PlusIcon';
import TrashIcon from '@heroicons/react/24/outline/TrashIcon';

import Button from 'components/Button/Button';
import Filter from 'components/Filter/Filter';
import SearchElement from 'components/SearchElement/SearchElement';
import Table from 'components/Table/Table';

import DefinitionCell from './Cells/DefinitionCell';
import EntityCell from './Cells/EntityCell';
import ThresholdCell from './Cells/ThresholdCell';
import { DetectionProfileFormValues } from './ViewDetectionProfileDetails';
import { messages } from './messages';
import ImportExportActions from './ImportExportActions';

function noop() {}

type NaturalLanguageConfigurationProps = {
  isApproved: boolean;
};

export default function NaturalLanguageConfiguration({
  isApproved,
}: NaturalLanguageConfigurationProps) {
  const intl = useIntl();
  const { control, register } = useFormContext<DetectionProfileFormValues>();
  const { append, remove, fields } = useFieldArray({
    control,
    name: 'labels',
    rules: {
      minLength: {
        value: 1,
        message: intl.formatMessage(messages.atLeastOne),
      },
    },
  });

  function toRow({ id }: { id: string }, i: number) {
    return {
      key: id,
      entity: <EntityCell name={`labels.${i}.entity`} register={register} disabled={isApproved} />,
      definition: (
        <DefinitionCell name={`labels.${i}.definition`} register={register} disabled={isApproved} />
      ),
      threshold: (
        <ThresholdCell name={`labels.${i}.threshold`} register={register} disabled={isApproved} />
      ),
      actions: (
        <Button
          variant="ghost"
          isIconButton
          onClick={() => remove(i)}
          className="text-gray-400 hover:text-red-400"
          disabled={isApproved}
        >
          <TrashIcon className="w-4 h-4" />
        </Button>
      ),
    };
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-row justify-between">
        <div className="flex flex-row">
          <SearchElement />
          <Filter
            active={false}
            open={false}
            handleOpen={noop}
            onSubmit={noop}
            onCancel={noop}
            onClear={noop}
          />
        </div>
        <ImportExportActions />
      </div>
      <div>
        <Table
          headers={[
            {
              name: 'entity',
              label: intl.formatMessage(messages.entity),
              hideSort: true,
              width: '15%',
            },
            {
              name: 'definition',
              label: intl.formatMessage(messages.entityDefinitions),
              hideSort: true,
              width: '60%',
            },
            {
              name: 'threshold',
              label: intl.formatMessage(messages.threshold),
              hideSort: true,
              width: '150px',
            },
            { name: 'actions', label: '', hideSort: true, width: '40px' },
          ]}
          rows={fields.map(toRow)}
        />
        <Button
          variant="ghost"
          onClick={() => append({ selected: false, entity: '', definition: '', threshold: 0.5 })}
          disabled={isApproved}
        >
          <PlusIcon className="w-4 h-4" />
          <FormattedMessage {...messages.addEntity} />
        </Button>
      </div>
    </div>
  );
}
