import { useState } from 'react';
import FormTextarea, { ControlledTextareaProps } from '../FormTextarea';
import FormFileUploader, { FormFileUploaderProps } from './FormFileUploader';
import Button from 'components/Button/Button';
import { FormattedMessage } from 'react-intl';
import { messages } from './messages';
import { useFormContext } from 'react-hook-form';

export type FormFileUploaderWithTextProps = {
  dropZoneProps: FormFileUploaderProps;
  textareaProps: ControlledTextareaProps;
};

export function FormFileUploaderWithText({
  dropZoneProps,
  textareaProps,
}: FormFileUploaderWithTextProps) {
  const { setValue, trigger, resetField } = useFormContext();
  const [isFileUpload, setIsFileUpload] = useState<boolean>(true);
  const { customChangeHandler: _customChangeHandler, ...restDropZoneProps } = dropZoneProps;

  const handleTypeToggle = () => {
    if (isFileUpload) {
      resetField('files');
    } else {
      resetField(textareaProps.name);
    }

    setIsFileUpload(!isFileUpload);
  };

  const handleFileUpload = (files) => {
    const reader = new FileReader();

    reader.onload = () => {
      try {
        const addids = reader.result as string;
        setValue(textareaProps.name, addids);
        trigger(textareaProps.name);

        handleTypeToggle();
      } catch (ex) {
        // nothing
      }
    };

    files.length > 0 && reader.readAsText(files[0]);
  };

  return (
    <div data-testid="cookie">
      <Button
        onClick={handleTypeToggle}
        className="w-full rounded-b-none border-b-0"
        variant="secondary"
      >
        <FormattedMessage {...messages[isFileUpload ? 'fileMethodBtnText' : 'textMethodBtnText']} />
      </Button>
      {isFileUpload ? (
        <FormFileUploader
          labelClassName="h-[280px] justify-center rounded-t-none border-t-0"
          customChangeHandler={handleFileUpload}
          {...restDropZoneProps}
        />
      ) : (
        <FormTextarea className="!rounded-t-none !border-t-0" rows={10} {...textareaProps} />
      )}
    </div>
  );
}
