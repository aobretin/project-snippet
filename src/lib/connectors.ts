import {
  CassandraEndpoint,
  ConnectionProfileEndpoint,
  CsvOptions,
  FileOptions,
  FileType,
  JdbcEndpoint,
  LocalFileExportEndpoint,
  PasswordType,
  RemoteEndpoint,
  TaskCredentials,
} from 'api-gen/api';
import {
  CSVFormValues,
  FormCSVOptions,
  CSVFormReturnValues,
  ConnectorsFormInputValues,
  EndpointType,
  GCPFormValues,
  Source,
  TaskTypeCredentials,
  AmazonS3FormValues,
  AzureBlobStorageFormValues,
  AzureDataLakeFormValues,
  JDBCFormValues,
  CassandraFormValues,
  ConnectorsFormReturnValues,
  GCPConnectionProfileFormValues,
  ConnectionProfileEndpointCommon,
  AmazonS3ConnectionProfileFormValues,
  AzureBlobStorageConnectionProfileFormValues,
  AzureDataLakeConnectionProfileFormValues,
  ConnectionProfileEndpointJDBC,
  JDBCConnectionProfileFormValues,
  ConnectionProfileDetailsType,
  CassandraConnectionProfileFormValues,
  ConnectionProfileEndpointCassandra,
  ConnectionProfileFormInputValues,
} from 'models/connectors';

export function getGCPUrl(bucketName = '', filePath = ''): string {
  return `gs://${bucketName.trim()}/${filePath.trim()}`;
}

export function getS3Url(bucketName = '', filePath = ''): string {
  return `s3a://${bucketName.trim()}/${filePath.trim()}`;
}

export function getAzureBlobStorageUrl(
  containerName = '',
  accountName = '',
  filePath = ''
): string {
  return `wasbs://${containerName.trim()}@${accountName.trim()}.blob.core.windows.net/${filePath.trim()}`;
}

export function getAzureDataLakeUrl(containerName = '', accountName = '', fileName = ''): string {
  return `abfss://${containerName}@${accountName}.dfs.core.windows.net/${fileName}`;
}

const normalizeCSVFormValues = (values: FormCSVOptions): CsvOptions => {
  return {
    type: FileType.Csv,
    delimiter: values.delimiter,
    encoding: values.encoding,
    escape: values.escapeCharacter,
    lineSeparator: values.lineEndings,
    quote: values.quoteCharacter,
    hasHeader: values.header,
    analyzeThreshold: 1000,
  };
};

const makeFileOptions = (
  fileType: FileType,
  csvValues: FormCSVOptions
): FileOptions | CsvOptions => {
  if (fileType === FileType.Csv) {
    return normalizeCSVFormValues(csvValues);
  }

  return {
    type: fileType,
  };
};

export function formatCSVReturnValues(values: CSVFormValues): CSVFormReturnValues {
  return {
    inputFile: values.files[0],
    inputFileOptions: normalizeCSVFormValues(values),
  };
}

export function formatCSVExportReturnValues(values: CSVFormValues): LocalFileExportEndpoint {
  return {
    type: EndpointType.FILE_EXPORT,
    options: normalizeCSVFormValues(values),
  };
}

function formatGCPReturnValues(values: GCPFormValues): RemoteEndpoint {
  const { bucketName, filePathName, fileType, ...csvOptions } = values;

  return {
    type: EndpointType.REMOTE,
    path: getGCPUrl(bucketName, filePathName),
    taskCredentials: {
      type: TaskTypeCredentials.GCP,
    },
    options: makeFileOptions(fileType, csvOptions),
  };
}

function formatGCPConnectionProfileReturnValues(
  values: GCPConnectionProfileFormValues
): ConnectionProfileEndpointCommon {
  const { filePathName, fileType, profileId, ...csvOptions } = values;

  return {
    type: EndpointType.CONNECTION_PROFILE,
    connectionProfileId: profileId as string,
    connectionDetails: {
      type: ConnectionProfileDetailsType.REMOTE,
      path: filePathName,
      options: makeFileOptions(fileType, csvOptions),
    },
  };
}

function formatS3ReturnValues(values: AmazonS3FormValues): RemoteEndpoint {
  const { bucketName, filePathName, fileType, accessKey, secretKey, ...csvOptions } = values;

  return {
    type: EndpointType.REMOTE,
    path: getS3Url(bucketName, filePathName),
    taskCredentials: {
      type: TaskTypeCredentials.AWS,
      accessKey,
      secretKey,
    } as TaskCredentials,
    options: makeFileOptions(fileType, csvOptions),
  };
}

function formatS3ConnectionProfileReturnValues(
  values: AmazonS3ConnectionProfileFormValues
): ConnectionProfileEndpointCommon {
  const { filePathName: path, fileType, profileId, ...csvOptions } = values;

  return {
    type: EndpointType.CONNECTION_PROFILE,
    connectionProfileId: profileId as string,
    connectionDetails: {
      type: ConnectionProfileDetailsType.REMOTE,
      path,
      options: makeFileOptions(fileType, csvOptions),
    },
  };
}

function formatAzureBlobReturnValues(values: AzureBlobStorageFormValues): RemoteEndpoint {
  const { containerName, accountName, filePath, accountSecret, fileType, ...csvOptions } = values;

  return {
    type: EndpointType.REMOTE,
    path: getAzureBlobStorageUrl(containerName, accountName, filePath),
    taskCredentials: {
      type: TaskTypeCredentials.AZURE,
      accountName,
      accountSecret,
    } as TaskCredentials,
    options: makeFileOptions(fileType, csvOptions),
  };
}

function formatAzureBlobConnectionProfileReturnValues(
  values: AzureBlobStorageConnectionProfileFormValues
): ConnectionProfileEndpointCommon {
  const { filePath, fileType, profileId, ...csvOptions } = values;

  return {
    type: EndpointType.CONNECTION_PROFILE,
    connectionProfileId: profileId as string,
    connectionDetails: {
      type: ConnectionProfileDetailsType.REMOTE,
      path: filePath,
      options: makeFileOptions(fileType, csvOptions),
    },
  };
}

function formatAzureDataLakeReturnValues(values: AzureDataLakeFormValues): RemoteEndpoint {
  const { accountName, fileName, fileType, accessKey, containerName, ...csvOptions } = values;

  return {
    type: EndpointType.REMOTE,
    path: getAzureDataLakeUrl(containerName, accountName, fileName),
    taskCredentials: {
      type: TaskTypeCredentials.AZURE_DATA_LAKE,
      accountName,
      accessKey,
      containerName,
    } as TaskCredentials,
    options: makeFileOptions(fileType, csvOptions),
  };
}

function formatAzureDataLakeConnectionProfileReturnValues(
  values: AzureDataLakeConnectionProfileFormValues
): ConnectionProfileEndpointCommon {
  const { fileName, fileType, profileId, ...csvOptions } = values;

  return {
    type: EndpointType.CONNECTION_PROFILE,
    connectionProfileId: profileId as string,
    connectionDetails: {
      type: ConnectionProfileDetailsType.REMOTE,
      path: fileName,
      options: makeFileOptions(fileType, csvOptions),
    },
  };
}

function formatJDBCReturnValues(values: JDBCFormValues): JdbcEndpoint {
  const { username, password, table, jdbcUrl, schema, whereClause } = values;

  return {
    username,
    whereClause,
    type: EndpointType.DATABASE,
    dbTable: table,
    url: jdbcUrl.trim(),
    dbSchema: schema as string,
    password: {
      type: PasswordType.Plaintext,
      value: password,
    },
  };
}

function formatJDBCConnectionProfileReturnValues(
  values: JDBCConnectionProfileFormValues
): ConnectionProfileEndpointJDBC {
  const { table, schema, whereClause, profileId } = values;

  return {
    type: EndpointType.CONNECTION_PROFILE,
    connectionProfileId: profileId as string,
    connectionDetails: {
      type: ConnectionProfileDetailsType.JDBC,
      dbSchema: schema as string,
      dbTable: table,
      whereClause,
    },
  };
}

function formatCassandraReturnValues(values: CassandraFormValues): CassandraEndpoint {
  const { username, password, dbTable, keyspace, port, host, whereClause } = values;

  return {
    username,
    whereClause,
    type: EndpointType.REMOTE,
    dbTable,
    keyspace,
    port,
    host,
    password: {
      type: PasswordType.Plaintext,
      value: password,
    },
  };
}

function formatCassandraConnectionProfileReturnValues(
  values: CassandraConnectionProfileFormValues
): ConnectionProfileEndpointCassandra {
  const { dbTable, whereClause, profileId } = values;

  return {
    type: EndpointType.CONNECTION_PROFILE,
    connectionProfileId: profileId as string,
    connectionDetails: {
      type: ConnectionProfileDetailsType.CASSANDRA,
      dbTable,
      whereClause,
    },
  };
}

function createDataForManualConnectors(
  inputData: ConnectorsFormInputValues
): ConnectorsFormReturnValues {
  switch (inputData.source) {
    case Source.CSV: {
      return formatCSVExportReturnValues(inputData);
    }
    case Source.GCP: {
      return formatGCPReturnValues(inputData);
    }
    case Source.S3: {
      return formatS3ReturnValues(inputData);
    }
    case Source.AzureBlob: {
      return formatAzureBlobReturnValues(inputData);
    }
    case Source.AzureDataLake: {
      return formatAzureDataLakeReturnValues(inputData);
    }
    case Source.JDBC: {
      return formatJDBCReturnValues(inputData);
    }
    case Source.CASSANDRA: {
      return formatCassandraReturnValues(inputData);
    }
  }
}

function createDataForConnectionProfiles(
  inputData: ConnectionProfileFormInputValues
): ConnectionProfileEndpoint {
  switch (inputData.source) {
    case Source.GCP: {
      return formatGCPConnectionProfileReturnValues(inputData);
    }
    case Source.AzureBlob: {
      return formatAzureBlobConnectionProfileReturnValues(inputData);
    }
    case Source.AzureDataLake: {
      return formatAzureDataLakeConnectionProfileReturnValues(inputData);
    }
    case Source.JDBC: {
      return formatJDBCConnectionProfileReturnValues(inputData);
    }
    case Source.CASSANDRA: {
      return formatCassandraConnectionProfileReturnValues(inputData);
    }
    case Source.S3: {
      return formatS3ConnectionProfileReturnValues(inputData);
    }
    default: {
      return formatS3ConnectionProfileReturnValues(inputData);
    }
  }
}

export function createDataForConnectors(
  inputData: ConnectorsFormInputValues | ConnectionProfileFormInputValues
): ConnectorsFormReturnValues {
  return inputData.profileId
    ? createDataForConnectionProfiles(inputData as ConnectionProfileFormInputValues)
    : createDataForManualConnectors(inputData as ConnectorsFormInputValues);
}
