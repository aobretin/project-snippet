import { FormattedMessage, useIntl } from 'react-intl';
import { useForm } from 'react-hook-form';
import { GroupDetails, User } from 'api-gen/api';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { withFormattedApiError } from 'query/api';
import { useGetAllUsers } from 'query/users/queries';
import { useCreateGroup, useUpdateGroup } from 'query/usersGroups/mutations';

import Button from 'components/Button/Button';
import Dialog from 'components/Dialog/Dialog';
import FormInput from 'components/form/FormInput';
import FormPickerDropdown from 'components/form/FormPickerDropdown';
import FormWrapper from 'components/form/FormWrapper';
import { useNotifications } from 'lib/contexts/notifications';
import { makeUsersOptions } from 'lib/system';
import { NotificationTypes } from 'models/notifications';

import { messages } from './messages';

interface AddEditGroupModalProps {
  onClose?: () => void;
  editGroup?: GroupDetails | null;
}

type GroupFormValues = Pick<GroupDetails, 'name' | 'users'>;

export default function AddEditGroupModal({ onClose, editGroup }: AddEditGroupModalProps) {
  const intl = useIntl();
  const { addNotification } = useNotifications();
  const { data } = useGetAllUsers({});
  const { mutate: createGroup, isPending: isLoadingCreateGroup } = useCreateGroup();
  const { mutate: updateGroup, isPending: isLoadingUpdateGroup } = useUpdateGroup();

  const users = data?.data;
  const userOptions = makeUsersOptions(users);
  const isEdit = !!editGroup;
  const groupName = editGroup?.path.slice(1, editGroup.length);

  const form = useForm<GroupFormValues>({
    mode: 'onChange',
    defaultValues: {
      name: groupName ?? '',
      users: makeUsersOptions(editGroup?.users) ?? '',
    },
    resolver: yupResolver(
      yup.object().shape({
        name: yup.string().required(intl.formatMessage(messages.groupNameRequired)),
      })
    ),
  });

  const { isValid } = form.formState;

  const handleSave = (groupValues: GroupFormValues) => {
    const path = `/${groupValues.name}`;
    const userIds = Array.isArray(groupValues.users)
      ? groupValues.users.map((user: User) => user.id)
      : [];

    const operation = isEdit ? updateGroup : createGroup;
    const params = isEdit ? { id: editGroup?.id, path, userIds } : { path, userIds };
    const successMessage = isEdit ? messages.editSuccessMessage : messages.createSuccessMessage;
    const testId = isEdit ? 'group-edit-notification-success' : 'group-create-notification-success';
    const errorMessageKey = isEdit ? 'networkErrorEdit' : 'networkErrorCreate';

    operation(params, {
      onSuccess: () => {
        addNotification({
          message: intl.formatMessage(successMessage),
          testId,
          type: NotificationTypes.SUCCESS,
        });
        onClose?.();
      },
      onError: withFormattedApiError(({ errorMessage }) => {
        addNotification({
          message: `${intl.formatMessage(messages[errorMessageKey])}. ${errorMessage}.`,
          type: NotificationTypes.ERROR,
        });
      }),
    });
  };

  const actions = (
    <div className="flex gap-2">
      <Button variant="outlined" onClick={onClose}>
        <FormattedMessage {...messages.cancel} />
      </Button>
      <Button
        disabled={!isValid || isLoadingCreateGroup || isLoadingUpdateGroup}
        isLoading={isLoadingCreateGroup || isLoadingUpdateGroup}
        onClick={form.handleSubmit(handleSave)}
      >
        <FormattedMessage {...messages[isEdit ? 'save' : 'create']} />
      </Button>
    </div>
  );

  return (
    <Dialog
      title={intl.formatMessage(isEdit ? messages.editGroupTitle : messages.addGroupTitle)}
      actions={actions}
      open={true}
      onClose={onClose}
      size="xs"
    >
      <FormWrapper form={form}>
        <FormInput label={intl.formatMessage(messages.groupNameLabel)} name="name" required />
        <FormPickerDropdown
          placeholder={intl.formatMessage(messages.usersLabel)}
          name="users"
          options={userOptions}
          isMulti
          disableCreate
        />
      </FormWrapper>
    </Dialog>
  );
}
