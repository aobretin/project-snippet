import { EllipsisVerticalIcon } from '@heroicons/react/20/solid';
import { TrashIcon, PencilIcon } from '@heroicons/react/24/outline';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import TwoColumnLayout from 'components/layout/TwoColumnLayout';
import { Link, useRouteLoaderData, useSubmit } from 'react-router';
import { CONNECTION_PROFILE_DETAILS } from 'router/ids';
import { ConnectionProfileLoaderReturnType } from 'router/loaders/connectionProfiles';
import Button from 'components/Button/Button';
import Menu from 'components/Menu';
import { MenuItem } from '@material-tailwind/react';
import { ConnectionProfile, ConnectionProfileType } from 'api-gen/api';
import ConnectionProfileSidebar from './ConnectionProfileSidebar';
import S3Form from './forms/S3Form';
import AzureBlobStorageForm from './forms/AzureBlobStorageForm';
import AzureDataLakeForm from './forms/AzureDataLakeForm';
import CassandraForm from './forms/CassandraForm';
import GCPForm from './forms/GCPForm';
import JDBCForm from './forms/JDBCForm';
import { FormProvider, useForm } from 'react-hook-form';
import FormCheckbox from 'components/form/FormCheckbox';
import FormSwitch from 'components/form/FormSwitch';
import { useConnectionProfileCredentialsActionResult } from './actions';
import { FormattedMessage, useIntl } from 'react-intl';
import { messages } from './messages';
import ConfirmDialog from 'components/Dialog/ConfirmDialog';
import { useState } from 'react';
import useDeleteProfile from './hooks/useDeleteProfile';

type EditConnectionProfileFormProps = {
  profile: ConnectionProfile;
};
function EditConnectionProfileForm({ profile }: EditConnectionProfileFormProps) {
  switch (profile.type) {
    case ConnectionProfileType.Amazon:
      return <S3Form profile={profile} />;
    case ConnectionProfileType.AzureBlobStorage:
      return <AzureBlobStorageForm profile={profile} />;
    case ConnectionProfileType.AzureDataLake:
      return <AzureDataLakeForm profile={profile} />;
    case ConnectionProfileType.Cassandra:
      return <CassandraForm profile={profile} />;
    case ConnectionProfileType.Gcp:
      return <GCPForm profile={profile} />;
    case ConnectionProfileType.Jdbc:
      return <JDBCForm profile={profile} />;
  }
}

export default function ConnectionProfileDetails() {
  const intl = useIntl();
  const { data: profile } = useRouteLoaderData(
    CONNECTION_PROFILE_DETAILS
  ) as ConnectionProfileLoaderReturnType;
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

  const form = useForm({
    mode: 'all',
    defaultValues: {
      enabled: profile.enabled,
      allowIngestion: profile.allowIngestion,
      allowExport: profile.allowExport,
    },
  });
  const { formState } = form;
  const { isValid } = formState;

  const submit = useSubmit();
  const handleDelete = useDeleteProfile(profile._id);
  useConnectionProfileCredentialsActionResult();

  const onSave = (values) => {
    if (!profile) {
      return;
    }

    const { enabled, allowExport, allowIngestion, ...rest } = values;
    const payload = {
      credentials: { type: profile.type, ...rest },
      profile: { id: profile._id, enabled, allowExport, allowIngestion },
    };
    submit(JSON.parse(JSON.stringify(payload)), { method: 'POST', encType: 'application/json' });
  };

  const isSaveEnabled = isValid;

  return (
    <TwoColumnLayout
      leftContent={<ConnectionProfileSidebar profile={profile} />}
      rightContent={
        <>
          <h2 className="mb-20 font-medium">
            <FormattedMessage {...messages.details} />
          </h2>
          <FormProvider {...form}>
            <FormSwitch
              label={intl.formatMessage(messages.enabled)}
              name="enabled"
              defaultChecked={profile.enabled}
              disabled={!isValid}
            />
            <EditConnectionProfileForm profile={profile} />
            <section className="mt-5">
              <h3>
                <FormattedMessage {...messages.allow} />
              </h3>
              <section className="-ml-3">
                <FormCheckbox
                  name="allowIngestion"
                  label={intl.formatMessage(messages.ingestion)}
                  defaultChecked={profile.allowIngestion}
                />
                <FormCheckbox
                  name="allowExport"
                  label={intl.formatMessage(messages.export)}
                  defaultChecked={profile.allowExport}
                />
              </section>
            </section>
          </FormProvider>
        </>
      }
    >
      <CardHeader
        title={profile.name}
        chip={{ label: 'Connection', color: 'bg-primary-blue-100' }}
        className="!pb-0 !mb-15"
        description={profile.description}
        hasBorder={false}
      >
        <Link to="edit">
          <Button variant="ghost">
            <PencilIcon className="w-5 h-5" color="black" />
          </Button>
        </Link>
        <Link to="..">
          <Button variant="outlined">
            <FormattedMessage {...messages.close} />
          </Button>
        </Link>
        <Button disabled={!isSaveEnabled} onClick={form.handleSubmit(onSave)}>
          <FormattedMessage {...messages.save} />
        </Button>
        <Menu
          handler={
            <Button variant="ghost" isIconButton>
              <EllipsisVerticalIcon className="h-5 w-5" strokeWidth={2} />
            </Button>
          }
        >
          <MenuItem disabled>
            <FormattedMessage {...messages.export} />
          </MenuItem>

          <MenuItem
            onClick={() => {
              setIsConfirmingDelete(true);
            }}
          >
            <FormattedMessage {...messages.delete} />
          </MenuItem>
        </Menu>
      </CardHeader>
      <ConfirmDialog
        open={isConfirmingDelete}
        title={intl.formatMessage(messages.deleteTitle)}
        text={intl.formatMessage(messages.deleteWarning)}
        icon={<TrashIcon className="text-notification-error" />}
        confirmButtonText={intl.formatMessage(messages.delete)}
        confirmButtonClassName="text-primary-gray-white bg-notification-error hover:bg-secondary-red-400 disabled:bg-secondary-red-400 disabled:text-primary-gray-white"
        confirmButtonAction={handleDelete}
        onClose={() => setIsConfirmingDelete(false)}
      />
    </TwoColumnLayout>
  );
}
