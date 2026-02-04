import EmptyResults from 'components/EmptyResults/EmptyResults';
import EmptyProjectsIcon from 'components/Icons/EmptyProjects';

import { messages } from './messages';

export default function EmptyTags({ hasActiveFilters }: { hasActiveFilters: boolean }) {
  return (
    <div className="h-full pb-32">
      {hasActiveFilters ? (
        <EmptyResults
          title={messages.getStartedTitleFiltersActive}
          paragraph={messages.getStartedParagraphFiltersActive}
        />
      ) : (
        <EmptyResults
          icon={<EmptyProjectsIcon />}
          title={messages.getStartedTitle}
          paragraph={messages.getStartedParagraph}
        />
      )}
    </div>
  );
}
