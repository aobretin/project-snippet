import H3 from 'components/Text/H3';
import FormSelect from 'components/form/FormSelect';
import { MessageDescriptor, FormattedMessage, useIntl, IntlShape } from 'react-intl';
import AmazonS3Connector from './AmazonS3/AmazonS3Connector';
import AzureBlobStorageConnector from './AzureBlobStorage/AzureBlobStorageConnector';
import AzureDataLakeConnector from './AzureDataLake/AzureDataLakeConnector';
import CsvConnector from './CSV/CsvConnector';
import CassandraConnector from './Cassandra/CassandraConnector';
import DatasetsConnector from './Datasets/DatasetsConnector';
import GCPConnector from './GCP/GCPConnector';
import JDBCConnector from './JDBC/JDBCConnector';
import { SourceSwitch } from './Source';
import { messages } from './messages';
import { useFormContext } from 'react-hook-form';
import { Source } from 'models/connectors';
import { useContext, useEffect, useMemo, useState } from 'react';
import { useGetConnectionProfiles } from 'query/connectionProfiles/queries';
import { AuthContextProvider, DataEmbassyPermissions } from 'lib/useAuth';
import { ConnectionProfile, ConnectionProfileType } from 'api-gen/api';
import Select from 'components/Select/Select';
import AmazonS3ConnectionProfile from './AmazonS3/AmazonS3ConnectionProfile';
import AzureBlobStorageConnectionProfile from './AzureBlobStorage/AzureBlobStorageConnectionProfile';
import AzureDataLakeConnectionProfile from './AzureDataLake/AzureDataLakeConnectionProfile';
import CassandraConnectionProfile from './Cassandra/CassandraConnectionProfile';
import GCPConnectionProfile from './GCP/GCPConnectionProfile';
import JDBCConnectionProfile from './JDBC/JDBCConnectionProfile';

const ConnectionProfileTypeMap = {
  [Source.S3]: ConnectionProfileType.Amazon,
  [Source.AzureBlob]: ConnectionProfileType.AzureBlobStorage,
  [Source.AzureDataLake]: ConnectionProfileType.AzureDataLake,
  [Source.CASSANDRA]: ConnectionProfileType.Cassandra,
  [Source.GCP]: ConnectionProfileType.Gcp,
  [Source.JDBC]: ConnectionProfileType.Jdbc,
};

const generateSourceCollection = (intl: IntlShape) => ({
  [Source.S3]: {
    label: intl.formatMessage(messages.amazonS3Label),
    Component: AmazonS3Connector,
    ConnectionProfile: AmazonS3ConnectionProfile,
  },
  [Source.AzureBlob]: {
    label: intl.formatMessage(messages.azureBlobStorageLabel),
    Component: AzureBlobStorageConnector,
    ConnectionProfile: AzureBlobStorageConnectionProfile,
  },
  [Source.AzureDataLake]: {
    label: intl.formatMessage(messages.azureDataLakeLabel),
    Component: AzureDataLakeConnector,
    ConnectionProfile: AzureDataLakeConnectionProfile,
  },
  [Source.CSV]: {
    label: intl.formatMessage(messages.csvLabel),
    Component: CsvConnector,
    ConnectionProfile: null,
  },
  [Source.GCP]: {
    label: intl.formatMessage(messages.gcpLabel),
    Component: GCPConnector,
    ConnectionProfile: GCPConnectionProfile,
  },
  [Source.JDBC]: {
    label: intl.formatMessage(messages.jdbcLabel),
    Component: JDBCConnector,
    ConnectionProfile: JDBCConnectionProfile,
  },
  [Source.CASSANDRA]: {
    label: intl.formatMessage(messages.cassandraLabel),
    Component: CassandraConnector,
    ConnectionProfile: CassandraConnectionProfile,
  },
  [Source.DATASETS]: {
    label: intl.formatMessage(messages.dataSetsLabel),
    Component: DatasetsConnector,
    ConnectionProfile: null,
  },
  [Source.URL]: {
    label: intl.formatMessage(messages.urlLabel),
    Component: null,
    ConnectionProfile: null,
  },
});

const getOptionsFor = (
  type: Source,
  profiles: ConnectionProfile[],
  isAllowIngest = false
): Array<{ key: string; label: string; value: string }> =>
  profiles
    .filter(
      (profile) =>
        profile.enabled &&
        profile.type === ConnectionProfileTypeMap[type] &&
        (isAllowIngest ? profile.allowIngestion : profile.allowExport)
    )
    .map((profile) => ({
      key: profile._id as string,
      label: profile.name,
      value: profile._id as string,
    }));

interface ConnectorsWrapperProps {
  sourceTitle?: MessageDescriptor;
  sourceDefaultValue?: Source;
  sourceOptionsProps?: {
    [Source.JDBC]?: {
      includeWhereClause?: boolean;
    };
    [Source.DATASETS]?: {
      dataSetId?: string;
      projectId?: string;
    };
    [Source.CSV]?: {
      hasUpload?: boolean;
    };
  };
  excludedSourceOptions?: Source[];
  allowIngestion?: boolean;
  isUsingOnlyManual?: boolean;
  sourceSelectLabel: MessageDescriptor;
}

const MANUAL = 'manual';

export default function ConnectorsWrapper({
  sourceTitle,
  sourceSelectLabel,
  sourceDefaultValue,
  excludedSourceOptions,
  sourceOptionsProps,
  allowIngestion,
  isUsingOnlyManual,
}: ConnectorsWrapperProps) {
  const intl = useIntl();
  const SourceCollection = useMemo(() => generateSourceCollection(intl), [intl]);
  const { watch } = useFormContext();
  const { hasPermission } = useContext(AuthContextProvider);
  const profilesResponse = useGetConnectionProfiles(isUsingOnlyManual, false);

  const [selectedProfileId, setSelectedProfileId] = useState<string>();

  const [watchSource] = watch(['source']);

  const profiles = useMemo(
    () => profilesResponse.data?.data?.content || [],
    [profilesResponse.data]
  );

  const options = useMemo(() => {
    const initialOptions = getOptionsFor(watchSource, profiles, allowIngestion);

    if (
      hasPermission(DataEmbassyPermissions.CanManageConnectionProfiles) ||
      hasPermission(DataEmbassyPermissions.CanAdministerSystem)
    ) {
      initialOptions.push({
        key: MANUAL,
        label: intl.formatMessage(messages.manualConfigureLabel),
        value: MANUAL,
      });
    }

    return initialOptions;
  }, [allowIngestion, intl, hasPermission, profiles, watchSource]);

  const enabledSourceOptions = Object.values(Source).filter(
    (source) => !excludedSourceOptions?.includes(source as Source)
  );

  const sourceOptions = enabledSourceOptions.map((source) => {
    return {
      label: SourceCollection[source].label,
      value: source,
    };
  });

  const selectedProfile = profiles.find((cp) => cp._id === selectedProfileId);

  const shouldShowConnectionProfilesSelect =
    !isUsingOnlyManual && !!SourceCollection[watchSource]?.ConnectionProfile;

  const enabledSources = Object.fromEntries(
    enabledSourceOptions.map((source) => {
      const Component =
        shouldShowConnectionProfilesSelect && selectedProfileId !== MANUAL
          ? SourceCollection[source].ConnectionProfile
          : SourceCollection[source].Component;

      return [
        source,
        Component ? (
          <Component
            key={source}
            profile={selectedProfile}
            {...(sourceOptionsProps?.[source] ?? {})}
          />
        ) : null,
      ];
    })
  );

  useEffect(() => {
    if (options.length) {
      setSelectedProfileId(options[0].value);
    } else {
      setSelectedProfileId(undefined);
    }
  }, [watchSource, options]);

  return (
    <div>
      <section className="mb-5">
        {sourceTitle && (
          <H3 className="mb-2">
            <FormattedMessage {...sourceTitle} />
          </H3>
        )}
        <FormSelect
          name="source"
          label={intl.formatMessage(sourceSelectLabel)}
          options={sourceOptions}
          rules={{ required: intl.formatMessage(messages.requiredSourceError) }}
          defaultValue={sourceDefaultValue}
          required
        />
      </section>
      {shouldShowConnectionProfilesSelect && (
        <section className="mb-5">
          <Select
            key={watchSource}
            label={intl.formatMessage(messages.connectionProfilesLabel)}
            options={options}
            value={selectedProfileId}
            onChange={(option) => setSelectedProfileId(option as string)}
          />
        </section>
      )}
      <section>
        <SourceSwitch source={watchSource}>{enabledSources}</SourceSwitch>
      </section>
    </div>
  );
}
