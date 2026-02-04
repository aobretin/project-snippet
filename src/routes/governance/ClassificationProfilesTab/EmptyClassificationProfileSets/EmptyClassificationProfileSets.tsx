import { PropsWithChildren } from 'react';
import { FormattedMessage } from 'react-intl';

import Button from 'components/Button/Button';
import EmptyResults from 'components/EmptyResults/EmptyResults';
import EmptyProjectsIcon from 'components/Icons/EmptyProjects';

import { messages } from './messages';

interface EmptyClassificationProfileSetsProps extends PropsWithChildren {
  onClick: () => void;
}
export default function EmptyClassificationProfileSets({
  onClick,
}: EmptyClassificationProfileSetsProps) {
  return (
    <div className="h-full pb-32">
      <EmptyResults
        icon={<EmptyProjectsIcon />}
        title={messages.getStartedTitle}
        paragraph={messages.getStartedParagraph}
        actions={
          <Button variant="outlined" onClick={onClick}>
            <FormattedMessage {...messages.createFirstClassificationProfileSetButton} />
          </Button>
        }
      />
    </div>
  );
}
