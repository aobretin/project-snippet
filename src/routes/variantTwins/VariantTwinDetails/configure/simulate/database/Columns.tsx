import { SubmitHandler, UseFormReturn, useFieldArray } from 'react-hook-form';
import { TableWithForm } from './Database';
import FormInput from 'components/form/FormInput';
import { messages } from './messages';
import { FormattedMessage, IntlShape, useIntl } from 'react-intl';
import Table, { Header } from 'components/Table/Table';
import Button from 'components/Button/Button';
import { PlusIcon, ChevronDownIcon, TrashIcon } from '@heroicons/react/24/outline';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';
import { ReactNode, useState } from 'react';
import dayjs from 'dayjs';
import { DATE_FORMAT_SIMPLE } from 'routes/variantTwins/VariantTwinDetails/result/constants';
import { Typography } from '@material-tailwind/react';
import ConfirmDialog from 'components/Dialog/ConfirmDialog';
import TruncatedText from 'components/TruncatedText/TruncatedText';
import { VARIANT_TWIN_DETAILS } from 'router/ids';
import { usePolledVariantTwinDetails } from 'router/loaders/variantTwins';

interface ColumnsProps {
  form: UseFormReturn<TableWithForm>;
  currentTableIndex: number;
  isUpdating: boolean;
  isFormInvalid: boolean;
  onSelectColumnConfig: (columnIndex: number) => void;
  onSaveConfig: SubmitHandler<TableWithForm>;
}

const generateTableHeader = (intl: IntlShape): Header[] => [
  {
    name: 'columnName',
    label: intl.formatMessage(messages.columnNameHeader),
    hideSort: true,
    width: '32%',
  },
  {
    name: 'columnType',
    label: intl.formatMessage(messages.columnTypeHeader),
    hideSort: true,
    width: '32%',
  },
  {
    name: 'options',
    label: intl.formatMessage(messages.optionsHeader),
    hideSort: true,
    width: '32%',
  },
  {
    name: 'actions',
    label: '',
    hideSort: true,
    width: '4%',
  },
];

const DATE_FORMAT_KEYS = ['startDate', 'endDate'];

export default function Columns({
  form,
  currentTableIndex,
  isUpdating,
  isFormInvalid,
  onSelectColumnConfig,
  onSaveConfig,
}: ColumnsProps) {
  const intl = useIntl();
  const { isApproved } = usePolledVariantTwinDetails(VARIANT_TWIN_DETAILS);
  const [toDeleteColumns, setToDeleteColumns] = useState<number[]>([]);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState<boolean>(false);

  const { fields, append, remove } = useFieldArray({
    name: `tablesWithFields.${currentTableIndex}.columns`,
    control: form.control,
    shouldUnregister: false,
  });

  const { errors } = form.formState;

  const addColumn = () => {
    append({
      name: `Column name ${
        form.getValues(`tablesWithFields.${currentTableIndex}.columns`).length + 1
      }`,
      type: '',
    });
  };

  const renderOptions = (columnConfig?: { [key: string]: string | number | Date }): ReactNode => {
    if (!columnConfig || !Object.keys(columnConfig).length) return NO_VALUE_PLACEHOLDER;

    const formattedColmunConfig = Object.entries(columnConfig).map(([key, value]) => {
      return !DATE_FORMAT_KEYS.includes(key) ? value : dayjs(value).format(DATE_FORMAT_SIMPLE);
    });

    return formattedColmunConfig.join(', ');
  };

  const renderColumnType = (type?: string) => {
    if (!type) return <FormattedMessage {...messages.columnTypeEmptyPlaceholder} />;

    return messages[type] ? <FormattedMessage {...messages[type]} /> : type;
  };

  return (
    <div className="h-full flex-1 pl-4 pt-6">
      <div className="flex gap-2 mb-4 items-start">
        <div className="flex-1">
          <FormInput
            label={intl.formatMessage(messages.tableNameLabel)}
            name={`tablesWithFields.${currentTableIndex}.name`}
            disabled={isApproved}
          />
        </div>
        <div className="flex-2">
          <FormInput
            label={intl.formatMessage(messages.numberOfRecordsLabel)}
            name={`tablesWithFields.${currentTableIndex}.size`}
            type="number"
            disabled={isApproved}
            required
          />
        </div>
        {!isApproved && (
          <Button
            disabled={isFormInvalid || isUpdating}
            isLoading={isUpdating}
            onClick={form.handleSubmit(onSaveConfig)}
          >
            <FormattedMessage {...messages.saveBtnText} />
          </Button>
        )}
      </div>
      {!isApproved && (
        <div className="mt-2 mb-2">
          <Button
            disabled={!toDeleteColumns.length}
            onClick={() => setIsDeleteConfirmOpen(true)}
            className="p-0 text-primary-gray-300"
            variant="ghost"
          >
            <TrashIcon className="text-primary-gray-300 h-4 w-4" strokeWidth={2} />
            <FormattedMessage {...messages.deleteColumnsButton} />
          </Button>
        </div>
      )}
      <Table
        headers={generateTableHeader(intl)}
        onRowSelected={setToDeleteColumns}
        rows={fields.map((columnItem, index) => {
          return {
            key: columnItem.id,
            columnName: (
              <>
                <input
                  type="text"
                  className="bg-transparent text-primary-gray-900 border-0 focus:outline-none"
                  defaultValue={columnItem.name}
                  readOnly={isApproved}
                  {...form.register(`tablesWithFields.${currentTableIndex}.columns.${index}.name`)}
                />
                {errors?.tablesWithFields?.[currentTableIndex]?.columns?.[index]?.name && (
                  <Typography className="!text-notification-error text-minor text-left">
                    {errors?.tablesWithFields?.[currentTableIndex]?.columns?.[index]?.name?.message}
                  </Typography>
                )}
              </>
            ),
            columnType: (
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  if (isApproved) return;

                  onSelectColumnConfig(index);
                }}
                className={`flex justify-between items-center ${
                  isApproved ? 'cursor-text' : 'cursor-pointer'
                }`}
              >
                <span>
                  <TruncatedText text={renderColumnType(columnItem?.type)} />
                </span>
                <input
                  type="hidden"
                  value={columnItem.type}
                  {...form.register(`tablesWithFields.${currentTableIndex}.columns.${index}.type`)}
                />
                {!isApproved && <ChevronDownIcon className="h-4 w-[25px]" strokeWidth={2} />}
              </div>
            ),
            options: <span>{renderOptions(columnItem?.config)}</span>,
            actions: !isApproved ? (
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  setToDeleteColumns([index]);
                  setIsDeleteConfirmOpen(true);
                }}
                variant="ghost"
                isIconButton
              >
                <TrashIcon className="text-primary-gray-300 h-4 w-4" strokeWidth={2} />
              </Button>
            ) : (
              NO_VALUE_PLACEHOLDER
            ),
          };
        })}
        multiselect={!isApproved}
      />
      {!isApproved && (
        <Button
          onClick={(e) => {
            e.stopPropagation();
            addColumn();
          }}
          className="p-0 mt-4"
          variant="ghost"
        >
          <PlusIcon className="h-4 w-4" strokeWidth={3} />
          <FormattedMessage {...messages.addColumnButton} />
        </Button>
      )}
      <ConfirmDialog
        text={intl.formatMessage(messages.deleteModalTextColumn)}
        confirmButtonText={intl.formatMessage(messages.deleteButtonLabel)}
        confirmButtonAction={() => {
          remove(toDeleteColumns);
          setToDeleteColumns([]);
          setIsDeleteConfirmOpen(false);
        }}
        confirmButtonIsLoading={false}
        icon={<TrashIcon className="text-notification-error" />}
        confirmButtonClassName="text-primary-gray-white bg-notification-error hover:bg-secondary-red-400 disabled:bg-secondary-red-400 disabled:text-primary-gray-white"
        onClose={() => setIsDeleteConfirmOpen(false)}
        open={isDeleteConfirmOpen}
        title={intl.formatMessage(messages.deleteModalTitleColumn)}
        hasConfirm={false}
      />
    </div>
  );
}
