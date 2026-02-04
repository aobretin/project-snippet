import { FormattedMessage, useIntl } from 'react-intl';

import { formatDate } from 'components/Datepicker/utils';
import { RowComponent } from 'components/RowComponent/RowComponent';
import TruncatedText from 'components/TruncatedText/TruncatedText';

import { messages } from './messages';
import { DetectionGroup } from 'api-gen/api';

export default function ViewDetectionProfileGroupDetailsSidebar({
  group,
}: {
  group: DetectionGroup;
}) {
  const intl = useIntl();
  const { profilesCount, description, created } = group;

  return (
    <div>
      <h2 className="mb-5 font-medium">
        <FormattedMessage {...messages.about} />
      </h2>

      <div className="border-b border-primary-gray-50 mb-6">
        <div className="overflow-hidden mb-6">
          <TruncatedText text={description} multiLine={4} />
        </div>
      </div>

      <div>
        <RowComponent label={intl.formatMessage(messages.created)}>
          {formatDate(created)}
        </RowComponent>

        <RowComponent label={intl.formatMessage(messages.profiles)}>{profilesCount}</RowComponent>
      </div>
    </div>
  );
}
