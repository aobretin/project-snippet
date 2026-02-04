import { useNavigate, useRouteLoaderData } from 'react-router';
import { FormattedMessage, useIntl } from 'react-intl';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { DetectionGroup, ProtectionRuleSet } from 'api-gen';
import * as yup from 'yup';

import Button from 'components/Button/Button';
import Dialog from 'components/Dialog/Dialog';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';
import { DetectionGroupFormCreate } from 'models/detectionGroup';
import { withFormattedApiError } from 'query/api';
import {
  useCreateDetectionGroup,
  useUpdateDetectionGroup,
} from 'query/detectionProfileGroups/mutations';
import { useGetDetectionGroupByIdQuery } from 'query/detectionProfileGroups/queries';
import { DETECTION_RULE_GROUP_DETAILS } from 'router/ids';

import CreateDetectionProfileGroupForm from './CreateDetectionProfileGroupForm';
import { messages } from './messages';

interface CreateProfileGroupProps {
  onClose?: () => void;
}
export default function CreateEditDetectionProfileGroupModal({ onClose }: CreateProfileGroupProps) {
  const intl = useIntl();
  const navigate = useNavigate();
  const { addNotification } = useNotifications();
  const { data: { id: detectionGroupId } = {} } = (useRouteLoaderData(
    DETECTION_RULE_GROUP_DETAILS
  ) ?? {}) as {
    data: DetectionGroup;
  };
  const { data: detectionGroupResponse } = useGetDetectionGroupByIdQuery(
    detectionGroupId as string
  );
  const { mutate: createDetectionGroup, isPending: isLoadingCreateDetectionGroup } =
    useCreateDetectionGroup();
  const { mutate: editDetectionGroup, isPending: isLoadingEditDetectionGroup } =
    useUpdateDetectionGroup();

  const detectionGroup = detectionGroupResponse?.data;
  const isEdit = !!detectionGroup;

  const form = useForm<DetectionGroupFormCreate>({
    mode: 'onChange',
    defaultValues: {
      name: detectionGroup?.name ?? '',
      description: detectionGroup?.description ?? '',
      id: detectionGroup?.id,
    },
    resolver: yupResolver(
      yup.object().shape({
        name: yup.string().required(intl.formatMessage(messages.nameRequired)),
      })
    ),
  });

  const { isValid } = form.formState;

  const handleCreateDetectionGroup = (detectionGroupValues: DetectionGroupFormCreate) => {
    createDetectionGroup(
      {
        name: detectionGroupValues.name,
        description: detectionGroupValues.description,
      } as DetectionGroup,
      {
        onSuccess(newDetectionGroup: DetectionGroup) {
          addNotification({
            message: intl.formatMessage(messages.createSuccessMessage),
            testId: 'detection-profile-group-create-notification-success',
            type: NotificationTypes.SUCCESS,
          });

          navigate(`${newDetectionGroup.id}`);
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

  const handleEditDetectionGroup = (detectionGroupValues: DetectionGroupFormCreate) => {
    editDetectionGroup(
      {
        id: detectionGroupValues.id,
        name: detectionGroupValues.name,
        description: detectionGroupValues.description,
      } as ProtectionRuleSet,
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.editSuccessMessage),
            testId: 'detection-group-edit-notification-success',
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
        disabled={!isValid || isLoadingCreateDetectionGroup || isLoadingEditDetectionGroup}
        isLoading={isLoadingCreateDetectionGroup || isLoadingEditDetectionGroup}
        onClick={
          isEdit
            ? form.handleSubmit(handleEditDetectionGroup)
            : form.handleSubmit(handleCreateDetectionGroup)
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
      <div className="text-minor p-1">{<CreateDetectionProfileGroupForm form={form} />}</div>
    </Dialog>
  );
}
