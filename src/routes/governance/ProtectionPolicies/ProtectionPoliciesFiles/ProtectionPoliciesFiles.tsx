import { FormattedMessage, useIntl } from 'react-intl';
import { messages } from './messages';
import H3 from 'components/Text/H3';
import Button from 'components/Button/Button';
import { TrashIcon } from '@heroicons/react/24/outline';
import TruncatedText from 'components/TruncatedText/TruncatedText';
import { useFormContext } from 'react-hook-form';
import { PolicyCommonFile } from '../ProtectionPolicies';
import { useState } from 'react';
import ConfirmDialog from 'components/Dialog/ConfirmDialog';

interface PretectionPoliciesFilesProps {
  onCreateFile: () => void;
  setIsUploadModalOpen: (isOpen: boolean) => void;
  setCurrentSelectedFileIndex: (index: number) => void;
  onDeleteFile: (file: PolicyCommonFile) => void;
  currentSelectedFileIndex: number;
  shouldControlsBeDisabled: boolean;
}

export default function ProtectionPoliciesFiles({
  currentSelectedFileIndex,
  shouldControlsBeDisabled,
  onCreateFile,
  setIsUploadModalOpen,
  onDeleteFile,
  setCurrentSelectedFileIndex,
}: PretectionPoliciesFilesProps) {
  const intl = useIntl();

  const { watch } = useFormContext();
  const { files } = watch();

  const [fileToDelete, setFileToDelete] = useState<PolicyCommonFile | null>(null);

  return (
    <div className="h-full w-[250px] border-r border-primary-gray-50">
      <div className="p-4">
        <H3>
          <FormattedMessage {...messages.policyFilesTitle} />
        </H3>
      </div>

      <ul>
        {files.map((file, index) => (
          <li
            key={file.key}
            onClick={() => setCurrentSelectedFileIndex(index)}
            className={`flex mb-2 justify-between items-center pt-2 pb-2 pl-4 pr-4 cursor-pointer hover:bg-primary-blue-30 ${index === currentSelectedFileIndex ? 'bg-primary-blue-30' : ''}`}
          >
            <div className="font-medium max-w-[180px]">
              <TruncatedText text={`${file.name}.${file.type}`} />
            </div>

            {shouldControlsBeDisabled ? (
              <span />
            ) : (
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  setFileToDelete(file);
                }}
                className="p-0 h-auto text-primary-gray-300"
                variant="ghost"
              >
                <TrashIcon className="text-primary-gray-300 h-4 w-4" strokeWidth={2} />
              </Button>
            )}
          </li>
        ))}
      </ul>

      {!shouldControlsBeDisabled && (
        <div className="flex items-center text-[14px] mt-2">
          <Button onClick={() => onCreateFile()} className="font-medium" size="S" variant="ghost">
            <FormattedMessage {...messages.createNewFileButtonText} />
          </Button>
          <div className="w-[1px] h-[15px] bg-primary-gray-black" />
          <Button
            onClick={() => setIsUploadModalOpen(true)}
            className="font-medium"
            size="S"
            variant="ghost"
          >
            <FormattedMessage {...messages.uploadFileButtonText} />
          </Button>
        </div>
      )}

      <ConfirmDialog
        text={intl.formatMessage(messages.deleteModalTextFile)}
        confirmButtonText={intl.formatMessage(messages.deleteButtonLabel)}
        confirmButtonAction={() => {
          const fileIndex = files.findIndex((file) => file.key === fileToDelete?.key);

          setCurrentSelectedFileIndex(
            fileIndex === currentSelectedFileIndex ? 0 : currentSelectedFileIndex
          );
          onDeleteFile(fileToDelete as PolicyCommonFile);
          setFileToDelete(null);
        }}
        confirmButtonIsLoading={false}
        icon={<TrashIcon className="text-notification-error" />}
        confirmButtonClassName="text-primary-gray-white bg-notification-error hover:bg-secondary-red-400 disabled:bg-secondary-red-400 disabled:text-primary-gray-white"
        onClose={() => setFileToDelete(null)}
        open={fileToDelete !== null}
        title={intl.formatMessage(messages.deleteModalTitleFile)}
        hasConfirm={false}
      />
    </div>
  );
}
