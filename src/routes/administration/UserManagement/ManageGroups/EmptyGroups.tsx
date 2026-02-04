import EmptyResults from 'components/EmptyResults/EmptyResults';
import EmptyProjectsIcon from 'components/Icons/EmptyProjects';

import { messages } from './messages';

export default function EmptyGroups() {
  return (
    <div className="h-full pb-32">
      <EmptyResults
        icon={<EmptyProjectsIcon />}
        title={messages.getStartedTitle}
        paragraph={messages.getStartedParagraph}
      />
    </div>
  );
}
