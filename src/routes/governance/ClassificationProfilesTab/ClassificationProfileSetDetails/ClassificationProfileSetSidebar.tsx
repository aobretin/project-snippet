import { FormattedMessage, useIntl } from 'react-intl';
import { ClassificatinSet } from 'api-gen';

import Chip from 'components/Chip/Chip';
import { formatDate } from 'components/Datepicker/utils';
import { RowComponent } from 'components/RowComponent/RowComponent';
import TruncatedText from 'components/TruncatedText/TruncatedText';

import { messages } from './messages';

export default function ClassificationProfileSetSidebar({
  classificationProfileSet,
}: {
  classificationProfileSet: ClassificatinSet;
}) {
  const intl = useIntl();
  const { description, created, profilesCount } = classificationProfileSet;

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
          {created && formatDate(created)}
        </RowComponent>
        <RowComponent label={intl.formatMessage(messages.profiles)}>
          <Chip value={profilesCount} className="bg-primary-blue-100" />
        </RowComponent>
      </div>
    </div>
  );
}
