import Button from 'components/Button/Button';
import { Link } from 'react-router';
import { FormattedMessage } from 'react-intl';

import EmptyProjectsIcon from 'components/Icons/EmptyProjects';
import { messages } from './messages';
import EmptyResults from 'components/EmptyResults/EmptyResults';

export default function EmptyProjects() {
  return (
    <EmptyResults
      icon={<EmptyProjectsIcon />}
      title={messages.getStartedTitle}
      paragraph={messages.getStartedParagraph}
      actions={
        <Link className="mt-4" to="create">
          <Button variant="outlined">
            <FormattedMessage {...messages.createFirstProjectButtonText} />
          </Button>
        </Link>
      }
    />
  );
}
