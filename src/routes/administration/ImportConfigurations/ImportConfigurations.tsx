import { FormattedMessage, useIntl } from 'react-intl';

import Button from 'components/Button/Button';
import Dialog from 'components/Dialog/Dialog';

import { messages } from './messages';
import FormWrapper from 'components/form/FormWrapper';
import { useForm } from 'react-hook-form';
import StepOne from './StepOne';
import { useState } from 'react';
import { NOT_JSON, parseFileIntoJSON, summarizeDryRun, summarizeDryRunRoles } from 'lib/import';
import { DryRunSummary, ImportResult } from 'models/import';
import { ImportCollectionResponse, ExportType, ImportRolesResponse } from 'api-gen/api';
import { useImport, useImportRoles } from 'query/config/mutations';
import StepTwo from './StepTwo';

interface ImportConfigurationProps {
  onClose: () => void;
}

export enum Step {
  FirstStep = 0,
}

export enum EntityTypesRoles {
  Roles = 'ROLES',
}

export type FiledUploadResultsContent = {
  [key in ExportType | EntityTypesRoles]: DryRunSummary;
};

interface FilesUploadResults {
  status: ImportResult;
  content: FiledUploadResultsContent | string | null;
}

export interface FileUpload {
  [key: string]: FilesUploadResults;
}

export default function ImportConfigurations({ onClose }: ImportConfigurationProps) {
  const intl = useIntl();
  const [step, setStep] = useState<Step>(Step.FirstStep);
  const [uploadFiles, setUploadFiles] = useState<FileUpload>({});

  const { mutateAsync: startImport } = useImport();
  const { mutateAsync: startImportRoles } = useImportRoles();

  const isStillUploading = Object.values(uploadFiles).some(({ content }) => !content);
  const isFirstStep = step === Step.FirstStep;

  const handleOnClosed = () => {
    onClose();
    window.location.reload();
  };

  const form = useForm({
    mode: 'onChange',
    shouldUnregister: true,
  });

  const files = form.watch('files');

  const importFiles = async (fileContents: {
    [key: string]: unknown;
  }): Promise<FilesUploadResults> => {
    try {
      const isRolesImport = !fileContents._version;

      const methodToCall = isRolesImport ? startImportRoles : startImport;

      const importResults = await methodToCall({
        [isRolesImport ? 'roles' : 'collection']: fileContents,
        // a very annoying issue with casting with our generated code
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        //@ts-ignore
        options: [],
      });

      const content = isRolesImport
        ? {
            [EntityTypesRoles.Roles]: summarizeDryRunRoles(importResults as ImportRolesResponse),
          }
        : Object.fromEntries(
            Object.values(ExportType).map((entityType) => [
              entityType,
              summarizeDryRun(importResults as ImportCollectionResponse, entityType),
            ])
          );

      return {
        status: ImportResult.Success,
        content: content as FiledUploadResultsContent,
      };
    } catch (e) {
      return {
        status: ImportResult.Failure,
        content: intl.formatMessage(messages.uploadError),
      };
    }
  };

  const parseAndUploadFiles = async () => {
    const initialState = Object.fromEntries(
      files.map((file) => [file.name, { status: ImportResult.Pending, content: null }])
    );

    setUploadFiles(initialState);

    for await (const file of files) {
      try {
        const jsonContents = await parseFileIntoJSON(file);
        const result = await importFiles(jsonContents);

        setUploadFiles((currentFiles) => {
          return {
            ...currentFiles,
            [file.name]: result,
          };
        });
      } catch (e) {
        setUploadFiles((currentFiles) => {
          return {
            ...currentFiles,
            [file.name]: {
              status: ImportResult.Failure,
              content: NOT_JSON,
            },
          };
        });
      }
    }
  };

  const actions = isFirstStep ? (
    <div className="flex gap-2">
      <Button variant="outlined" onClick={onClose}>
        <FormattedMessage {...messages.cancelBtnText} />
      </Button>
      <Button
        onClick={() => {
          setStep(step + 1);
          parseAndUploadFiles();
        }}
        disabled={!files}
      >
        <FormattedMessage {...messages.uploadBtnText} />
      </Button>
    </div>
  ) : (
    <div className="flex gap-2">
      <Button onClick={handleOnClosed} disabled={isStillUploading}>
        <FormattedMessage {...messages.closeBtnText} />
      </Button>
    </div>
  );

  function renderStep() {
    if (isFirstStep) {
      return <StepOne />;
    }

    return <StepTwo isStillUploading={isStillUploading} uploadFiles={uploadFiles} />;
  }

  return (
    <Dialog
      title={intl.formatMessage(messages.title)}
      actions={actions}
      open={true}
      onClose={isFirstStep ? onClose : handleOnClosed}
      size="md"
    >
      <FormWrapper form={form}>{renderStep()}</FormWrapper>
    </Dialog>
  );
}
