import { FileType, VariantTwinApproach } from 'api-gen/api';
import { createMessages } from 'lib/createMessages';

const prefix = 'components.connectors.csv';
export const messages = createMessages({
  prefix,
  messages: {
    chooseApproach: {
      defaultMessage: 'Choose Approach',
      description: 'Heading for the section where the user chooses the job strategy',
    },
    inputDataset: {
      defaultMessage: 'Input Dataset',
      description: 'Heading for the section where the user configured their input dataset',
    },
    requiredSourceError: {
      defaultMessage: 'Source is required',
      description: 'Source is required',
    },
    connectionProfilesLabel: {
      defaultMessage: 'Connection Profiles',
      description: 'Connection Profiles',
    },
    manualConfigureLabel: {
      defaultMessage: 'Manually configure connection',
      description: 'Manually configure connection label',
    },
    [VariantTwinApproach.Synthetic]: {
      defaultMessage: 'Synthesize',
      description: 'Approach title for Synthesize',
    },
    [`${VariantTwinApproach.Synthetic}Description`]: {
      defaultMessage: 'High utility anonymous dataset',
      description: 'Description of the synthesize approach',
    },
    [VariantTwinApproach.Pseudonymized]: {
      defaultMessage: 'Pseudonymize',
      description: 'Approach title for Synthesize',
    },
    [`${VariantTwinApproach.Pseudonymized}Description`]: {
      defaultMessage: 'High utility dataset with reversible protections',
      description: 'Description of the pseudonymize approach',
    },
    // [Approaches.Sanitize]: {
    //   defaultMessage: 'Sanitize',
    //   description: 'Approach title for Synthesize',
    // },
    // [`${Approaches.Sanitize}Description`]: {
    //   defaultMessage: 'Remove sensitive data',
    //   description: 'Description of the sanitize approach',
    // },
    [VariantTwinApproach.Simulate]: {
      defaultMessage: 'Simulate',
      description: 'Approach title for Synthesize',
    },
    [`${VariantTwinApproach.Simulate}Description`]: {
      defaultMessage: 'Create test data',
      description: 'Description of the simulate approach',
    },
    guide: {
      defaultMessage: 'Help Me Choose',
      description: 'Approach title for Synthesize',
    },
    guideDescription: {
      defaultMessage: 'Let our Privacy Advisor help',
      description: 'Desciption of the guided approach',
    },
    configProfile: {
      defaultMessage: 'Configuration profile',
      description: 'Configuration profile',
    },
    speedProfile: {
      defaultMessage: 'Optimize for speed',
      description: 'optimize for speed',
    },
    accuracyProfile: {
      defaultMessage: 'Optimize for accuracy',
      description: 'optimize for accuracy',
    },
    customProfile: {
      defaultMessage: 'Upload configuration file',
      description: 'upload configuration file',
    },
    sourceType: {
      defaultMessage: 'Source type',
      description: 'source type',
    },
    fileType: {
      defaultMessage: 'File Type',
      description: 'File Type form, File Type label',
    },
    [FileType.Avro]: {
      defaultMessage: 'Avro',
      description: 'Avro option',
    },

    [FileType.Csv]: {
      defaultMessage: 'CSV',
      description: 'CSV option',
    },

    [FileType.Orc]: {
      defaultMessage: 'Orc',
      description: 'Orc option',
    },

    [FileType.Parquet]: {
      defaultMessage: 'Parquet',
      description: 'Parquet option',
    },
    amazonS3Label: {
      defaultMessage: 'Amazon S3',
      description: 'Amazon S3 option',
    },
    azureBlobStorageLabel: {
      defaultMessage: 'Azure Blob Storage',
      description: 'Azure Blob Storage option',
    },
    azureDataLakeLabel: {
      defaultMessage: 'Azure Data Lake',
      description: 'Azure Data Lake option',
    },
    csvLabel: {
      defaultMessage: 'CSV',
      description: 'CSV option',
    },
    gcpLabel: {
      defaultMessage: 'GCP Cloud Storage',
      description: 'GCP Cloud Storage option',
    },
    jdbcLabel: {
      defaultMessage: 'JDBC',
      description: 'JDBC option',
    },
    cassandraLabel: {
      defaultMessage: 'Cassandra',
      description: 'Cassandra option',
    },
    dataSetsLabel: {
      defaultMessage: 'Datasets',
      description: 'Datasets option',
    },
    urlLabel: {
      defaultMessage: 'URL',
      description: 'URL option',
    },
  },
});
