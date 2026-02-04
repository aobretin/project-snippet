import { useNavigate, useRouteLoaderData } from 'react-router';
import { FormattedMessage, useIntl } from 'react-intl';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { ProtectionRuleSet } from 'api-gen';
import * as yup from 'yup';

import Button from 'components/Button/Button';
import Dialog from 'components/Dialog/Dialog';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';
import { ProtectionRuleSetFormCreate } from 'models/protrectionRuleSet';
import { withFormattedApiError } from 'query/api';
import {
  useCreateProtectionRuleSet,
  useEditProtectionRuleSet,
} from 'query/protectionRuleSets/mutations';
import { PROTECTION_RULE_SET_DETAILS } from 'router/ids';

import CreateEditProtectionRuleSetForm from './CreateEditProtectionRuleSetForm';
import { messages } from './messages';
import { useGetProtectionRuleSetByIdQuery } from 'query/protectionRuleSets/queries';

interface CreateProtectionRuleSetProps {
  onClose?: () => void;
}
export default function CreateEditProtectionRuleSet({ onClose }: CreateProtectionRuleSetProps) {
  const intl = useIntl();
  const navigate = useNavigate();
  const { addNotification } = useNotifications();
  const { data: { id: protectionRuleId } = {} } = (useRouteLoaderData(
    PROTECTION_RULE_SET_DETAILS
  ) ?? {}) as {
    data: ProtectionRuleSet;
  };
  const { data: protectionRuleSetResponse } = useGetProtectionRuleSetByIdQuery(
    protectionRuleId as string
  );
  const { mutate: createProtectionRuleSet, isPending: isLoadingCreateProtectionRuleSet } =
    useCreateProtectionRuleSet();
  const { mutate: editProtectionRuleSet, isPending: isLoadingEditProtectionRuleSet } =
    useEditProtectionRuleSet();

  const protectionRuleSet = protectionRuleSetResponse?.data;
  const isEdit = !!protectionRuleSet;

  const form = useForm<ProtectionRuleSetFormCreate>({
    mode: 'onChange',
    defaultValues: {
      name: protectionRuleSet?.name ?? '',
      description: protectionRuleSet?.description ?? '',
      id: protectionRuleSet?.id,
    },
    resolver: yupResolver(
      yup.object().shape({
        name: yup.string().required(intl.formatMessage(messages.nameRequired)),
      })
    ),
  });

  const { isValid } = form.formState;

  const handleCreateProtectionRuleSet = (protectionRuleSetValues: ProtectionRuleSetFormCreate) => {
    createProtectionRuleSet(
      {
        name: protectionRuleSetValues.name,
        description: protectionRuleSetValues.description,
      } as ProtectionRuleSet,
      {
        onSuccess(newProtectionRuleSet: ProtectionRuleSet) {
          addNotification({
            message: intl.formatMessage(messages.createSuccessMessage),
            testId: 'protection-rule-set-create-notification-success',
            type: NotificationTypes.SUCCESS,
          });

          navigate(`${newProtectionRuleSet.id}`);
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

  const handleEditProtectionRuleSet = (protectionRuleSetValues: ProtectionRuleSetFormCreate) => {
    editProtectionRuleSet(
      {
        id: protectionRuleSetValues.id,
        name: protectionRuleSetValues.name,
        description: protectionRuleSetValues.description,
      } as ProtectionRuleSet,
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.editSuccessMessage),
            testId: 'protection-rule-set-edit-notification-success',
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
        disabled={!isValid || isLoadingCreateProtectionRuleSet || isLoadingEditProtectionRuleSet}
        isLoading={isLoadingCreateProtectionRuleSet || isLoadingEditProtectionRuleSet}
        onClick={
          isEdit
            ? form.handleSubmit(handleEditProtectionRuleSet)
            : form.handleSubmit(handleCreateProtectionRuleSet)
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
      <div className="text-minor p-1">{<CreateEditProtectionRuleSetForm form={form} />}</div>
    </Dialog>
  );
}
