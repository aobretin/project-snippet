import { useState } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { SubmitHandler, useFormContext } from 'react-hook-form';
import { useNavigate, useRevalidator } from 'react-router';
import { TrashIcon } from '@heroicons/react/24/outline';
import { EllipsisVerticalIcon } from '@heroicons/react/20/solid';
import { MenuItem, Tooltip } from '@material-tailwind/react';
import clsx from 'clsx';

import { DetectionProfile, DetectionProfileApprovalStatus } from 'api-gen/api';
import Button from 'components/Button/Button';
import ConfirmDialog from 'components/Dialog/ConfirmDialog';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import Menu from 'components/Menu';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';
import {
  useDeleteDetectionProfile,
  useSetDetectionProfileApprovalStatus,
} from 'query/detectionProfiles/mutations';

import { DetectionProfileFormValues } from './ViewDetectionProfileDetails';
import { messages } from './messages';

type DetectionProfileDetailsHeaderProps = {
  isSaveDisabled: boolean;
  onEdit: () => void;
  onSubmit: SubmitHandler<DetectionProfileFormValues>;
  onReset: () => void;
  profile: DetectionProfile;
  isProcessing: boolean;
  isError: boolean;
};

enum ButtonType {
  EDIT = 'edit',
  DELETE = 'delete',
}

export default function DetectionProfileDetailsHeader({
  isSaveDisabled,
  onEdit,
  onSubmit,
  onReset,
  profile,
  isProcessing,
  isError,
}: DetectionProfileDetailsHeaderProps) {
  const intl = useIntl();
  const navigate = useNavigate();
  const { addNotification } = useNotifications();
  const revalidator = useRevalidator();
  const { handleSubmit } = useFormContext<DetectionProfileFormValues>();
  const { id, name, description } = profile;

  const { mutate: startDeleteDetectionProfile, isPending: isLoadingDeleteDetectionProfile } =
    useDeleteDetectionProfile(id);
  const {
    mutate: setDetectionProfileApprovalStatus,
    isPending: isSetDetectionProfileApprovalStatusLoading,
  } = useSetDetectionProfileApprovalStatus();
  const [deleteProfileId, setDeleteProfileId] = useState<string | null>(null);
  const [approvalStatus, setApprovalStatus] = useState(profile.approvalStatus);
  const isApproved = approvalStatus === DetectionProfileApprovalStatus.Approved;
  const statusButton = isApproved ? messages.unapprove : messages.approve;
  const handleDeleteDetectionProfile = () => {
    startDeleteDetectionProfile(
      { id: profile.id },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.profileDeleteSuccess),
            type: NotificationTypes.SUCCESS,
          });
          setDeleteProfileId(null);
          navigate('..');
        },
        onError() {
          addNotification({
            message: intl.formatMessage(messages.profileDeleteError),
            type: NotificationTypes.ERROR,
          });
        },
      }
    );
  };

  const handleApprovalStatusChange = () => {
    setDetectionProfileApprovalStatus(
      {
        id: id as string,
        approvalStatus: isApproved
          ? DetectionProfileApprovalStatus.Unapproved
          : DetectionProfileApprovalStatus.Approved,
      },
      {
        onSuccess() {
          setApprovalStatus(
            isApproved
              ? DetectionProfileApprovalStatus.Unapproved
              : DetectionProfileApprovalStatus.Approved
          );
          addNotification({
            message: intl.formatMessage(messages.approvalStatusChangeSuccess),
            type: NotificationTypes.SUCCESS,
          });
          revalidator.revalidate();
        },
        onError() {
          addNotification({
            message: intl.formatMessage(messages.approvalStatusChangeError),
            type: NotificationTypes.ERROR,
          });
        },
      }
    );
  };

  const renderMenuButton = (buttonType: ButtonType) => {
    const isEdit = buttonType === ButtonType.EDIT;
    const handleOnClick = isEdit ? onEdit : () => setDeleteProfileId(id);
    const tooltipMessage = isEdit
      ? messages.editDetectionProfileTooltip
      : messages.deleteDetectionProfileTooltip;
    const buttonMessage = isEdit ? messages.editDetectionProfile : messages.deleteDetectionProfile;

    if (isApproved) {
      return (
        <Tooltip
          content={intl.formatMessage(tooltipMessage)}
          className="border border-blue-gray-50 bg-white px-4 py-3 shadow-xl shadow-black/10 text-black max-w-xl overflow-x-auto z-[99999]"
          placement="bottom-start"
        >
          <div>
            <Button
              variant="ghost"
              disabled={isApproved}
              onClick={handleOnClick}
              className={clsx('text-primary-gray-700 pl-3')}
            >
              <FormattedMessage {...buttonMessage} />
            </Button>
          </div>
        </Tooltip>
      );
    }

    return (
      <MenuItem onClick={handleOnClick} disabled={isApproved}>
        <FormattedMessage {...buttonMessage} />
      </MenuItem>
    );
  };

  return (
    <CardHeader
      title={name}
      chip={{ label: intl.formatMessage(messages.profile), color: 'bg-secondary-purple-50' }}
      className="!pb-0 !mb-15"
      description={description}
      hasBorder={false}
    >
      {!isProcessing && (
        <>
          {!isError ? (
            <>
              <Button
                variant="outlined"
                onClick={handleApprovalStatusChange}
                isLoading={isSetDetectionProfileApprovalStatusLoading}
              >
                <FormattedMessage {...statusButton} />
              </Button>
              <Button variant="outlined" onClick={onReset}>
                <FormattedMessage {...messages.reset} />
              </Button>
              <Button onClick={handleSubmit(onSubmit)} disabled={isSaveDisabled}>
                <FormattedMessage {...messages.saveChanges} />
              </Button>
              <Menu
                handler={
                  <Button variant="ghost" isIconButton>
                    <EllipsisVerticalIcon className="h-5 w-5" strokeWidth={2} />
                  </Button>
                }
              >
                {renderMenuButton(ButtonType.EDIT)}
                {renderMenuButton(ButtonType.DELETE)}
              </Menu>
            </>
          ) : (
            <Menu
              handler={
                <Button variant="ghost" isIconButton>
                  <EllipsisVerticalIcon className="h-5 w-5" strokeWidth={2} />
                </Button>
              }
            >
              {renderMenuButton(ButtonType.DELETE)}
            </Menu>
          )}

          <ConfirmDialog
            text={intl.formatMessage(messages.deleteModalText)}
            confirmButtonText={intl.formatMessage(messages.deleteDetectionProfile)}
            confirmButtonAction={handleDeleteDetectionProfile}
            confirmButtonIsLoading={isLoadingDeleteDetectionProfile}
            icon={<TrashIcon className="text-notification-error" />}
            confirmButtonClassName="text-primary-gray-white bg-notification-error hover:bg-secondary-red-400 disabled:bg-secondary-red-400 disabled:text-primary-gray-white"
            onClose={() => setDeleteProfileId(null)}
            open={!!deleteProfileId}
            title={intl.formatMessage(messages.deleteModalTitle)}
            hasConfirm={false}
          />
        </>
      )}
    </CardHeader>
  );
}
