import { useState } from 'react';
import { Link, useNavigate, useRouteLoaderData } from 'react-router';
import { useForm } from 'react-hook-form';
import { FormattedMessage, useIntl } from 'react-intl';
import { yupResolver } from '@hookform/resolvers/yup';
import { ExclamationTriangleIcon } from '@heroicons/react/20/solid';
import { TrashIcon } from '@heroicons/react/24/outline';
import { Tooltip } from '@material-tailwind/react';
import clsx from 'clsx';
import * as yup from 'yup';
import { DataEmbassyPermission, RoleInformation } from 'api-gen/api';

import Button from 'components/Button/Button';
import ConfirmDialog from 'components/Dialog/ConfirmDialog';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import PageCard from 'components/layout/PageCard';
import { useNotifications } from 'lib/contexts/notifications';
import { castArrayToSet, castSetToArray } from 'lib/metaData';
import { NotificationTypes } from 'models/notifications';
import { AddEditRoleFormType } from 'models/role';
import { withFormattedApiError } from 'query/api';
import { useCreateRole, useDeleteRole, useUpdateRole } from 'query/roles/mutations';
import { ROLES_AND_PERMISSIONS } from 'router/ids';

import AddEditRoleForm from './AddEditRoleForm';
import { messages } from './messages';

export default function AddEditRole() {
  const intl = useIntl();
  const { data: roleInformation } = (useRouteLoaderData(ROLES_AND_PERMISSIONS) ?? {}) as {
    data: RoleInformation;
  };
  const isEdit = !!roleInformation;
  const roleData = roleInformation?.role;

  const { addNotification } = useNotifications();
  const navigate = useNavigate();
  const { mutate: startCreating, isPending: isLoadingCreateNew } = useCreateRole();
  const { mutate: updateRole, isPending: isLoadingUpdate } = useUpdateRole();
  const { mutate: startDeleteRole, isPending: isDeletingRole } = useDeleteRole();

  const [hasDeleteConfirmation, setHasDeleteConfirmation] = useState<boolean>(false);
  const [hasConfirmWarningModal, setHasConformWarningModal] = useState<boolean>(false);

  const form = useForm<AddEditRoleFormType>({
    mode: 'onChange',
    defaultValues: {
      name: roleData?.name ?? '',
      description: roleData?.description ?? '',
      permissions: roleInformation ? castSetToArray(roleInformation?.permissions) : [],
    },
    resolver: yupResolver(
      yup.object().shape({
        name: yup.string().required(intl.formatMessage(messages.nameRequired)),
        permissions: yup.array().required(),
      })
    ),
  });

  const { isValid } = form.formState;

  const deleteDisabled = castSetToArray(roleInformation?.permissions)?.includes(
    DataEmbassyPermission.Admin
  );

  const handleDeleteRole = () => {
    startDeleteRole(
      { id: roleData.id as string },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.roleDeleteSuccess),
            type: NotificationTypes.SUCCESS,
          });

          navigate('./roles-and-permissions');
        },
        onError() {
          addNotification({
            message: intl.formatMessage(messages.roleDeleteError),
            type: NotificationTypes.ERROR,
          });
        },
      }
    );
  };

  const handleUpdateRole = (roleValues: AddEditRoleFormType) => {
    if (
      !hasConfirmWarningModal &&
      castSetToArray(roleInformation?.permissions).includes(DataEmbassyPermission.Admin) &&
      !roleValues.permissions.includes(DataEmbassyPermission.Admin)
    ) {
      setHasConformWarningModal(true);
      return;
    }

    updateRole(
      {
        roleID: roleData.id as string,
        description: roleValues.description,
        permissions: castArrayToSet(roleValues.permissions) as Set<DataEmbassyPermission>,
      },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.editSuccessMessage),
            testId: 'role-edit-notification-success',
            type: NotificationTypes.SUCCESS,
          });

          navigate('./roles-and-permissions');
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

  const handleCreateRole = (roleValues: AddEditRoleFormType) => {
    startCreating(
      {
        roleName: roleValues.name,
        description: roleValues.description,
        permissions: castArrayToSet(roleValues.permissions) as Set<DataEmbassyPermission>,
      },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.createSuccessMessage),
            testId: 'rule-create-notification-success',
            type: NotificationTypes.SUCCESS,
          });

          navigate('./roles-and-permissions');
        },
        onError: withFormattedApiError(({ errorMessage }) => {
          addNotification({
            message: `${intl.formatMessage(messages.networkError)}. ${errorMessage}.`,
            type: NotificationTypes.ERROR,
          });
        }),
      }
    );
  };

  const isLoading = isLoadingCreateNew || isLoadingUpdate;

  return (
    <PageCard>
      <CardHeader
        title={intl.formatMessage(isEdit ? messages.editRoleTitle : messages.addRoleTitle)}
      >
        <Link to="./roles-and-permissions">
          <Button variant="outlined">
            <FormattedMessage {...messages.cancelButtonText} />
          </Button>
        </Link>

        <Button
          disabled={!isValid || isLoading}
          isLoading={isLoading}
          onClick={form.handleSubmit(isEdit ? handleUpdateRole : handleCreateRole)}
        >
          <FormattedMessage {...messages.saveButtonText} />
        </Button>

        {isEdit && (
          <Tooltip
            content={intl.formatMessage(messages.deleteRoleDisabled)}
            className={clsx(
              { hidden: !deleteDisabled },
              'border border-blue-gray-50 bg-white px-4 py-3 shadow-xl shadow-black/10 text-black max-w-xl overflow-x-auto z-[99999]'
            )}
            placement="bottom-end"
          >
            <span>
              <Button
                disabled={isLoading || deleteDisabled || isDeletingRole}
                isLoading={isDeletingRole}
                variant="ghost"
                onClick={() => setHasDeleteConfirmation(true)}
                className="p-0"
                isIconButton
              >
                <TrashIcon className="text-primary-gray-300 h-5 w-5" />
              </Button>
            </span>
          </Tooltip>
        )}
      </CardHeader>

      <AddEditRoleForm form={form} isEdit={isEdit} />

      <ConfirmDialog
        text={intl.formatMessage(messages.deleteModalText)}
        confirmButtonText={intl.formatMessage(messages.deleteButtonLabel)}
        confirmButtonAction={handleDeleteRole}
        confirmButtonIsLoading={isDeletingRole}
        icon={<TrashIcon className="text-notification-error" />}
        confirmButtonClassName="text-primary-gray-white bg-notification-error hover:bg-secondary-red-400 disabled:bg-secondary-red-400 disabled:text-primary-gray-white"
        onClose={() => setHasDeleteConfirmation(false)}
        open={!!hasDeleteConfirmation}
        title={intl.formatMessage(messages.deleteModalTitle)}
        hasConfirm={false}
      />

      <ConfirmDialog
        text={intl.formatMessage(messages.removePermissionWarning)}
        confirmButtonText={intl.formatMessage(messages.removePermission)}
        confirmButtonAction={() => {
          handleUpdateRole(form.getValues());
        }}
        confirmButtonIsLoading={isLoadingUpdate}
        icon={<ExclamationTriangleIcon className="text-notification-warning" />}
        confirmButtonClassName="text-primary-gray-white bg-notification-warning hover:bg-secondary-yellow-400 disabled:bg-secondary-yellow-400 disabled:text-primary-gray-white"
        onClose={() => setHasConformWarningModal(false)}
        open={!!hasConfirmWarningModal}
        title={intl.formatMessage(messages.removeAdmin)}
        hasConfirm={false}
      />
    </PageCard>
  );
}
