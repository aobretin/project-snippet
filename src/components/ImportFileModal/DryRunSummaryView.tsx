import React from 'react';
import { FormattedMessage } from 'react-intl';

import { messages } from './messages';
import { DryRunSummary, ImportedEntityType } from 'models/import';
import { Alert } from '@material-tailwind/react';

export type DryRunSummaryVariants = DryRunSummary;

type DryRunSummaryViewProps = {
  summary: DryRunSummaryVariants;
  importedEntityType: ImportedEntityType;
};

export const DryRunSummaryView: React.FC<DryRunSummaryViewProps> = ({
  summary,
  importedEntityType,
}) => {
  if (!summary.ready) {
    return null;
  }

  const importedStatus = summary.imported > 0 ? 'bg-notification-success' : 'bg-notification-error';
  const messageClasses = 'flex rounded font-medium';
  const importedSingularEntityType = importedEntityType.slice(0, -1);

  return (
    <>
      <Alert className={`${messageClasses} ${importedStatus}`}>
        <FormattedMessage
          {...messages.importCount}
          values={{
            imported: summary.imported,
            importedEntityType: importedSingularEntityType,
          }}
        />
      </Alert>
      {summary.skipped > 0 && (
        <Alert className={`${messageClasses} bg-notification-warning`}>
          <FormattedMessage
            {...messages.skipCount}
            values={{
              skipped: summary.skipped,
              importedEntityType: importedSingularEntityType,
            }}
          />
        </Alert>
      )}
      {summary.updated > 0 && (
        <Alert className={`${messageClasses} bg-notification-warning`}>
          <FormattedMessage
            {...messages.updateCount}
            values={{
              updated: summary.updated,
              importedEntityType: importedSingularEntityType,
            }}
          />
        </Alert>
      )}
      {summary.failed > 0 && (
        <Alert className={`${messageClasses} bg-notification-error`}>
          <FormattedMessage
            {...messages.failedCount}
            values={{ failed: summary.failed, importedEntityType: importedSingularEntityType }}
          />
        </Alert>
      )}
    </>
  );
};
