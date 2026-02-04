import { InputSourceType, VariantTwin } from 'api-gen/api';
import Button from 'components/Button/Button';
import Dialog from 'components/Dialog/Dialog';
import { FormattedMessage, useIntl } from 'react-intl';
import { messages } from './messages';
import Select from 'components/Select/Select';
import { PropsWithChildren, useMemo, useState } from 'react';
import Checkbox from 'components/Checkbox/Checkbox';
import { useAutoConfigureVariantTwin } from 'query/variantTwins/mutations';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'components/Notifications/components/NotificationsContainer';

interface AddFieldModalProps {
  isOpen: boolean;
  onClose: () => void;
  variantTwin: VariantTwin;
}

interface FieldTableRowProps extends PropsWithChildren {
  hideBorder?: boolean;
  onClick: () => void;
  isChecked: boolean;
}

function FieldTableRow({ children, onClick, isChecked, hideBorder }: FieldTableRowProps) {
  return (
    <div
      className={`${hideBorder ? '' : 'border-b'} border-primary-gray-100 p-3 flex justify-between items-center`}
    >
      <span>{children}</span>
      <Checkbox containerClassName="p-0" onClick={onClick} checked={isChecked} />
    </div>
  );
}

export default function AddFieldModal({ isOpen, onClose, variantTwin }: AddFieldModalProps) {
  const intl = useIntl();
  const { addNotification } = useNotifications();

  const { mutate: startAutoConfigureVariantTwin, isPending } = useAutoConfigureVariantTwin();

  const relinkInfo = variantTwin.dataSet?.variantTwinRelinkSource;
  const fields = useMemo(
    () => variantTwin.dataSet?.schema?.fields || [],
    [variantTwin.dataSet?.schema?.fields]
  );
  const relinkFields = useMemo(
    () => relinkInfo?.variantTwin.dataSet?.schema?.fields || [],
    [relinkInfo?.variantTwin.dataSet?.schema?.fields]
  );

  const inputSourceOptions = relinkInfo
    ? [
        {
          label: relinkInfo.variantTwin.name,
          value: InputSourceType.OriginalRecord,
        },
        {
          label: variantTwin.name,
          value: InputSourceType.InputData,
        },
      ]
    : [];

  const [currentSelectedSource, setCurrentSelectedSource] = useState<InputSourceType>(
    InputSourceType.InputData
  );
  const [selectedFields, setSelectedFields] = useState<string[]>([]);

  const currentFields = useMemo(
    () => (currentSelectedSource === InputSourceType.InputData ? fields : relinkFields),
    [currentSelectedSource, fields, relinkFields]
  );

  const handleAutoConfigureVariantTwin = () => {
    startAutoConfigureVariantTwin(
      {
        variantTwinId: variantTwin.id,
        inputFields: selectedFields.map((selectedField) => ({
          name: selectedField,
          source: currentSelectedSource,
        })),
      },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.autoConfigureSuccessNotification),
            type: NotificationTypes.SUCCESS,
          });
          onClose();
        },
        onError() {
          addNotification({
            message: intl.formatMessage(messages.autoConfigureErrorNotification),
            type: NotificationTypes.ERROR,
          });
        },
      }
    );
  };

  const toggleSelectedField = (fieldName: string) => {
    if (selectedFields.includes(fieldName)) {
      setSelectedFields(selectedFields.filter((field) => field !== fieldName));
    } else {
      setSelectedFields([...selectedFields, fieldName]);
    }
  };

  const toggleAllFields = () => {
    if (selectedFields.length === currentFields.length) {
      setSelectedFields([]);
    } else {
      setSelectedFields(currentFields.map((field) => field['name']));
    }
  };

  return (
    <Dialog
      title={intl.formatMessage(messages.addFieldModalTitle)}
      open={isOpen}
      size="xs"
      actions={
        <div className="flex gap-2">
          <Button size="S" onClick={onClose} variant="outlined">
            <FormattedMessage {...messages.cancelBtnLabel} />
          </Button>

          <Button
            size="S"
            onClick={handleAutoConfigureVariantTwin}
            isLoading={isPending}
            disabled={!selectedFields.length || isPending}
          >
            <FormattedMessage {...messages.addBtnLabel} />
          </Button>
        </div>
      }
      onClose={onClose}
      isScrollable
    >
      {relinkInfo && (
        <Select
          name="fieldSource"
          options={inputSourceOptions}
          label={intl.formatMessage(messages.inputFieldSourceDropdownLabel)}
          value={currentSelectedSource}
          onChange={(value) => {
            setSelectedFields([]);
            setCurrentSelectedSource(value as InputSourceType);
          }}
          containerProps={{ className: 'mb-5' }}
        />
      )}

      <div className="border border-primary-gray-100 rounded-[4px]">
        <FieldTableRow
          onClick={toggleAllFields}
          isChecked={selectedFields.length === currentFields.length}
        >
          <span className="text-[12px] uppercase font-medium text-primary-gray-300">
            <FormattedMessage {...messages.fieldNameLabel} />
          </span>
        </FieldTableRow>
        {currentFields.map((field, index) => {
          return (
            <FieldTableRow
              onClick={() => toggleSelectedField(field['name'])}
              isChecked={selectedFields.includes(field['name'])}
              key={field['name']}
              hideBorder={currentFields.length - 1 === index}
            >
              {field['name']}
            </FieldTableRow>
          );
        })}
      </div>
    </Dialog>
  );
}
