import { FormattedMessage, useIntl } from 'react-intl';
import { messages } from './messages';
import { DEFAULT_TABLE, TableWithForm } from './Database';
import clsx from 'clsx';
import { LockClosedIcon, TrashIcon, PlusIcon } from '@heroicons/react/24/outline';
import Button from 'components/Button/Button';
import { UseFormReturn, useFieldArray } from 'react-hook-form';
import ConfirmDialog from 'components/Dialog/ConfirmDialog';
import { useState } from 'react';
import TruncatedText from 'components/TruncatedText/TruncatedText';
import { VARIANT_TWIN_DETAILS } from 'router/ids';
import { usePolledVariantTwinDetails } from 'router/loaders/variantTwins';

interface TablesProps {
  form: UseFormReturn<TableWithForm>;
  currentTableIndex: number;
  onSelectCurrentTable: (tableName: number) => void;
}

export default function Tables({ form, currentTableIndex, onSelectCurrentTable }: TablesProps) {
  const intl = useIntl();
  const { isApproved } = usePolledVariantTwinDetails(VARIANT_TWIN_DETAILS);
  const [toDeleteTableIndex, setToDeleteTableIndex] = useState<number | null>(null);

  const {
    fields: tables,
    append,
    remove,
  } = useFieldArray({
    name: 'tablesWithFields',
    control: form.control,
  });

  const addColumn = () => {
    append({
      ...DEFAULT_TABLE,
      name: `Table ${form.getValues('tablesWithFields').length + 1}`,
    });

    onSelectCurrentTable(form.getValues('tablesWithFields').length - 1);
  };

  const deleteColumn = (index: number) => {
    remove(index);

    if (index === currentTableIndex) {
      onSelectCurrentTable(0);
    }
  };

  return (
    <div className="flex flex-col min-w-[250px] border-r h-full border-primary-gray-40 pt-6 text-primary-gray-900">
      <span className="text-main font-medium">
        <FormattedMessage {...messages.tableTitle} />
      </span>
      {tables.map(({ name: id }, index) => {
        return (
          <div
            onClick={() => onSelectCurrentTable(index)}
            className={clsx(
              'mt-2 pt-1 pb-1 pl-2 pr-2 flex justify-between items-center hover:cursor-pointer hover:bg-primary-blue-30',
              { ['bg-primary-blue-30']: index === currentTableIndex }
            )}
            key={id}
          >
            <div className="flex font-normal text-primary-gray-300">
              <span className="text-primary-gray-900 max-w-[100px]">
                <TruncatedText text={form.watch(`tablesWithFields.${index}.name`)} />
              </span>
              <span className="mr-1 ml-1">/</span>
              <span>{form.watch(`tablesWithFields.${index}.columns`).length}</span>
            </div>
            {!isApproved && (
              <div>
                {index === 0 && Object.keys(tables).length === 1 ? (
                  <Button disabled variant="ghost" isIconButton>
                    <LockClosedIcon
                      className="h-4 w-4 text-primary-gray-300 opacity-50"
                      strokeWidth={2}
                    />
                  </Button>
                ) : (
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      setToDeleteTableIndex(index);
                    }}
                    variant="ghost"
                    isIconButton
                  >
                    <TrashIcon className="text-primary-gray-300 h-4 w-4" strokeWidth={2} />
                  </Button>
                )}
              </div>
            )}
          </div>
        );
      })}
      {!isApproved && (
        <Button onClick={addColumn} className="p-0 mt-4" variant="ghost">
          <PlusIcon className="h-4 w-4" strokeWidth={3} />
          <FormattedMessage {...messages.addTableButton} />
        </Button>
      )}

      <ConfirmDialog
        text={intl.formatMessage(messages.deleteModalTextTable)}
        confirmButtonText={intl.formatMessage(messages.deleteButtonLabel)}
        confirmButtonAction={() => {
          deleteColumn(toDeleteTableIndex as number);
          setToDeleteTableIndex(null);
        }}
        confirmButtonIsLoading={false}
        icon={<TrashIcon className="text-notification-error" />}
        confirmButtonClassName="text-primary-gray-white bg-notification-error hover:bg-secondary-red-400 disabled:bg-secondary-red-400 disabled:text-primary-gray-white"
        onClose={() => setToDeleteTableIndex(null)}
        open={toDeleteTableIndex !== null}
        title={intl.formatMessage(messages.deleteModalTitleTable)}
        hasConfirm={false}
      />
    </div>
  );
}
