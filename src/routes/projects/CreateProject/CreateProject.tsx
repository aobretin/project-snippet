import { Link, useNavigate, useRouteLoaderData } from 'react-router';
import { FormattedMessage, useIntl } from 'react-intl';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Project } from 'api-gen/api';
import * as yup from 'yup';

import Button from 'components/Button/Button';
import { mapOptionForMetaData, mapOptionsForMetaData } from 'components/form/FormMetaDataSelector';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import PageCard from 'components/layout/PageCard';
import { useNotifications } from 'lib/contexts/notifications';
import { ProjectFormCreate } from 'models/project';
import { NotificationTypes } from 'models/notifications';
import { useGroups } from 'hooks/system/useGroups';
import { useCreateProject, useUpdateProject } from 'query/project/mutations';
import { withFormattedApiError } from 'query/api';
import { PROJECT_DETAILS } from 'router/ids';

import CreateProjectForm from './CreateProjectForm';
import { messages } from './messages';

export default function CreateProject() {
  const intl = useIntl();
  const { data: project } = (useRouteLoaderData(PROJECT_DETAILS) ?? {}) as { data: Project };
  const groups = useGroups();
  const isEdit = !!project;

  const { addNotification } = useNotifications();
  const navigate = useNavigate();
  const { mutate: startCreating, isPending: isLoadingCreateNew } = useCreateProject();
  const { mutate: updateProject, isPending: isLoadingUpdate } = useUpdateProject();

  const form = useForm<ProjectFormCreate>({
    mode: 'onChange',
    defaultValues: {
      name: project?.name ?? '',
      description: project?.description ?? '',
      accessGroups: isEdit
        ? groups.filter((group) => project.accessGroups.includes(group.value))
        : [],
      owner: project?.owner ?? '',
      dataController: project?.dataController
        ? mapOptionForMetaData(project.dataController)
        : undefined,
      recipients: project?.recipients ? mapOptionsForMetaData(project.recipients) : [],
      jurisdictions: project?.jurisdictions ? mapOptionsForMetaData(project.jurisdictions) : [],
      useCases: project?.useCases ? mapOptionsForMetaData(project.useCases) : [],
      tags: project?.tags ? mapOptionsForMetaData(project.tags) : [],
      startDate: project?.startDate ? [project.startDate] : [],
    },
    resolver: yupResolver(
      yup.object().shape({
        name: yup.string().required(intl.formatMessage(messages.nameRequired)),
        accessGroups: yup.array().min(1, intl.formatMessage(messages.accessGroupsError)).required(),
      })
    ),
  });

  const { isValid } = form.formState;

  const handleUpdateProject = (projectValues: ProjectFormCreate) => {
    updateProject(
      {
        ...projectValues,
        id: project.id as string,
        accessGroups: projectValues.accessGroups.map((accessGroup) => accessGroup.value),
        startDate: projectValues.startDate?.[0],
      },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.editSuccessMessage),
            testId: 'project-edit-notification-success',
            type: NotificationTypes.SUCCESS,
          });

          navigate('..');
        },
        onError: withFormattedApiError(({ errorMessage }) => {
          addNotification({
            message: `${intl.formatMessage(messages.networkErrorEdit)}. ${errorMessage}.`,
            type: NotificationTypes.ERROR,
          });
        }),
      }
    );
  };

  const handleCreateProject = (projectValues: ProjectFormCreate) => {
    startCreating(
      {
        name: projectValues.name,
        description: projectValues.description,
        tags: projectValues.tags,
        accessGroups: projectValues.accessGroups.map((accessGroup) => accessGroup.value),
        dataController: projectValues.dataController,
        recipients: projectValues.recipients,
        jurisdictions: projectValues.jurisdictions,
        owner: projectValues.owner,
        useCases: projectValues.useCases,
        startDate: projectValues.startDate?.[0],
      },
      {
        onSuccess(newProject) {
          addNotification({
            message: intl.formatMessage(messages.createSuccessMessage),
            testId: 'project-create-notification-success',
            type: NotificationTypes.SUCCESS,
          });

          navigate(`../${newProject.id}`);
        },
        onError: withFormattedApiError(({ errorMessage }) => {
          addNotification({
            message: `${intl.formatMessage(messages.networkErrorCreate)}. ${errorMessage}.`,
            type: NotificationTypes.ERROR,
          });
        }),
      }
    );
  };

  const isLoading = isLoadingCreateNew || isLoadingUpdate;

  return (
    <PageCard>
      <CardHeader title={intl.formatMessage(isEdit ? messages.titleEdit : messages.title)}>
        <Link to={isEdit ? '..' : '/projects'}>
          <Button variant="outlined">
            <FormattedMessage {...messages.cancelButtonText} />
          </Button>
        </Link>

        <Button
          disabled={!isValid || isLoading}
          isLoading={isLoading}
          onClick={form.handleSubmit(isEdit ? handleUpdateProject : handleCreateProject)}
        >
          <FormattedMessage {...messages[isEdit ? 'saveButtonText' : 'createButtonText']} />
        </Button>
      </CardHeader>

      <CreateProjectForm form={form} isEdit={isEdit} />
    </PageCard>
  );
}
