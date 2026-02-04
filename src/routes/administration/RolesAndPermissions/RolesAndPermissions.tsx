import { useState } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { Link } from 'react-router';
import { MenuItem } from '@material-tailwind/react';
import dayjs from 'dayjs';

import Button from 'components/Button/Button';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import { EllipsisVerticalIcon } from '@heroicons/react/20/solid';
import { useQueryClient } from '@tanstack/react-query';

import ImportFileModal from 'components/ImportFileModal/ImportFileModal';
import Menu from 'components/Menu';
import { useNotifications } from 'lib/contexts/notifications';
import { downloadData } from 'lib/downloadData';
import { ImportedEntityType } from 'models/import';
import { NotificationTypes } from 'models/notifications';
import { useExportAllRoles } from 'query/roles/mutations';

import RolesAndPermissionsList from './RolesAndPermissionsList/RolesAndPermissionsList';
import { messages } from './messages';

export default function RolesAndPermissions() {
  const intl = useIntl();
  const queryClient = useQueryClient();
  const { addNotification } = useNotifications();

  const { mutate: startExportRoles } = useExportAllRoles();

  const [isImportModalOpen, setIsImportModalOpen] = useState<boolean>(false);

  const handleExportRoles = () => {
    startExportRoles(
      {},
      {
        onSuccess(exportRolesResponse) {
          downloadData(
            exportRolesResponse,
            `Data Embassy Roles & Permissions Export ${dayjs(new Date()).format('MM-DD-YYYY')}`
          );
        },
        onError() {
          addNotification({
            message: intl.formatMessage(messages.networkErrorDownload),
            type: NotificationTypes.ERROR,
          });
        },
      }
    );
  };

  return (
    <div className="h-full">
      <CardHeader hasBorder={false} className="!mb-0">
        <div className="w-full flex flex-1">
          <div className="flex gap-2 ml-auto items-center">
            <Link to="add">
              <Button>
                <FormattedMessage {...messages.createNewRoleBtnText} />
              </Button>
            </Link>
            <Menu
              handler={
                <Button variant="ghost" isIconButton>
                  <EllipsisVerticalIcon className="h-5 w-5" strokeWidth={2} />
                </Button>
              }
            >
              <MenuItem onClick={() => setIsImportModalOpen(true)}>
                <FormattedMessage {...messages.import} />
              </MenuItem>

              <MenuItem onClick={() => handleExportRoles()}>
                <FormattedMessage {...messages.export} />
              </MenuItem>
            </Menu>
          </div>
        </div>
      </CardHeader>
      <ImportFileModal
        open={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        onSuccess={() => {
          setIsImportModalOpen(false);
          queryClient.invalidateQueries({
            queryKey: ['getRoles'],
          });
        }}
        importedEntityType={ImportedEntityType.Roles}
      />
      <RolesAndPermissionsList />
    </div>
  );
}
