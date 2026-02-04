import {
  AbstractTransformation,
  ApiEndpoint,
  CassandraEndpoint,
  ConnectionProfileEndpoint,
  DeidentifyEndpoint,
  IcebergEndpoint,
  JdbcEndpoint,
  JobExportEndpoint,
  KafkaEndpoint,
  LinkedTransformation,
  LocalFileEndpoint,
  LocalFileExportEndpoint,
  MasterIndexEndpoint,
  PseudonymizedVariantTwinConfig,
  RemoteEndpoint,
  SimulateEndpoint,
  SynthesisColumnConfig,
  SynthesizeEndpoint,
  SyntheticVariantTwinConfig,
  Transformation,
  VariantTwin,
} from 'api-gen/api';

export const ROW_RDDID_ID = '1bfcba71-61f6-49bb-bea6-96410418134b';

export const VARIANT_TWIN_SIMULATE = 'VARIANT_TWIN_SIMULATE';

export const PRIMITIVE_TYPES_OPTIONS = [
  {
    label: 'String',
    value: 'string',
  },
  {
    label: 'Boolean',
    value: 'boolean',
  },
  {
    label: 'Double',
    value: 'double',
  },
  {
    label: 'Float',
    value: 'float',
  },
  {
    label: 'Integer',
    value: 'int',
  },
  {
    label: 'Long',
    value: 'long',
  },
  {
    label: 'Bytes',
    value: 'bytes',
  },
];

export const COMPLEX_TYPES_OPTIONS = [
  {
    label: 'Array',
    value: 'array',
  },
  {
    label: 'Fixed',
    value: 'fixed',
  },
];

export const typeOptions = PRIMITIVE_TYPES_OPTIONS.concat(COMPLEX_TYPES_OPTIONS);

export interface SchemaFieldComplexType {
  type: string;
  logicalType: string;
}

export type SchemaFieldType = string | SchemaFieldComplexType | (string | SchemaFieldComplexType)[];

export interface SchemaFieldRaw {
  name: string;
  type: string[];
  action: SynthesisColumnConfig;
}

export type VariantTwinsWithEvaluation =
  | PseudonymizedVariantTwinConfig
  | SyntheticVariantTwinConfig;

export interface VariantTwinWithGenericConfig<T> extends Omit<VariantTwin, 'config'> {
  config: T;
}

export type ConnectionType =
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
  | MasterIndexEndpoint
  | RemoteEndpoint
  | SimulateEndpoint
  | SynthesizeEndpoint;

export type PseudonymizedTransformation = (Transformation | LinkedTransformation) &
  AbstractTransformation;

export enum TRANSFORMATION_TYPES {
  LINKED_TRANSFORMATION = 'LINKED_TRANSFORMATION',
  TRANSFORMATION = 'TRANSFORMATION',
}

export interface PseudonymizedVariantTwinWithCorrectTranformations
  extends PseudonymizedVariantTwinConfig {
  transformations: PseudonymizedTransformation[];
}

export interface PseudonymizedVariantTwin extends VariantTwin {
  config: PseudonymizedVariantTwinWithCorrectTranformations;
}
