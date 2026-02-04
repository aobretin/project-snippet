import { RowComponent } from 'components/RowComponent/RowComponent';
import { FormattedMessage, useIntl } from 'react-intl';

import { messages } from './messages';
import { DetectionProfile, DetectionProfileApprovalStatus } from 'api-gen/api';
import Chip from 'components/Chip/Chip';
import Body1 from 'components/Text/Body1';
import clsx from 'clsx';
import { formatDate } from 'components/Datepicker/utils';

type DetectionProfileDetailsSidebarProps = {
  profile: DetectionProfile;
};

export default function DetectionProfileDetailsSidebar({
  profile,
}: DetectionProfileDetailsSidebarProps) {
  const intl = useIntl();

  const isApproved = profile.approvalStatus === DetectionProfileApprovalStatus.Approved;

  return (
    <div>
      <div className="flex flex-col gap-3 my-3">
        <h2 className="mb-2 font-medium">
          <FormattedMessage {...messages.sidebarTitle} />
        </h2>
        <Chip
          value={intl.formatMessage(isApproved ? messages.approved : messages.notApproved)}
          className={clsx('w-1/3 text-center p-1', { ' bg-secondary-green-50': isApproved })}
        />
        <Body1>
          <FormattedMessage {...messages.sidebarExplainer} />
        </Body1>
      </div>
      <hr className="my-6" />
      <div>
        <RowComponent label={intl.formatMessage(messages.profileId)}>
          <Chip value={profile.id} className="bg-primary-blue-100" />
        </RowComponent>

        <RowComponent label={intl.formatMessage(messages.group)}>{profile.group.name}</RowComponent>

        <RowComponent label={intl.formatMessage(messages.created)}>
          {formatDate(profile.created)}
        </RowComponent>
      </div>
    </div>
  );
}
