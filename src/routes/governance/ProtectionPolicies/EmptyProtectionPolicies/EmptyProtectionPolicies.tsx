import { PropsWithChildren } from 'react';
import { FormattedMessage } from 'react-intl';

import Button from 'components/Button/Button';
import EmptyResults from 'components/EmptyResults/EmptyResults';
import EmptyProjectsIcon from 'components/Icons/EmptyProjects';

import { messages } from './messages';

interface EmptyProtectionRuleSetsProps extends PropsWithChildren {
  onCreateFile: () => void;
  onUploadFile: () => void;
}

export default function EmptyProtectionPolicies({
  onCreateFile,
  onUploadFile,
}: EmptyProtectionRuleSetsProps) {
  return (
    <div className="h-full w-full pb-32">
      <EmptyResults
        icon={<EmptyProjectsIcon />}
        title={messages.getStartedTitle}
        paragraph={messages.getStartedParagraph}
        actions={
          <div className="flex gap-2 mt-2">
            <Button onClick={onCreateFile} size="S">
              <FormattedMessage {...messages.createNewFileButtonText} />
            </Button>

            <Button onClick={onUploadFile} size="S">
              <FormattedMessage {...messages.uploadFileButtonText} />
            </Button>
          </div>
        }
      />
    </div>
  );
}
