import { createMessages } from 'lib/createMessages';

const prefix = 'components.connectors.cassandra';
export const messages = createMessages({
  prefix,
  messages: {
    host: {
      defaultMessage: 'Host',
      description: 'Host label',
    },
    hostRequiredError: {
      defaultMessage: 'Host is required',
      description: 'Error: Host is required',
    },
    port: {
      defaultMessage: 'Port',
      description: 'port label',
    },
    portRequiredError: {
      defaultMessage: 'Port is required',
      description: 'Error: Port is required',
    },
    keyspace: {
      defaultMessage: 'Keyspace',
      description: 'port label',
    },
    keyspaceRequiredError: {
      defaultMessage: 'Keyspace is required',
      description: 'Error: Keyspace is required',
    },
    dbTable: {
      defaultMessage: 'table name',
      description: 'table name label',
    },
    dbTableNameRequiredError: {
      defaultMessage: 'Table name is required',
      description: 'Error: table name is required',
    },
    dbTableNameInvalidError: {
      defaultMessage:
        'The table name must start with a valid character and cannot contain special characters other than .(dot), _(underscore) or @(at sign)',
      description: 'Error: table name is invalid',
    },
    username: {
      defaultMessage: 'username',
      description: 'username label',
    },
    usernameRequiredError: {
      defaultMessage: 'Username is required',
      description: 'username error',
    },
    password: {
      defaultMessage: 'password',
      description: 'password label',
    },
    passwordRequiredError: {
      defaultMessage: 'password is required',
      description: 'Error: password is required',
    },
    whereClause: {
      defaultMessage: 'Where',
      description: 'Where clause label',
    },
  },
});
