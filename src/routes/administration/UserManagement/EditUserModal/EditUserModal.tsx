import { FormattedMessage, useIntl } from 'react-intl';
import { useForm } from 'react-hook-form';
import { RoleRepresentation, User } from 'api-gen';

import Button from 'components/Button/Button';
import Dialog from 'components/Dialog/Dialog';
import FormInput from 'components/form/FormInput';
import FormPickerDropdown from 'components/form/FormPickerDropdown';
import FormWrapper from 'components/form/FormWrapper';
import { useGroups } from 'hooks/system/useGroups';
import { useNotifications } from 'lib/contexts/notifications';
import { makeGroupOptions, makeRoleOptions } from 'lib/system';
import { NotificationTypes } from 'models/notifications';
import { useSetUserGroups, useSetUserRoles } from 'query/users/mutations';

import useRoles from '../../RolesAndPermissions/useRoles';
import { messages } from './messages';

interface AddEditTagModalProps {
  onClose?: () => void;
  editUser?: User | null;
}

type EditUserFormValues = Pick<User, 'username' | 'groups' | 'roles'>;

export default function EditUserModal({ onClose, editUser }: AddEditTagModalProps) {
  const intl = useIntl();
  const { addNotification } = useNotifications();

  const { roles } = useRoles({});
  const groups = useGroups();
  const roleOptions = makeRoleOptions(roles);

  const { mutate: setUserRoles, isPending: isLoadingSetUserRoles } = useSetUserRoles();
  const { mutate: setUserGroups, isPending: isLoadingSetUserGroups } = useSetUserGroups();

  const form = useForm<EditUserFormValues>({
    mode: 'onChange',
    defaultValues: {
      username: editUser?.username ?? '',
      groups: makeGroupOptions(editUser?.groups),
      roles: makeRoleOptions(editUser?.roles),
    },
  });

  const { isValid } = form.formState;

  const handleSave = (data: User) => {
    const roleIdArray = Array.isArray(data.roles)
      ? data.roles.map((role: RoleRepresentation) => role.id)
      : [];
    const groupArray = Array.isArray(data.groups)
      ? data.groups.map((group: { value: string }) => group.value)
      : [];

    const setUserRolesPromise = new Promise<void>((resolve, reject) => {
      setUserRoles(
        { userId: editUser?.id, roleIds: roleIdArray },
        {
          onSuccess: resolve,
          onError: (error: Error) => reject(error),
        }
      );
    });

    const setUserGroupsPromise = new Promise<void>((resolve, reject) => {
      setUserGroups(
        { userId: editUser?.id, groups: groupArray },
        {
          onSuccess: resolve,
          onError: (error: Error) => reject(error),
        }
      );
    });

    Promise.all([setUserRolesPromise, setUserGroupsPromise])
      .then(() => {
        addNotification({
          message: intl.formatMessage(messages.editSuccessMessage),
          type: NotificationTypes.SUCCESS,
        });
        onClose?.();
      })
      .catch((error) => {
        const errorMessage = error.message || intl.formatMessage(messages.networkErrorEdit);
        addNotification({
          message: `${intl.formatMessage(messages.networkErrorEdit)}. ${errorMessage}.`,
          type: NotificationTypes.ERROR,
        });
      });
  };

  const actions = (
    <div className="flex gap-2">
      <Button variant="outlined" onClick={onClose}>
        <FormattedMessage {...messages.cancelBtnText} />
      </Button>
      <Button
        disabled={!isValid || isLoadingSetUserRoles || isLoadingSetUserGroups}
        isLoading={isLoadingSetUserRoles || isLoadingSetUserGroups}
        onClick={form.handleSubmit(handleSave)}
      >
        <FormattedMessage {...messages.saveBtnText} />
      </Button>
    </div>
  );

  return (
    <Dialog
      title={intl.formatMessage(messages.editUserRoleTitle)}
      actions={actions}
      open={true}
      onClose={onClose}
      size="xs"
    >
      <FormWrapper form={form}>
        <FormInput label={intl.formatMessage(messages.userNameLabel)} name="username" disabled />
        <FormPickerDropdown
          placeholder={intl.formatMessage(messages.groupsLabel)}
          name="groups"
          options={groups}
          isMulti
          disableCreate
        />
        <FormPickerDropdown
          placeholder={intl.formatMessage(messages.rolesLabel)}
          name="roles"
          options={roleOptions}
          isMulti
          disableCreate
        />
      </FormWrapper>
    </Dialog>
  );
}
