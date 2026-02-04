import { useState } from 'react';
import { Link, useNavigate, useRouteLoaderData } from 'react-router';
import { FormattedMessage, useIntl } from 'react-intl';
import { MenuItem, Tooltip } from '@material-tailwind/react';
import { EllipsisVerticalIcon } from '@heroicons/react/20/solid';
import { TrashIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';

import Button from 'components/Button/Button';
import ConfirmDialog from 'components/Dialog/ConfirmDialog';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import TwoColumnLayout from 'components/layout/TwoColumnLayout';
import Menu from 'components/Menu';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';
import { useDeleteProtectionRuleSet } from 'query/protectionRuleSets/mutations';
import { PROTECTION_RULE_SET_DETAILS } from 'router/ids';
import { ProtectionRuleSetLoaderReturnType } from 'router/loaders/protectionRuleSet';

import CreateEditProtectionRuleSet from '../CreateEditProtectionRuleSet/CreateEditProtectionRuleSet';
import ProtectionRuleSetDetailsSidebar from './ProtectionRuleSetDetailsSidebar';
import ProtectionRuleSetDetailsProtectionRules from './ProtectionRuleSetDetailsProtectionRules';
import { messages } from './messages';
import { useGetProtectionRuleSetByIdQuery } from 'query/protectionRuleSets/queries';

export default function ProtectionRuleSetDetails() {
  const intl = useIntl();
  const navigate = useNavigate();
  const { addNotification } = useNotifications();

  const { data: { id: protectionRuleId } = {} } = useRouteLoaderData(
    PROTECTION_RULE_SET_DETAILS
  ) as ProtectionRuleSetLoaderReturnType;
  const { data: protectionRuleSetResponse } = useGetProtectionRuleSetByIdQuery(
    protectionRuleId as string
  );
  const protectionRuleSet = (protectionRuleSetResponse as ProtectionRuleSetLoaderReturnType)?.data;

  const { mutate: deleteProtectionRuleSet, isPending: isDeleteLoading } =
    useDeleteProtectionRuleSet();
  const { name, description, id, protectionRules } = protectionRuleSet;
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [deleteRuleId, setDeleteRuleId] = useState<string | null>(null);

  const handleDeleteProtectionRuleSet = () => {
    deleteProtectionRuleSet(
      {
        id: deleteRuleId as string,
      },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.ruleSetDeleteSuccess),
            type: NotificationTypes.SUCCESS,
          });
          setDeleteRuleId(null);
          navigate('..');
        },
        onError() {
          addNotification({
            message: intl.formatMessage(messages.ruleSetDeleteError),
            type: NotificationTypes.ERROR,
          });
        },
      }
    );
  };

  return (
    <TwoColumnLayout
      rightContent={
        <ProtectionRuleSetDetailsProtectionRules protectionRuleSet={protectionRuleSet} />
      }
      leftContent={<ProtectionRuleSetDetailsSidebar protectionRuleSet={protectionRuleSet} />}
    >
      <CardHeader
        title={name}
        description={description}
        chip={{ label: intl.formatMessage(messages.ruleSet), color: 'bg-secondary-purple-50' }}
        className="!pb-0 !mb-15"
        hasBorder={false}
      >
        <Link to="create-protection-rule">
          <Button>
            <FormattedMessage {...messages.newRuleButton} />
          </Button>
        </Link>
        <Menu
          handler={
            <Button variant="ghost" isIconButton>
              <EllipsisVerticalIcon className="h-5 w-5" strokeWidth={2} />
            </Button>
          }
        >
          <MenuItem onClick={() => setIsCreateModalOpen(true)}>
            <FormattedMessage {...messages.editRuleSet} />
          </MenuItem>
          {protectionRules.length ? (
            <Tooltip
              content={intl.formatMessage(messages.disabledTooltipText)}
              className="border border-blue-gray-50 bg-white px-4 py-3 shadow-xl shadow-black/10 text-black max-w-xl overflow-x-auto z-[99999]"
              placement="bottom-start"
            >
              <div>
                <Button
                  variant="ghost"
                  disabled={!!protectionRules.length}
                  onClick={() => setDeleteRuleId(id as string)}
                  className={clsx('text-primary-gray-700 pl-3')}
                >
                  <FormattedMessage {...messages.deleteRuleSet} />
                </Button>
              </div>
            </Tooltip>
          ) : (
            <MenuItem onClick={() => setDeleteRuleId(id as string)}>
              <FormattedMessage {...messages.deleteRuleSet} />
            </MenuItem>
          )}
        </Menu>
      </CardHeader>
      {isCreateModalOpen && (
        <CreateEditProtectionRuleSet onClose={() => setIsCreateModalOpen(false)} />
      )}
      <ConfirmDialog
        text={intl.formatMessage(messages.deleteModalText)}
        confirmButtonText={intl.formatMessage(messages.deleteRuleSet)}
        confirmButtonAction={handleDeleteProtectionRuleSet}
        confirmButtonIsLoading={isDeleteLoading}
        icon={<TrashIcon className="text-notification-error" />}
        confirmButtonClassName="text-primary-gray-white bg-notification-error hover:bg-secondary-red-400 disabled:bg-secondary-red-400 disabled:text-primary-gray-white"
        onClose={() => setDeleteRuleId(null)}
        open={!!deleteRuleId}
        title={intl.formatMessage(messages.deleteModalTitle)}
        hasConfirm={false}
      />
    </TwoColumnLayout>
  );
}
