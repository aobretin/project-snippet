import { createMessages } from 'lib/createMessages';

const prefix = 'components.connectors.jdbc';
export const messages = createMessages({
  prefix,
  messages: {
    jdbcUrl: {
      defaultMessage: 'JDBC URL',
      description: 'JDBC url label',
    },
    username: {
      defaultMessage: 'Username',
      description: 'JDBC username label',
    },
    password: {
      defaultMessage: 'Password',
      description: 'JDBC password label',
    },
    schema: {
      defaultMessage: 'Schema Name',
      description: 'JDBC schema name label',
    },
    table: {
      defaultMessage: 'Table Name',
      description: 'JDBC table name label',
    },
    whereClause: {
      defaultMessage: 'Where',
      description: 'Where clause label',
    },
    whereClauseError: {
      defaultMessage:
        'We could not verify the validity of the provided where clause. Please check it and try again.',
      description: 'An error that is shown when the user provides an invalid where clause',
    },
    jdbcUrlRequiredError: {
      defaultMessage: 'JDBC URL is required',
      description: 'Error: JDBC url is required',
    },
    jdbcUsernameRequiredError: {
      defaultMessage: 'JDBC username is required',
      description: 'Error: JDBC username is required',
    },
    jdbcPasswordRequiredError: {
      defaultMessage: 'JDBC password is required',
      description: 'Error: JDBC password is required',
    },
    jdbcTableNameRequiredError: {
      defaultMessage: 'JDBC table name is required',
      description: 'Error: JDBC table name is required',
    },
    jdbcTableNameInvalidError: {
      defaultMessage:
        'The table name must start with a valid character and cannot contain special characters other than .(dot), _(underscore) or @(at sign)',
      description: 'Error: JDBC table name is invalid',
    },
    testConnectionSuccess: {
      defaultMessage: 'Connection established successfully',
      description: 'Test connection success message',
    },
    testConnectionError: {
      defaultMessage: 'Connection could not be established',
      description: 'Test connection error message',
    },
    testConnectionInvalidSchema: {
      defaultMessage: 'We could not verify if the desired schema exists. Please confirm it exists',
      description: 'Test connection success false message',
    },
    testConnectionButton: {
      defaultMessage: 'Test Connection',
      description: 'Test connection button label',
    },
  },
});
