import { useCallback, useEffect, useState } from 'react';
import { messages } from './messages';
import { FormattedMessage, useIntl } from 'react-intl';
import { useImport, useImportRoles } from 'query/config/mutations';
import {
  defaultSummary,
  parseFileIntoJSON,
  summarizeDryRun,
  summarizeDryRunRoles,
} from 'lib/import';
import { ImportResult, ImportedEntityType } from 'models/import';
import {
  ExportCollectionV1,
  ExportType,
  ImportCollectionResponse,
  ImportRolesResponse,
} from 'api-gen/api';

import Dialog, { DialogProps } from 'components/Dialog/Dialog';
import Button from 'components/Button/Button';
import FormFileUploader from 'components/form/FormFileUploader/FormFileUploader';
import FormWrapper from 'components/form/FormWrapper';
import { useForm } from 'react-hook-form';
import { DryRunSummaryVariants, DryRunSummaryView } from './DryRunSummaryView';
import { Alert } from '@material-tailwind/react';

export interface ImportFileModalProps extends Omit<DialogProps, 'children' | 'actions'> {
  onClose: () => void;
  onSuccess: () => void;
  importedEntityType: ImportedEntityType;
  title?: string;
}

export default function ImportFileDialog({
  onClose,
  onSuccess,
  importedEntityType,
  title,
  ...dialogProps
}: ImportFileModalProps) {
  const intl = useIntl();

  const form = useForm({
    mode: 'onChange',
    shouldUnregister: true,
  });

  const files = form.watch('files');

  const { mutateAsync: startImport, isPending: isImportLoading } = useImport();
  const { mutateAsync: startImportRoles, isPending: isImportRolesLoading } = useImportRoles();

  const [dryRunSummary, setDryRunSummary] = useState<DryRunSummaryVariants>(defaultSummary);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isLoading = isImportLoading || isImportRolesLoading;

  const importMessage =
    dryRunSummary.ready && dryRunSummary.imported !== 0 ? messages.import : messages.importDisabled;
  const buttonMessage = isLoading ? messages.loading : importMessage;
  const ready =
    file && dryRunSummary.ready && (dryRunSummary.imported > 0 || dryRunSummary.updated > 0);

  const clearState = () => {
    setFile(null);
    setDryRunSummary(defaultSummary);
    setError(null);
  };

  const handleClose = () => {
    clearState();
    onClose();
  };

  const parseAndImport = useCallback(
    async (fileToParse: File, dryRun = true) => {
      let fileContents = {};

      try {
        fileContents = await parseFileIntoJSON(fileToParse);
      } catch (e) {
        setError(
          intl.formatMessage(messages.fileInvalid, {
            filename: fileToParse.name,
            importedEntityType: importedEntityType,
          })
        );
        return ImportResult.Failure;
      }

      try {
        const getEntityType = () => {
          switch (importedEntityType) {
            case ImportedEntityType.Tags:
              return ExportType.MetaData;
            case ImportedEntityType.ProtectionRule:
              return ExportType.ProtectionRule;
            case ImportedEntityType.TagAssignmentRule:
              return ExportType.TagAssignmentRule;
            case ImportedEntityType.KAnonymityRules:
              return ExportType.KAnonymityRule;
            default:
              return ExportType.RiskScoreProfile;
          }
        };

        const isRolesImport = importedEntityType === ImportedEntityType.Roles;

        const methodToCall = isRolesImport ? startImportRoles : startImport;

        const importResult = await methodToCall({
          [isRolesImport ? 'roles' : 'collection']: fileContents as ExportCollectionV1,
          // a very annoying issue with casting with our generated code
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          //@ts-ignore
          options: dryRun ? ['DRY_RUN'] : [],
        });

        if (dryRun) {
          isRolesImport
            ? setDryRunSummary(summarizeDryRunRoles(importResult as ImportRolesResponse))
            : setDryRunSummary(
                summarizeDryRun(importResult as ImportCollectionResponse, getEntityType())
              );
        }

        return ImportResult.Success;
      } catch (_e) {
        setError(intl.formatMessage(messages.unknownError));
        return ImportResult.Failure;
      }
    },
    [importedEntityType, intl, startImport, startImportRoles]
  );

  const handleImport = async () => {
    if ((await parseAndImport(file as File, false)) === ImportResult.Success) {
      clearState();
      onSuccess();
    }
  };

  useEffect(() => {
    if (files) {
      clearState();
      if (files.length !== 1) {
        setError(intl.formatMessage(messages.onlyOneFile));
        return;
      }
      const localFile = files[0];
      setFile(localFile);

      parseAndImport(localFile);
    }
  }, [files, intl, parseAndImport]);

  return (
    <Dialog
      size="md"
      title={title || intl.formatMessage(messages.modalTitle, { importedEntityType })}
      actions={
        <div className="flex gap-2">
          <Button size="S" variant="outlined" onClick={handleClose}>
            <FormattedMessage {...messages.cancel} />
          </Button>

          <Button size="S" disabled={!ready} onClick={handleImport}>
            <FormattedMessage
              {...buttonMessage}
              values={{
                entityCount: dryRunSummary.imported,
                importedEntityType: importedEntityType.slice(0, -1),
              }}
            />
          </Button>
        </div>
      }
      {...dialogProps}
    >
      <FormWrapper form={form}>
        <FormFileUploader acceptedFiles=".json" />
        <DryRunSummaryView summary={dryRunSummary} importedEntityType={importedEntityType} />
        {error && <Alert className="flex rounded font-medium bg-notification-error">{error}</Alert>}
      </FormWrapper>
    </Dialog>
  );
}
