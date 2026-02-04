import { FormattedMessage, useIntl } from 'react-intl';
import { useFieldArray, useFormContext } from 'react-hook-form';
import PlusIcon from '@heroicons/react/24/outline/PlusIcon';
import TrashIcon from '@heroicons/react/24/outline/TrashIcon';

import Button from 'components/Button/Button';
import Filter from 'components/Filter/Filter';
import SearchElement from 'components/SearchElement/SearchElement';
import Table from 'components/Table/Table';

import EntityCell from './Cells/EntityCell';
import { DetectionProfileFormValues } from './ViewDetectionProfileDetails';
import { messages } from './messages';
import PatternsCell from './Cells/PatternsCell';
import ContextCell from './Cells/ContextCell';
import ScoreCell from './Cells/ScoreCell';
import ImportExportActions from './ImportExportActions';

function noop() {}

type RegexConfigurationProps = {
  isApproved: boolean;
};

export default function RegexConfiguration({ isApproved }: RegexConfigurationProps) {
  const intl = useIntl();
  const { control, register } = useFormContext<DetectionProfileFormValues>();
  const { append, remove, fields } = useFieldArray({
    control,
    name: 'regex',
  });

  function toRow({ id }: { id: string }, i: number) {
    return {
      key: id,
      entity: <EntityCell name={`regex.${i}.entity`} register={register} disabled={isApproved} />,
      patterns: (
        <PatternsCell name={`regex.${i}.patterns`} register={register} disabled={isApproved} />
      ),
      context: (
        <ContextCell name={`regex.${i}.context`} register={register} disabled={isApproved} />
      ),
      score: <ScoreCell name={`regex.${i}.score`} register={register} disabled={isApproved} />,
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
              name: 'patterns',
              label: intl.formatMessage(messages.patterns),
              hideSort: true,
              width: '20%',
            },
            {
              name: 'context',
              label: intl.formatMessage(messages.context),
              hideSort: true,
            },
            {
              name: 'score',
              label: intl.formatMessage(messages.score),
              hideSort: true,
              width: '150px',
            },
            { name: 'actions', label: '', hideSort: true, width: '40px' },
          ]}
          rows={fields.map(toRow)}
        />
        <Button
          variant="ghost"
          onClick={() => append({ entity: '', context: '', patterns: '', score: 0.5 })}
          disabled={isApproved}
        >
          <PlusIcon className="w-4 h-4" />
          <FormattedMessage {...messages.addEntity} />
        </Button>
      </div>
    </div>
  );
}
