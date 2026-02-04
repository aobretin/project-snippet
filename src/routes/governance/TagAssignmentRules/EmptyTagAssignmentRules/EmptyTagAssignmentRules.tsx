import { Link } from 'react-router';
import { FormattedMessage } from 'react-intl';

import Button from 'components/Button/Button';
import EmptyResults from 'components/EmptyResults/EmptyResults';
import EmptyProjectsIcon from 'components/Icons/EmptyProjects';

import { messages } from './messages';

export default function EmptyTagAssignmentRules({
  hasActiveFilters,
}: {
  hasActiveFilters: boolean;
}) {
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
          actions={
            <Link className="mt-4" to="add">
              <Button variant="outlined">
                <FormattedMessage {...messages.createTagAssignmentRulesText} />
              </Button>
            </Link>
          }
        />
      )}
    </div>
  );
}
