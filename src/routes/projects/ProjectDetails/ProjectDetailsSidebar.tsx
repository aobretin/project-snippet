import { FormattedMessage, useIntl } from 'react-intl';
import { Project } from 'api-gen';

import Chip from 'components/Chip/Chip';
import { formatDate } from 'components/Datepicker/utils';
import { RowComponent } from 'components/RowComponent/RowComponent';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';
import { extractMetaDataValuesAndJoin } from 'lib/metaData';
import { extractGroupsValuesAndJoin } from 'lib/system';

import { messages } from './messages';

export default function ProjectDetailsSidebar({
  project,
  totalVariantTwinsCreated,
  recordsSum,
}: {
  project: Omit<Project, 'dataSources'>;
  totalVariantTwinsCreated: number;
  recordsSum: number;
}) {
  const intl = useIntl();

  return (
    <div>
      <h2 className="mb-5 font-medium">
        <FormattedMessage {...messages.sidebarTitle} />
      </h2>

      <div className="border-b border-primary-gray-50 mb-4 pb-4">
        <RowComponent label={intl.formatMessage(messages.variantTwinsCreateLabel)}>
          <Chip value={totalVariantTwinsCreated} className="bg-secondary-green-50" />
        </RowComponent>

        <RowComponent label={intl.formatMessage(messages.variantTwinsRelinkedLabel)}>
          <Chip value="0" className="bg-secondary-yellow-50" />
        </RowComponent>

        <RowComponent label={intl.formatMessage(messages.recordsProcessedLabel)} className="!mb-0">
          <Chip value={recordsSum} className="bg-secondary-purple-50" />
        </RowComponent>
      </div>

      <div>
        <RowComponent label={intl.formatMessage(messages.startDateLabel)}>
          {project.startDate ? formatDate(project.startDate) : NO_VALUE_PLACEHOLDER}
        </RowComponent>

        <RowComponent label={intl.formatMessage(messages.ownerLabel)}>
          {project.owner || NO_VALUE_PLACEHOLDER}
        </RowComponent>

        <RowComponent label={intl.formatMessage(messages.groupsLabel)}>
          {extractGroupsValuesAndJoin(project.accessGroups)}
        </RowComponent>

        <RowComponent label={intl.formatMessage(messages.recipientLabel)}>
          {extractMetaDataValuesAndJoin(project.recipients)}
        </RowComponent>

        <RowComponent label={intl.formatMessage(messages.jurisdictionLabel)}>
          {extractMetaDataValuesAndJoin(project.jurisdictions)}
        </RowComponent>

        <RowComponent label={intl.formatMessage(messages.useCaseLabel)}>
          {extractMetaDataValuesAndJoin(project.useCases)}
        </RowComponent>

        <RowComponent label={intl.formatMessage(messages.dataControllerLabel)}>
          {project.dataController?.value ?? NO_VALUE_PLACEHOLDER}
        </RowComponent>

        <RowComponent label={intl.formatMessage(messages.tagsLabel)} isTruncated={false}>
          {project.tags?.length
            ? project.tags.map((tag) => (
                <Chip variant="outlined" className="mr-1 mb-1" key={tag._id} value={tag.value} />
              ))
            : NO_VALUE_PLACEHOLDER}
        </RowComponent>
      </div>
    </div>
  );
}
