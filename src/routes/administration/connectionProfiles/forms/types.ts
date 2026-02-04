import {
  AmazonConnectionProfileCredentials,
  AzureBlobStorageConnectionProfileCredentials,
  AzureDataLakeConnectionProfileCredentials,
  CassandraConnectionProfileCredentials,
  ConnectionProfile,
  ConnectionProfileType,
  ConnectionProfileCredentials,
  GcpConnectionProfileCredentials,
  JdbcConnectionProfileCredentials,
} from 'api-gen/api';

export type ConnectionProfileFormProps = {
  profile: ConnectionProfile;
};

export function isS3Credential(
  cred?: ConnectionProfileCredentials
): cred is AmazonConnectionProfileCredentials {
  if (!cred) return false;
  return cred && cred.type === ConnectionProfileType.Amazon;
}

export function isJDBCCredential(
  cred?: ConnectionProfileCredentials
): cred is JdbcConnectionProfileCredentials {
  if (!cred) return false;
  return cred.type === ConnectionProfileType.Jdbc;
}

export function isGCPCredential(
  cred?: ConnectionProfileCredentials
): cred is GcpConnectionProfileCredentials {
  if (!cred) return false;
  return cred.type === ConnectionProfileType.Gcp;
}

export function isCassandraCredential(
  cred?: ConnectionProfileCredentials
): cred is CassandraConnectionProfileCredentials {
  if (!cred) return false;
  return cred.type === ConnectionProfileType.Cassandra;
}

export function isAzureDataLakeCredential(
  cred?: ConnectionProfileCredentials
): cred is AzureDataLakeConnectionProfileCredentials {
  if (!cred) return false;
  return cred.type === ConnectionProfileType.AzureDataLake;
}

export function isAzureBlobStorageCredential(
  cred?: ConnectionProfileCredentials
): cred is AzureBlobStorageConnectionProfileCredentials {
  if (!cred) return false;
  return cred.type === ConnectionProfileType.AzureBlobStorage;
}
