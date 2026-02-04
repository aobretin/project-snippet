import Table, { Header } from 'components/Table/Table';
import { FileUpload, FiledUploadResultsContent } from './ImportConfigurations';
import { Spinner } from '@material-tailwind/react';
import { FormattedMessage, IntlShape, useIntl } from 'react-intl';
import { messages } from './messages';
import { ImportResult, ImportedEntityType } from 'models/import';
import { CheckCircleIcon, XCircleIcon } from '@heroicons/react/20/solid';
import { ExportType } from 'api-gen/api';
import { ReactNode } from 'react';
import TruncatedText from 'components/TruncatedText/TruncatedText';
import ProgressBar from 'components/ProgressBar/ProgressBar';

const EntityTypesValues = {
  [ExportType.KAnonymityRule]: ImportedEntityType.KAnonymityRules,
  [ExportType.MetaData]: ImportedEntityType.Tags,
  [ExportType.ProtectionRule]: ImportedEntityType.ProtectionRule,
  [ExportType.ProtectionRuleSet]: ImportedEntityType.ProtectionRuleSet,
  [ExportType.RiskScoreProfile]: ImportedEntityType.RiskScoreProfile,
  [ExportType.TagAssignmentRule]: ImportedEntityType.TagAssignmentRule,
  ROLES: 'Roles',
};

const generateTableHeader = (intl: IntlShape): Header[] => [
  {
    name: 'import_file',
    label: intl.formatMessage(messages.importFilesTableHeader),
    hideSort: true,
  },
  {
    name: 'result',
    label: intl.formatMessage(messages.importResultsTableHeader),
    hideSort: true,
    width: '75%',
  },
];

export default function StepTwo({
  uploadFiles,
  isStillUploading,
}: {
  uploadFiles: FileUpload;
  isStillUploading: boolean;
}) {
  const intl = useIntl();
  const perFileProgress = 100 / Object.keys(uploadFiles).length;
  const uploadProgress = Object.values(uploadFiles).reduce(
    (totalProgress, { content }) => (content ? perFileProgress + totalProgress : totalProgress),
    0
  );

  const renderLoadingRow = () => {
    return (
      <div className="flex items-center">
        <Spinner data-testid="loader-component" className="h-4 w-4 mr-2" />
        <span className="text-[12px]">
          <FormattedMessage {...messages.uploadMessage} />
        </span>
      </div>
    );
  };

  const renderContentRow = (content: FiledUploadResultsContent | string, status: ImportResult) => {
    const ToShowIconName = status === ImportResult.Success ? CheckCircleIcon : XCircleIcon;
    const iconColor =
      status === ImportResult.Success ? 'text-notification-success' : 'text-notification-error';

    return (
      <div className="flex">
        <ToShowIconName className={`h-4 w-4 mt-[2px] ${iconColor}`} />
        <div className="text-[12px] ml-2">
          {status === ImportResult.Failure
            ? (content as ReactNode)
            : Object.entries(content).map(
                ([exportType, { noChanges, imported, failed, skipped, updated }], i) =>
                  !noChanges && (
                    <div className="mb-1" key={i}>
                      <FormattedMessage
                        {...messages.importResultsDetailedData}
                        values={{
                          bolded: (msg) => <strong>{msg}</strong>,
                          exportType: EntityTypesValues[exportType],
                          imported,
                          failed,
                          skipped,
                          updated,
                        }}
                      />
                    </div>
                  )
              )}
        </div>
      </div>
    );
  };

  return (
    <div>
      <div className="mb-4 flex items-center">
        <span className="text-[12px] mr-8">
          <FormattedMessage
            {...messages[isStillUploading ? 'uploadProgress' : 'uploadFinishedProgress']}
          />
        </span>

        <ProgressBar progress={uploadProgress} progressColor="bg-primary-blue-700" />
      </div>

      <Table
        headers={generateTableHeader(intl)}
        rows={
          Object.entries(uploadFiles).map(([fileName, { content, status }]) => {
            return {
              name: (
                <div className="max-w-[200px]">
                  <TruncatedText className="text-[12px]" text={fileName} />
                </div>
              ),
              result: !content ? renderLoadingRow() : renderContentRow(content, status),
            };
          }) || []
        }
      />
    </div>
  );
}
