import H3 from 'components/Text/H3';
import { FormattedMessage, useIntl } from 'react-intl';
import { Link } from 'react-router';
import { ProjectInfo } from './ProjectInfo';
import { messages } from './messages';
import { ProjectLoaderReturnType } from 'router/loaders/project';
import Chip from 'components/Chip/Chip';
import { extractGroupsValuesAndJoin } from 'lib/system';
import { extractMetaDataValuesAndJoin } from 'lib/metaData';
import { formatDate } from 'components/Datepicker/utils';
import TruncatedText from 'components/TruncatedText/TruncatedText';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';

export function AboutProject({ project }: { project: ProjectLoaderReturnType['data'] }) {
  const intl = useIntl();

  return (
    <>
      <H3>
        <FormattedMessage {...messages.about} />
      </H3>
      <div className="py-4">
        <Link to={`/projects/${project.id}`}>
          <span className="text-title-4 leading-5 text-primary-blue-700">
            <TruncatedText text={project.name} />
          </span>
        </Link>
        <p className="text-title-4 leading-5 mt-1 overflow-hidden">{project.description}</p>
      </div>
      <div className="flex flex-col gap-3">
        <ProjectInfo
          label={intl.formatMessage(messages.startDateLabel)}
          value={project.startDate ? formatDate(project.startDate) : NO_VALUE_PLACEHOLDER}
        />
        <ProjectInfo
          label={intl.formatMessage(messages.ownerLabel)}
          value={project.owner || NO_VALUE_PLACEHOLDER}
        />
        <ProjectInfo
          label={intl.formatMessage(messages.groupsLabel)}
          value={extractGroupsValuesAndJoin(project.accessGroups)}
        />
        <ProjectInfo
          label={intl.formatMessage(messages.recipientLabel)}
          value={extractMetaDataValuesAndJoin(project.recipients)}
        />
        <ProjectInfo
          label={intl.formatMessage(messages.jurisdictionLabel)}
          value={extractMetaDataValuesAndJoin(project.jurisdictions)}
        />
        <ProjectInfo
          label={intl.formatMessage(messages.useCaseLabel)}
          value={extractMetaDataValuesAndJoin(project.useCases)}
        />
        <ProjectInfo
          label={intl.formatMessage(messages.dataControllerLabel)}
          value={project.dataController?.value}
        />
        <ProjectInfo
          label={intl.formatMessage(messages.tagsLabel)}
          value={
            Array.isArray(project.tags) && project.tags.length > 0 ? (
              <div className="flex flex-row flex-wrap gap-1">
                {project.tags?.map((t) => <Chip key={t._id} value={t.value} />)}
              </div>
            ) : undefined
          }
        />
      </div>
    </>
  );
}
