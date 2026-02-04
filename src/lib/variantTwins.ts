import { JdbcEndpoint } from 'api-gen';
import { LocalFileEndpoint, LocalFileExportEndpoint, RemoteEndpoint } from 'api-gen/api';
import { EndpointType } from 'models/connectors';
import {
  ConnectionType,
  SchemaFieldComplexType,
  SchemaFieldType,
  typeOptions,
} from 'models/variantTwins';
import { NO_VALUE_PLACEHOLDER } from './constants';

function getSingleFieldType(fieldType: string | SchemaFieldComplexType): string {
  if ((fieldType as SchemaFieldComplexType).type) {
    return (fieldType as SchemaFieldComplexType).type;
  }
  return fieldType as string;
}

export function uppercaseFirstLetter(type: string | SchemaFieldComplexType): string {
  const stringToFormat = typeof type === 'string' ? type : type.type;
  return stringToFormat.charAt(0).toUpperCase() + stringToFormat.slice(1);
}

export const isLogicalType = (type: SchemaFieldType): boolean => {
  const typeToCheck = Array.isArray(type) ? type.find((t) => t !== null) : type;
  return !!(typeToCheck as SchemaFieldComplexType).logicalType;
};

export const isComplexType = (type: SchemaFieldType): boolean => {
  return !!(type as SchemaFieldComplexType).type;
};

export function getRawSimpleType(fieldType: SchemaFieldType): SchemaFieldType {
  const extractedType = (
    Array.isArray(fieldType) ? fieldType.find((t) => t !== null) : fieldType
  ) as SchemaFieldType;

  if (isLogicalType(extractedType) || isComplexType(extractedType)) {
    return getSingleFieldType(extractedType as string | SchemaFieldComplexType);
  }

  return extractedType;
}

export function getFieldType(fieldType: SchemaFieldType): string {
  return Array.isArray(fieldType)
    ? `[${fieldType
        .map((typeElement) => {
          const fullType = typeElement === 'int' ? 'integer' : typeElement;
          return uppercaseFirstLetter(fullType);
        })
        .join(', ')}]`
    : uppercaseFirstLetter(getSingleFieldType(fieldType === 'int' ? 'integer' : fieldType));
}

export function getLogicalType(type: SchemaFieldType): string | null {
  if (Array.isArray(type)) {
    const typeWithLogicalType = type.find(
      (fieldType) => (fieldType as SchemaFieldComplexType).logicalType
    );
    return typeWithLogicalType
      ? uppercaseFirstLetter((typeWithLogicalType as SchemaFieldComplexType).logicalType)
      : null;
  }

  return (type as SchemaFieldComplexType).logicalType
    ? uppercaseFirstLetter((type as SchemaFieldComplexType).logicalType)
    : null;
}

export const determineFinalRenderType = (fieldType: SchemaFieldType): SchemaFieldType | string => {
  const rawSimpleType = getRawSimpleType(fieldType);
  const prettySimpleType =
    Object.values(typeOptions).find((primitiveType) => primitiveType.value === rawSimpleType)
      ?.label ?? rawSimpleType;

  return isLogicalType(fieldType)
    ? `${prettySimpleType} | ${getLogicalType(fieldType)}`
    : prettySimpleType;
};

export const getDestination = (endpoint: ConnectionType): string => {
  switch (endpoint?.type) {
    case EndpointType.DATABASE: {
      const { url, dbSchema, dbTable } = endpoint as JdbcEndpoint;
      return dbSchema ? `${url} (${dbSchema},${dbTable})` : `${url} (${dbTable})`;
    }
    case EndpointType.FILE: {
      const { name } = endpoint as LocalFileEndpoint;
      return `CSV :: ${name}`;
    }
    case EndpointType.FILE_EXPORT: {
      const { options } = endpoint as LocalFileExportEndpoint;
      return `${options.type} :: Local Storage`;
    }
    case EndpointType.CASSANDRA: {
      return 'Cassandra';
    }
    case EndpointType.REMOTE: {
      const endpointRemote = endpoint as RemoteEndpoint;
      if (/(adl:\/\/|abfss:\/\/)/.test(endpointRemote.path)) {
        return 'Azure Data Lake';
      }
      if (endpointRemote.path.startsWith('wasbs://')) {
        return 'Azure Blob Storage';
      }
      if (endpointRemote.path.startsWith('s3a://')) {
        return 'Amazon S3';
      }
      if (endpointRemote.path.startsWith('gs://')) {
        return 'GCP';
      }
    }
  }
  return NO_VALUE_PLACEHOLDER;
};
