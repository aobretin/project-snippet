import { ConnectionProfileType } from 'api-gen/api';
import { createMessages } from 'lib/createMessages';

const prefix = 'connectionProfiles';
export const messages = createMessages({
  prefix,
  messages: {
    create: {
      defaultMessage: 'Create Profile',
      description: 'Label for create connection profile button',
    },
    groups: {
      defaultMessage: 'Group(s)',
      description: 'Label for groups filter',
    },
    groupRequired: {
      defaultMessage: 'At least one group is required',
      description: 'Group required error message',
    },
    type: {
      defaultMessage: 'Type',
      description: 'Label for types filter',
    },
    enabled: {
      defaultMessage: 'Enabled',
      description: 'Filter label: enabled',
    },
    all: {
      defaultMessage: 'All',
      description: 'Filter option: All profiles',
    },
    yes: {
      defaultMessage: 'Yes',
      description: 'Filter option: All enabled',
    },
    no: {
      defaultMessage: 'No',
      description: 'Filter option: All not enabled',
    },
    s3: {
      defaultMessage: 'Amazon S3',
      description: 'Connection Profile Type Label',
    },
    gcp: {
      defaultMessage: 'GCP Cloud Storage',
      description: 'Connection Profile Type Label',
    },
    jdbc: {
      defaultMessage: 'JDBC',
      description: 'Connection Profile Type Label',
    },
    cassandra: {
      defaultMessage: 'Cassandra',
      description: 'Connection Profile Type Label',
    },
    blob: {
      defaultMessage: 'Azure Blob Storage',
      description: 'Connection Profile Type Label',
    },
    datalake: {
      defaultMessage: 'Azure Data Lake',
      description: 'Connection Profile Type Label',
    },
    createButton: {
      defaultMessage: 'Create',
      description: 'Create connection profile button label',
    },
    saveButton: {
      defaultMessage: 'Save',
      description: 'Save button label',
    },
    cancel: {
      defaultMessage: 'Cancel',
      description: 'Cancel button label',
    },
    [ConnectionProfileType.Amazon]: {
      defaultMessage: 'Amazon S3',
      description: 'Amazon S3 connection profile',
    },
    [ConnectionProfileType.AzureBlobStorage]: {
      defaultMessage: 'Azure Blob Storage',
      description: 'Azure Blob Storage connection profile',
    },
    [ConnectionProfileType.AzureDataLake]: {
      defaultMessage: 'Azure Data Lake',
      description: 'Azure Data Lake connection profile',
    },
    [ConnectionProfileType.Cassandra]: {
      defaultMessage: 'Cassandra',
      description: 'Cassandra connection profile',
    },
    [ConnectionProfileType.Gcp]: {
      defaultMessage: 'Google Cloud Platform',
      description: 'Google Cloud Platform connection profile',
    },
    [ConnectionProfileType.Jdbc]: {
      defaultMessage: 'JDBC',
      description: 'JDBC connection profile',
    },
    sidebarTitle: {
      defaultMessage: 'About connection profile',
      description: 'Header for connection profile sidebar',
    },
    createdLabel: {
      defaultMessage: 'Created',
      description: 'Label for created field',
    },
    groupsLabel: {
      defaultMessage: 'Group(s)',
      description: 'Label for groups field',
    },
    sourceType: {
      defaultMessage: 'Source type',
      description: 'Label for source type field',
    },
    connectionName: {
      defaultMessage: 'Connection name',
      description: 'Name column header',
    },
    tagsLabel: {
      defaultMessage: 'Tags',
      description: 'Label for tags field',
    },
    details: {
      defaultMessage: 'Details',
      description: 'Connection Profiles title',
    },
    allow: {
      defaultMessage: 'Allow',
      description: 'Allow section header',
    },
    ingestion: {
      defaultMessage: 'Ingestion',
      description: 'Ingestion control label',
    },
    export: {
      defaultMessage: 'Export',
      description: 'Export control label',
    },
    close: {
      defaultMessage: 'Close',
      description: 'Close button label',
    },
    save: {
      defaultMessage: 'Save',
      description: 'Save button label',
    },
    delete: {
      defaultMessage: 'Delete',
      description: 'Delete button label',
    },
    name: {
      defaultMessage: 'Name',
      description: 'Name column header',
    },
    nameRequired: {
      defaultMessage: 'Name is required',
      description: 'Error message for name required',
    },
    description: {
      defaultMessage: 'Description',
      description: 'Description column header',
    },
    search: {
      defaultMessage: 'Search',
      description: 'Search control placeholder',
    },
    editTitle: {
      defaultMessage: 'Edit connection profile',
      description: 'Edit connection profile page header',
    },
    createTitle: {
      defaultMessage: 'Create connection profile',
      description: 'Create connection profile page header',
    },
    containerName: {
      defaultMessage: 'Container name',
      description: 'Container name input label',
    },
    containerNameRequired: {
      defaultMessage: 'Container name is required',
      description: 'Container name required error message',
    },
    accountName: {
      defaultMessage: 'Account name',
      description: 'Account name input label',
    },
    accountNameRequired: {
      defaultMessage: 'Account name is required',
      description: 'Account name required error message',
    },
    accountSecret: {
      defaultMessage: 'Account secret',
      description: 'Account secret input placeholder',
    },
    accountSecretRequired: {
      defaultMessage: 'Account secret is required',
      description: 'Account secret required error message',
    },
    accessKey: {
      defaultMessage: 'Access Key',
      description: 'Access key input placeholder',
    },
    accessKeyRequired: {
      defaultMessage: 'Access key is required',
      description: 'Access key required error message',
    },
    host: {
      defaultMessage: 'Host',
      description: 'Host input placeholder',
    },
    hostRequired: {
      defaultMessage: 'Host is required',
      description: 'Host required error message',
    },
    port: {
      defaultMessage: 'Port',
      description: 'Port input placeholder',
    },
    portRequired: {
      defaultMessage: 'Port is required',
      description: 'Port required error message',
    },
    username: {
      defaultMessage: 'Username',
      description: 'Username input placeholder',
    },
    usernameRequired: {
      defaultMessage: 'Username is required',
      description: 'Username required error message',
    },
    password: {
      defaultMessage: 'Password',
      description: 'Password input placeholder',
    },
    passwordRequired: {
      defaultMessage: 'Password is required',
      description: 'Password required error message',
    },
    keyspace: {
      defaultMessage: 'Keyspace',
      description: 'Keyspace input placeholder',
    },
    keyspaceRequired: {
      defaultMessage: 'Keyspace is required',
      description: 'Keyspace required error message',
    },
    bucketName: {
      defaultMessage: 'Bucket name',
      description: 'Bucket name input placeholder',
    },
    bucketNameRequired: {
      defaultMessage: 'Bucket name is required',
      description: 'Bucket name required error',
    },
    jdbcUrl: {
      defaultMessage: 'JDBC URL',
      description: 'JDBC Url input placeholder',
    },
    jdbcUrlRequired: {
      defaultMessage: 'JDBC URL is required',
      description: 'JDBC url required error message',
    },
    secretKey: {
      defaultMessage: 'Secret key',
      description: 'Secret key input placeholder',
    },
    secretKeyRequired: {
      defaultMessage: 'Secret key is required',
      description: 'Secret key required error',
    },
    createProfileSuccess: {
      defaultMessage: 'Successfully created connection profile',
      description: 'Message shown after profile creation',
    },
    updateProfileSuccess: {
      defaultMessage: 'Successfully updated connection profile',
      description: 'Message shown after profile updated',
    },
    updateProfileConfigSuccess: {
      defaultMessage: 'Successfully updated connection profile configuration',
      description: 'Message shown after profile updated',
    },
    createProfileError: {
      defaultMessage: 'Error while attempting to create connection profile: {errorMessage}',
      description: 'Error shown when we could not create the profile',
    },
    updateProfileError: {
      defaultMessage: 'Error while attempting to update connection profile: {errorMessage}',
      description: 'Error shown when we could not update the profile',
    },
    updateProfileConfigError: {
      defaultMessage:
        'Error while attempting to update connection profile configuration: {errorMessage}',
      description: 'Message shown after profile updated',
    },
    deleteWarning: {
      defaultMessage:
        'You will also permanently lose all data related to this Connection Profile. This action cannot be undone.',
      description: 'A warning shown when the user is about to delete a connection profile',
    },
    deleteTitle: {
      defaultMessage: 'Delete connection profile?',
      description: 'The title for the confirmation dialog to delete a connection profile',
    },
    deleteSuccess: {
      defaultMessage: 'Connection profile successfully deleted',
      description: 'A message that is shown when the user deletes a connection profile',
    },
    deleteError: {
      defaultMessage: 'Error while attempting to delete connection profile: { errorMessage }',
      description:
        'A message that is shown if there is an error while deleting the connection profile',
    },
  },
});
