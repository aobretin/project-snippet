import { useMemo } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { useForm } from 'react-hook-form';

import { ClassificationProfile, ClassificationSet } from 'api-gen/api';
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

import { messages } from './messages';
import { useNavigate } from 'react-router';
import FormFileUploader from 'components/form/FormFileUploader/FormFileUploader';
import {
  useCreateClassificationProfile,
  useUpdateClassificationProfile,
} from 'query/classificationProfiles/mutations';

interface CreateclassificationProfileModalProps {
  open: boolean;
  onClose: () => void;
  set?: ClassificationSet;
  profile?: ClassificationProfile;
  hasOnlyUploadedFile?: boolean;
}

interface CreateClassificationProfileRequest {
  name: string;
  description?: string;
  setId?: string;
  classifierPackage?: File;
}

interface ClassificationProfileForm
  extends Omit<CreateClassificationProfileRequest, 'setId' | 'classifierPackage'> {
  set: MultiSelectOption;
  files?: File[];
}

export default function ClassificationProfileModal({
  open,
  set,
  profile,
  onClose,
  hasOnlyUploadedFile = false,
}: CreateclassificationProfileModalProps) {
  const navigate = useNavigate();

  const intl = useIntl();
  const { addNotification } = useNotifications();
  const hasPredefinedSet = !!set;

  const isEdit = !!profile;
  const profileName = profile?.name ?? '';
  const profileDescription = profile?.description ?? '';

  const defaultValues = useMemo(
    () => ({
      name: profileName,
      description: profileDescription,
      set: set ? { key: set.id, label: set.name, value: set.id } : undefined,
    }),
    [set, profileName, profileDescription]
  );

  const form = useForm<ClassificationProfileForm>({
    mode: 'onBlur',
    defaultValues,
  });

  const { reset } = form;

  const { mutate: startCreateClassificationProfile, isPending: isCreatePending } =
    useCreateClassificationProfile();
  const { mutate: startUpdateClassificationProfile, isPending: isUpdatePending } =
    useUpdateClassificationProfile();
  const isPending = isCreatePending || isUpdatePending;

  const { isValid } = form.formState;

  const handleCreateClassificationProfile = (formData: ClassificationProfileForm) => {
    startCreateClassificationProfile(
      {
        file: formData.files?.[0] ?? null,
        config: {
          description: formData.description,
          setId: formData.set.value,
          name: formData.name,
        },
      },
      {
        onSuccess(newProfile) {
          addNotification({
            message: intl.formatMessage(messages.classificationProfileCreateSuccessMessage),
            testId: 'classification-create-notification-success',
            type: NotificationTypes.SUCCESS,
          });

          if (set) {
            onClose();
          } else {
            navigate(newProfile.set.id);
          }
        },
        onError: withFormattedApiError(({ errorMessage }) => {
          addNotification({
            message: `${intl.formatMessage(messages.classificationProfileCreateErrorMessage)}. ${errorMessage}.`,
            type: NotificationTypes.ERROR,
          });
        }),
      }
    );
  };

  const handleUpdateclassificationProfile = (formData: ClassificationProfileForm) => {
    if (!profile) return;
    startUpdateClassificationProfile(
      {
        id: profile.id,
        setId: formData.set.value,
        name: formData.name,
        description: formData.description,
      },
      {
        onSuccess(createdProfile: ClassificationProfile) {
          addNotification({
            message: intl.formatMessage(messages.classificationProfileUpdateSuccessMessage),
            testId: 'classification-update-notification-success',
            type: NotificationTypes.SUCCESS,
          });

          if (set || hasOnlyUploadedFile) {
            onClose();
          } else {
            navigate(createdProfile.set.id);
          }
        },
        onError: withFormattedApiError(({ errorMessage }) => {
          addNotification({
            message: `${intl.formatMessage(messages.classificationProfileUpdateErrorMessage)}. ${errorMessage}.`,
            type: NotificationTypes.ERROR,
          });
        }),
      }
    );
  };

  const handleClose = () => {
    onClose();
    reset(defaultValues);
  };

  return (
    <Dialog
      size="xs"
      title={intl.formatMessage(
        profile ? messages.editProfileTitle : messages.createNewProfileTitle
      )}
      actions={
        <>
          <Button onClick={handleClose} variant="outlined" className="mr-2">
            <FormattedMessage {...messages.cancelButtonText} />
          </Button>
          <Button
            onClick={form.handleSubmit(
              profile ? handleUpdateclassificationProfile : handleCreateClassificationProfile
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
              placeholder={intl.formatMessage(messages.setLabel)}
              name="set"
              // At the moment, we only allow classification profiles to be created from within the set
              options={[].map((g: { name: string; id: string }) => ({
                label: g.name,
                value: g.id,
              }))}
              disabled={hasPredefinedSet}
              required
              rules={{ required: intl.formatMessage(messages.setRequiredError) }}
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
          <section className="flex flex-col gap-2">
            <FormattedMessage {...messages.fileUploadLabel} />
            <FormFileUploader acceptedFiles=".zip" isRequired />
          </section>
        )}
      </FormWrapper>
    </Dialog>
  );
}
