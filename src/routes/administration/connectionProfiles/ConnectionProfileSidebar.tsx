import { FormattedMessage, useIntl } from 'react-intl';

import Chip from 'components/Chip/Chip';
import { formatDate } from 'components/Datepicker/utils';
import { RowComponent } from 'components/RowComponent/RowComponent';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';
import { extractGroupsValuesAndJoin } from 'lib/system';

import { messages } from './messages';
import { ConnectionProfile } from 'api-gen/api';

type ConnectionProfileSidebarProps = {
  profile: ConnectionProfile;
};

export default function ConnectionProfileSidebar({ profile }: ConnectionProfileSidebarProps) {
  const intl = useIntl();

  return (
    <div>
      <h2 className="mb-5 font-medium">
        <FormattedMessage {...messages.sidebarTitle} />
      </h2>

      <div>
        <RowComponent label={intl.formatMessage(messages.createdLabel)}>
          {profile.created ? formatDate(profile.created) : NO_VALUE_PLACEHOLDER}
        </RowComponent>

        <RowComponent label={intl.formatMessage(messages.groupsLabel)}>
          {extractGroupsValuesAndJoin(profile.accessGroups)}
        </RowComponent>

        <RowComponent label={intl.formatMessage(messages.sourceType)}>
          {intl.formatMessage(messages[profile.type])}
        </RowComponent>

        <RowComponent label={intl.formatMessage(messages.tagsLabel)} isTruncated={false}>
          {profile.tags?.length
            ? profile.tags.map((tag) => (
                <Chip variant="outlined" className="mr-1 mb-1" key={tag._id} value={tag.value} />
              ))
            : NO_VALUE_PLACEHOLDER}
        </RowComponent>
      </div>
    </div>
  );
}
