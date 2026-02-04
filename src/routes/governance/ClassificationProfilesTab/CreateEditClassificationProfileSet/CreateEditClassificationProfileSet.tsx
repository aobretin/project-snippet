import { useNavigate, useRouteLoaderData } from 'react-router';
import { FormattedMessage, useIntl } from 'react-intl';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { ClassificationProfileSet } from 'api-gen';
import * as yup from 'yup';

import Button from 'components/Button/Button';
import Dialog from 'components/Dialog/Dialog';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';
import { ClassificationProfileSetFormCreate } from 'models/classificationProfileSet';
import { withFormattedApiError } from 'query/api';
import {
  useCreateClassificationProfileSet,
  useEditClassificationProfileSet,
} from 'query/classificationProfileSets/mutations';
import { useGetClassificationProfileSetByIdQuery } from 'query/classificationProfileSets/queries';
import { CLASSIFICATION_PROFILE_SET_DETAILS } from 'router/ids';

import CreateEditClassificationProfileSetForm from './CreateEditClassificationProfileSetForm';
import { messages } from './messages';

interface CreateClassificationProfileSetProps {
  onClose?: () => void;
}
export default function CreateEditClassificationProfileSet({
  onClose,
}: CreateClassificationProfileSetProps) {
  const intl = useIntl();
  const navigate = useNavigate();
  const { addNotification } = useNotifications();
  const { data: { id: classificationProfileSetId } = {} } = (useRouteLoaderData(
    CLASSIFICATION_PROFILE_SET_DETAILS
  ) ?? {}) as {
    data: ClassificationProfileSet;
  };
  const { data: classificationProfileSetResponse } = useGetClassificationProfileSetByIdQuery(
    classificationProfileSetId as string
  );
  const {
    mutate: createClassificationProfileSet,
    isPending: isLoadingCreateClassificationProfileSet,
  } = useCreateClassificationProfileSet();
  const { mutate: editClassificationProfileSet, isPending: isLoadingEditClassificationProfileSet } =
    useEditClassificationProfileSet();

  const classificationProfileSet = classificationProfileSetResponse?.data;
  const isEdit = !!classificationProfileSet;

  const form = useForm<ClassificationProfileSetFormCreate>({
    mode: 'onChange',
    defaultValues: {
      name: classificationProfileSet?.name ?? '',
      description: classificationProfileSet?.description ?? '',
      id: classificationProfileSet?.id,
    },
    resolver: yupResolver(
      yup.object().shape({
        name: yup.string().required(intl.formatMessage(messages.nameRequired)),
      })
    ),
  });

  const { isValid } = form.formState;

  const handleCreateClassificationProfileSet = (
    classificationProfileSetValues: ClassificationProfileSetFormCreate
  ) => {
    createClassificationProfileSet(
      {
        name: classificationProfileSetValues.name,
        description: classificationProfileSetValues.description,
      } as ClassificationProfileSet,
      {
        onSuccess(newClassificationProfileSet: ClassificationProfileSet) {
          addNotification({
            message: intl.formatMessage(messages.createSuccessMessage),
            testId: 'classification-profile-set-create-notification-success',
            type: NotificationTypes.SUCCESS,
          });

          navigate(`${newClassificationProfileSet.id}`);
        },
        onError: withFormattedApiError(({ errorMessage }) => {
          addNotification({
            message: `${intl.formatMessage(messages.createNetworkError)}. ${errorMessage}.`,
            type: NotificationTypes.ERROR,
          });
        }),
      }
    );
  };

  const handleEditClassificationProfileSet = (
    classificationProfileSetValues: ClassificationProfileSetFormCreate
  ) => {
    editClassificationProfileSet(
      {
        id: classificationProfileSetValues.id,
        name: classificationProfileSetValues.name,
        description: classificationProfileSetValues.description,
      } as ClassificationProfileSet,
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.editSuccessMessage),
            testId: 'classification-profile-set-edit-notification-success',
            type: NotificationTypes.SUCCESS,
          });
          onClose?.();
        },
        onError: withFormattedApiError(({ errorMessage }) => {
          addNotification({
            message: `${intl.formatMessage(messages.editNetworkError)}. ${errorMessage}.`,
            type: NotificationTypes.ERROR,
          });
        }),
      }
    );
  };

  const actions = (
    <div className="flex gap-2">
      <Button variant="outlined" onClick={onClose}>
        <FormattedMessage {...messages.cancelButtonText} />
      </Button>
      <Button
        disabled={
          !isValid ||
          isLoadingCreateClassificationProfileSet ||
          isLoadingEditClassificationProfileSet
        }
        isLoading={isLoadingCreateClassificationProfileSet || isLoadingEditClassificationProfileSet}
        onClick={
          isEdit
            ? form.handleSubmit(handleEditClassificationProfileSet)
            : form.handleSubmit(handleCreateClassificationProfileSet)
        }
      >
        <FormattedMessage {...messages[isEdit ? 'saveButtonText' : 'createButtonText']} />
      </Button>
    </div>
  );

  return (
    <Dialog
      title={intl.formatMessage(isEdit ? messages.editTitle : messages.createTitle)}
      actions={actions}
      open={true}
      onClose={onClose}
      size={'xs'}
    >
      <div className="text-minor p-1">{<CreateEditClassificationProfileSetForm form={form} />}</div>
    </Dialog>
  );
}
