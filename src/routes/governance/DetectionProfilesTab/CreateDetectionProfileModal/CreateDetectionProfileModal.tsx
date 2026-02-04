import { useEffect, useMemo } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { useForm } from 'react-hook-form';

import { DetectionGroup, DetectionProfile } from 'api-gen/api';
import Button from 'components/Button/Button';
import Dialog from 'components/Dialog/Dialog';
import FormInput from 'components/form/FormInput';
import FormPickerDropdown, { MultiSelectOption } from 'components/form/FormPickerDropdown';
import FormTextarea from 'components/form/FormTextarea';
import FormWrapper from 'components/form/FormWrapper';
import { MAX_INPUT_NAME_LENGTH } from 'lib/constants';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';
import { withFormattedApiError } from 'query/api';
import {
  useCreateDetectionProfile,
  useUpdateDetectionProfile,
} from 'query/detectionProfiles/mutations';
import { useGetDetectionGroups } from 'query/detectionProfileGroups/queries';

import { messages } from './messages';
import { useNavigate } from 'react-router';
import FormFileUploader from 'components/form/FormFileUploader/FormFileUploader';

interface CreateDetectionProfileModalProps {
  open: boolean;
  onClose: () => void;
  group?: DetectionGroup;
  profile?: DetectionProfile;
  hasOnlyUploadedFile?: boolean;
}

interface CreateDetectionProfileRequest {
  annotationsFile?: File;
  description?: string;
  groupId?: string;
  name: string;
}

interface CreateDetectionProfileForm
  extends Omit<CreateDetectionProfileRequest, 'groupId' | 'annotationsFile'> {
  group: MultiSelectOption;
  files?: File[];
}

export default function CreateDetectionProfileModal({
  open,
  group,
  profile,
  onClose,
  hasOnlyUploadedFile = false,
}: CreateDetectionProfileModalProps) {
  const { data: groups, isLoading } = useGetDetectionGroups({});
  const navigate = useNavigate();
  const detectionGroups = groups?.data || [];

  const intl = useIntl();
  const { addNotification } = useNotifications();
  const hasPredefinedGroup = !!group;

  const isEdit = !!profile;
  const profileName = profile?.name ?? '';
  const profileDescription = profile?.description ?? '';

  const defaultValues = useMemo(
    () => ({
      name: profileName,
      description: profileDescription,
      group: group ? { key: group.id, label: group.name, value: group.id } : undefined,
    }),
    [group, profileName, profileDescription]
  );

  const form = useForm<CreateDetectionProfileForm>({
    mode: 'all',
    defaultValues,
  });

  const { reset } = form;
  useEffect(() => {
    if (!open) reset(defaultValues);
  }, [open, reset, defaultValues]);

  const { mutate: startCreateDetectionProfile, isPending: isCreatePending } =
    useCreateDetectionProfile();
  const { mutate: startUpdateDetectionProfile, isPending: isUpdatePending } =
    useUpdateDetectionProfile();
  const isPending = isCreatePending || isUpdatePending;

  if (isLoading) {
    return null;
  }

  const { isValid } = form.formState;

  const handleCreateDetectionProfile = (formData: CreateDetectionProfileForm) => {
    startCreateDetectionProfile(
      {
        annotationsFile: formData.files?.[0]
          ? new Blob([formData.files?.[0] as BlobPart])
          : undefined,
        description: formData.description,
        groupId: formData.group.value,
        name: formData.name,
      },
      {
        onSuccess(createdProfile: DetectionProfile) {
          addNotification({
            message: intl.formatMessage(messages.detectionProfileCreateSuccessMessage),
            testId: 'detection-create-notification-success',
            type: NotificationTypes.SUCCESS,
          });

          if (group) {
            onClose();
          } else {
            navigate(createdProfile.group.id);
          }
        },
        onError: withFormattedApiError(({ errorMessage }) => {
          addNotification({
            message: `${intl.formatMessage(messages.detectionProfileCreateErrorMessage)}. ${errorMessage}.`,
            type: NotificationTypes.ERROR,
          });
        }),
      }
    );
  };

  const handleUpdateDetectionProfile = (formData: CreateDetectionProfileForm) => {
    if (!profile) return;
    startUpdateDetectionProfile(
      {
        id: profile.id,
        groupId: formData.group.value,
        name: formData.name,
        description: formData.description,
        annotationsFile: formData.files?.[0]
          ? new Blob([formData.files?.[0] as BlobPart])
          : undefined,
      },
      {
        onSuccess(createdProfile: DetectionProfile) {
          addNotification({
            message: intl.formatMessage(messages.detectionProfileUpdateSuccessMessage),
            testId: 'detection-update-notification-success',
            type: NotificationTypes.SUCCESS,
          });

          if (group || hasOnlyUploadedFile) {
            onClose();
          } else {
            navigate(createdProfile.group.id);
          }
        },
        onError: withFormattedApiError(({ errorMessage }) => {
          addNotification({
            message: `${intl.formatMessage(messages.detectionProfileUpdateErrorMessage)}. ${errorMessage}.`,
            type: NotificationTypes.ERROR,
          });
        }),
      }
    );
  };

  return (
    <Dialog
      size="xs"
      title={intl.formatMessage(
        profile ? messages.editProfileTitle : messages.createNewProfileTitle
      )}
      actions={
        <>
          <Button onClick={onClose} variant="outlined" className="mr-2">
            <FormattedMessage {...messages.cancelButtonText} />
          </Button>
          <Button
            onClick={form.handleSubmit(
              profile ? handleUpdateDetectionProfile : handleCreateDetectionProfile
            )}
            disabled={!isValid || isPending}
          >
            <FormattedMessage
              {...(profile ? messages.saveButtonText : messages.createButtonText)}
            />
          </Button>
        </>
      }
      onClose={onClose}
      open={open}
    >
      <FormWrapper form={form}>
        {!hasOnlyUploadedFile && (
          <>
            <FormPickerDropdown
              placeholder={intl.formatMessage(messages.groupLabel)}
              name="group"
              options={(detectionGroups ?? []).map((g) => ({
                label: g.name,
                value: g.id,
              }))}
              disabled={hasPredefinedGroup}
              required
              rules={{ required: intl.formatMessage(messages.groupRequiredError) }}
              disableCreate
            />
            <FormInput
              label={intl.formatMessage(messages.nameLabel)}
              name="name"
              required
              maxLength={MAX_INPUT_NAME_LENGTH}
              rules={{ required: intl.formatMessage(messages.nameRequiredError) }}
            />
            <FormTextarea
              label={intl.formatMessage(messages.descriptionLabel)}
              name="description"
              maxLength={140}
            />
          </>
        )}
        {(!isEdit || hasOnlyUploadedFile) && (
          <FormFileUploader acceptedFiles=".json" isRequired={hasOnlyUploadedFile} />
        )}
      </FormWrapper>
    </Dialog>
  );
}
