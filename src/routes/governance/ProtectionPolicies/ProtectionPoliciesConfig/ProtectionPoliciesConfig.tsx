import { messages } from './messages';
import FormInput from 'components/form/FormInput';
import { useEffect, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import FormRadio from 'components/form/FormRadio';
import {
  DEFAULT_JSON_FILE_CONTENT,
  DEFAULT_REGO_FILE_CONTENT,
  FILE_TYPES,
} from '../ProtectionPolicies';
import { FormattedMessage, useIntl } from 'react-intl';
import Switch from 'components/Switch/Switch';
import JSONBuilder from './JSONBuilder';
import FileContentVisualizer from './FileContentVisualizer';

interface ProtectionPoliciesConfigProps {
  currentSelectedFileIndex: number;
  shouldControlsBeDisabled: boolean;
}

export default function ProtectionPoliciesConfig({
  currentSelectedFileIndex,
  shouldControlsBeDisabled,
}: ProtectionPoliciesConfigProps) {
  const intl = useIntl();
  const { watch, setValue } = useFormContext();
  const [showJSONBuilder, setShowJSONBuilder] = useState<boolean>(false);

  const fileType = watch(`files[${currentSelectedFileIndex}].type`);

  useEffect(() => {
    setShowJSONBuilder(false);
  }, [fileType]);

  return (
    <div key={currentSelectedFileIndex} className="h-full w-[calc(100%-250px)] p-4">
      <div className="flex flex-col gap-2 mb-4">
        <div className="flex flex-row gap-10">
          <div className="flex items-center w-1/2">
            <label
              className="whitespace-nowrap font-medium text-title-3 text-primary-gray-900 leading-6"
              htmlFor="fileName"
            >
              <FormattedMessage {...messages.fileNameLabel} />
            </label>
            <FormInput
              label=""
              id="fileName"
              name={`files[${currentSelectedFileIndex}].name`}
              size="small"
              disabled={shouldControlsBeDisabled}
              className="disabled:!text-primary-gray-black ml-4"
            />
          </div>
          <div className="flex items-center w-1/2">
            <label
              className="whitespace-nowrap font-medium text-title-3 text-primary-gray-900 leading-6"
              htmlFor="file-type"
            >
              <FormattedMessage {...messages.fileTypeLabel} />
            </label>
            <div className="flex flex-row gap-5">
              <FormRadio
                disabled={shouldControlsBeDisabled}
                id="file-type"
                name={`files[${currentSelectedFileIndex}].type`}
                onChange={() => {
                  setValue(`files[${currentSelectedFileIndex}].content`, DEFAULT_REGO_FILE_CONTENT);
                }}
                value={FILE_TYPES.REGO}
                label={intl.formatMessage(messages.regoRadioLabel)}
              />
              <FormRadio
                disabled={shouldControlsBeDisabled}
                id="file-type"
                onChange={() => {
                  setValue(`files[${currentSelectedFileIndex}].content`, DEFAULT_JSON_FILE_CONTENT);
                }}
                name={`files[${currentSelectedFileIndex}].type`}
                value={FILE_TYPES.JSON}
                label={intl.formatMessage(messages.jsonRadioLabel)}
              />
            </div>
          </div>
        </div>
        {fileType === FILE_TYPES.JSON && (
          <div className="flex items-center w-1/2">
            <Switch
              label={intl.formatMessage(messages.jsonBuilderLabel)}
              checked={showJSONBuilder}
              onChange={(e) => {
                setShowJSONBuilder(e.target.checked);
              }}
            />
          </div>
        )}
      </div>
      <div className="flex [&_.rjsf]:w-full w-full border border-primary-gray-50 p-4 h-[500px] overflow-auto">
        {showJSONBuilder ? (
          <JSONBuilder
            currentSelectedFileIndex={currentSelectedFileIndex}
            shouldControlsBeDisabled={shouldControlsBeDisabled}
          />
        ) : (
          <FileContentVisualizer
            currentSelectedFileIndex={currentSelectedFileIndex}
            shouldControlsBeDisabled={shouldControlsBeDisabled}
          />
        )}
      </div>
    </div>
  );
}
