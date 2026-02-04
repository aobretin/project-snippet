import { Link, useNavigate, useParams, useRouteLoaderData } from 'react-router';

import CardHeader from 'components/layout/CardHeader/CardHeader';
import TwoColumnLayout from 'components/layout/TwoColumnLayout';
import Button from 'components/Button/Button';
import { FormattedMessage, useIntl } from 'react-intl';
import { messages } from './messages';
import ProjectDetailsSidebar from './ProjectDetailsSidebar';
import ProjectDetailsBody from './ProjectDetailsBody';
import { EllipsisVerticalIcon } from '@heroicons/react/20/solid';
import { MenuItem } from '@material-tailwind/react';
import { useState } from 'react';
import ConfirmDialog from 'components/Dialog/ConfirmDialog';
import { TrashIcon } from '@heroicons/react/24/outline';
import { useDeleteProject } from 'query/project/mutations';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';
import Menu from 'components/Menu';
import { PROJECT_DETAILS } from 'router/ids';
import { ProjectLoaderReturnType } from 'router/loaders/project';
import { extractRecordsNumber } from '../utils';
import useVariantTwins from 'routes/variantTwins/useVariantTwins';

export default function ProjectDetails() {
  const { projectId } = useParams();
  const intl = useIntl();
  const { data: project } = useRouteLoaderData(PROJECT_DETAILS) as ProjectLoaderReturnType;
  const { variantTwins, totalItems } = useVariantTwins({
    projectId: projectId as string,
  });
  const [isDeleteProjectOpen, setIsDeleteProjectOpen] = useState<boolean>(false);
  const navigate = useNavigate();
  const { addNotification } = useNotifications();

  const { mutate: deleteProject, isPending: isDeleteLoading } = useDeleteProject();

  const recordsSum = extractRecordsNumber(variantTwins);

  const handleDeleteProject = () => {
    deleteProject(
      {
        id: project.id as string,
      },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.projectDeleteSuccess),
            type: NotificationTypes.SUCCESS,
          });

          navigate('/projects');
        },
        onError() {
          addNotification({
            message: intl.formatMessage(messages.projectDeleteError),
            type: NotificationTypes.ERROR,
          });
        },
      }
    );
  };

  return (
    <TwoColumnLayout
      rightContent={<ProjectDetailsBody />}
      leftContent={
        <ProjectDetailsSidebar
          project={project}
          totalVariantTwinsCreated={totalItems}
          recordsSum={recordsSum}
        />
      }
    >
      <CardHeader
        title={project.name}
        chip={{ label: 'Project', color: 'bg-primary-blue-100' }}
        className="!pb-0 !mb-15"
        description={project.description}
        hasBorder={false}
      >
        <Link to={`/projects/${projectId}/jobs/reverse`}>
          <Button variant="outlined">
            <FormattedMessage {...messages.reverseJobLabel} />
          </Button>
        </Link>
        <Link to={`/projects/${projectId}/relink-job`}>
          <Button variant="outlined">
            <FormattedMessage {...messages.relinkJobLabel} />
          </Button>
        </Link>
        <Link to={`/projects/${projectId}/create-job`}>
          <Button>
            <FormattedMessage {...messages.newVariantTwinButtonLabel} />
          </Button>
        </Link>
        <Menu
          handler={
            <Button variant="ghost" isIconButton>
              <EllipsisVerticalIcon className="h-5 w-5" strokeWidth={2} />
            </Button>
          }
        >
          <MenuItem
            onClick={() => {
              navigate('edit');
            }}
          >
            <FormattedMessage {...messages.editMenuText} />
          </MenuItem>

          <MenuItem
            disabled={totalItems > 0}
            onClick={() => {
              setIsDeleteProjectOpen(true);
            }}
          >
            <FormattedMessage {...messages.deleteMenuText} />
          </MenuItem>
        </Menu>
      </CardHeader>

      <ConfirmDialog
        text={intl.formatMessage(messages.deleteModalText)}
        confirmButtonText={intl.formatMessage(messages.deleteButtonLabel)}
        confirmButtonAction={handleDeleteProject}
        confirmButtonIsLoading={isDeleteLoading}
        icon={<TrashIcon className="text-notification-error" />}
        confirmButtonClassName="text-primary-gray-white bg-notification-error hover:bg-secondary-red-400 disabled:bg-secondary-red-400 disabled:text-primary-gray-white"
        onClose={() => setIsDeleteProjectOpen(false)}
        open={isDeleteProjectOpen}
        title={intl.formatMessage(messages.deleteModalTitle)}
      />
    </TwoColumnLayout>
  );
}
