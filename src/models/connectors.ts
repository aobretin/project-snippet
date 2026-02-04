import {
  ApiEndpoint,
  CassandraEndpoint,
  ConnectionDetails,
  ConnectionProfile,
  ConnectionProfileEndpoint,
  CsvOptions,
  DeidentifyEndpoint,
  FileOptions,
  FileType,
  IcebergEndpoint,
  JdbcEndpoint,
  JobExportEndpoint,
  KafkaEndpoint,
  LocalFileEndpoint,
  LocalFileExportEndpoint,
  RemoteEndpoint,
  SimulateEndpoint,
  SynthesizeEndpoint,
} from 'api-gen/api';

export enum ConnectionProfileDetailsType {
  JDBC = 'JDBC',
  REMOTE = 'REMOTE',
  CASSANDRA = 'CASSANDRA',
}

export enum EndpointType {
  DATABASE = 'DATABASE',
  CASSANDRA = 'CASSANDRA',
  FILE = 'FILE',
  KAFKA = 'KAFKA',
  REMOTE = 'REMOTE',
  FILE_EXPORT = 'FILE_EXPORT',
  MASTER_INDEX = 'MASTER_INDEX',
  SYNTHETIC = 'SYNTHETIC',
  CONNECTION_PROFILE = 'CONNECTION_PROFILE',
  SIMULATE = 'SIMULATE',
}

export enum TaskTypeCredentials {
  GCP = 'GcpCredentials',
  AWS = 'AwsCredentials',
  AZURE = 'AzureCredentials',
  AZURE_DATA_LAKE = 'AzureDataLakeCredentials',
}

export enum Source {
  S3 = 's3',
  AzureBlob = 'azure-blob',
  AzureDataLake = 'azure-datalake',
  CSV = 'csv',
  GCP = 'gcp',
  JDBC = 'jdbc',
  CASSANDRA = 'cassandra',
  URL = 'url',
  DATASETS = 'datasets',
}

export type ProfileFormProps = {
  profile: ConnectionProfile;
};

type SourceFormValues = {
  source: Source;
  profileId?: string;
};

export type FormCSVOptions = {
  delimiter: string;
  quoteCharacter: string;
  escapeCharacter: string;
  encoding: string;
  lineEndings: string;
  header: boolean;
};

export type CSVFormValues = {
  source: Source.CSV;
  files: FileList;
} & FormCSVOptions &
  SourceFormValues;

export type CSVFormReturnValues = {
  inputFile: File;
  inputFileOptions: CsvOptions;
};

export type GCPFormValues = {
  source: Source.GCP;
  bucketName: string;
  filePathName: string;
  fileType: FileType;
} & FormCSVOptions &
  SourceFormValues;

export type GCPConnectionProfileFormValues = {
  source: Source.GCP;
  filePathName: string;
  fileType: FileType;
} & FormCSVOptions &
  SourceFormValues;

export type AmazonS3FormValues = {
  source: Source.S3;
  bucketName: string;
  filePathName: string;
  fileType: FileType;
  accessKey: string;
  secretKey: string;
} & FormCSVOptions &
  SourceFormValues;

export type AmazonS3ConnectionProfileFormValues = {
  source: Source.S3;
  filePathName: string;
  fileType: FileType;
} & FormCSVOptions &
  SourceFormValues;

export type AzureBlobStorageFormValues = {
  source: Source.AzureBlob;
  containerName: string;
  filePath: string;
  fileType: FileType;
  accountName: string;
  accountSecret: string;
} & FormCSVOptions &
  SourceFormValues;

export type AzureBlobStorageConnectionProfileFormValues = {
  source: Source.AzureBlob;
  filePath: string;
  fileType: FileType;
} & FormCSVOptions &
  SourceFormValues;

export type AzureDataLakeFormValues = {
  source: Source.AzureDataLake;
  accountName: string;
  fileName: string;
  fileType: FileType;
  containerName: string;
  accessKey: string;
} & FormCSVOptions &
  SourceFormValues;

export type AzureDataLakeConnectionProfileFormValues = {
  source: Source.AzureDataLake;
  fileName: string;
  fileType: FileType;
} & FormCSVOptions &
  SourceFormValues;

export type JDBCFormValues = {
  source: Source.JDBC;
  jdbcUrl: string;
  username: string;
  password: string;
  schema?: string;
  table: string;
  whereClause?: string;
} & SourceFormValues;

export type JDBCConnectionProfileFormValues = {
  source: Source.JDBC;
  schema?: string;
  table: string;
  whereClause?: string;
} & SourceFormValues;

export type CassandraFormValues = {
  source: Source.CASSANDRA;
  host: string;
  port: string;
  dbTable: string;
  keyspace: string;
  username: string;
  password: string;
  whereClause?: string;
} & SourceFormValues;

export type CassandraConnectionProfileFormValues = {
  source: Source.CASSANDRA;
  dbTable: string;
  whereClause?: string;
} & SourceFormValues;

export type ConnectionProfileEndpointCommon = {
  connectionDetails: {
    path: string;
    options: FileOptions;
  } & ConnectionDetails;
} & ConnectionProfileEndpoint;

export type ConnectionProfileEndpointJDBC = {
  connectionDetails: {
    dbSchema?: string;
    dbTable: string;
    whereClause?: string;
  } & ConnectionDetails;
} & ConnectionProfileEndpoint;

export type ConnectionProfileEndpointCassandra = {
  connectionDetails: {
    dbTable: string;
    whereClause?: string;
  } & ConnectionDetails;
} & ConnectionProfileEndpoint;

export type ConnectionProfileFormInputValues =
  | JDBCConnectionProfileFormValues
  | CassandraConnectionProfileFormValues
  | GCPConnectionProfileFormValues
  | AmazonS3ConnectionProfileFormValues
  | AzureBlobStorageConnectionProfileFormValues
  | AzureDataLakeConnectionProfileFormValues;

export type ConnectorsFormInputValues =
  | CSVFormValues
  | GCPFormValues
  | AmazonS3FormValues
  | AzureBlobStorageFormValues
  | AzureDataLakeFormValues
  | JDBCFormValues
  | CassandraFormValues;

export type ConnectorsFormReturnValues =
  | ApiEndpoint
  | CassandraEndpoint
  | ConnectionProfileEndpoint
  | DeidentifyEndpoint
  | IcebergEndpoint
  | JdbcEndpoint
  | JobExportEndpoint
  | KafkaEndpoint
  | LocalFileEndpoint
  | LocalFileExportEndpoint
  | RemoteEndpoint
  | SimulateEndpoint
  | SynthesizeEndpoint;
