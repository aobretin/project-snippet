import { NO_VALUE_PLACEHOLDER } from './constants';
import { MetaDataCategory, Role, RoleRepresentation, User } from 'api-gen';

export const extractGroupsValuesAndJoin = (groups?: string[]): string => {
  if (!groups?.length) return NO_VALUE_PLACEHOLDER;

  return groups.map((group) => group.slice(1)).join(', ');
};

export const extractRolesValuesAndJoin = (roles?: Role[]): string => {
  if (!roles?.length) return NO_VALUE_PLACEHOLDER;

  return roles.map((role) => role.name).join(', ');
};

export const makeGroupOptions = (groups?: string[]) => {
  if (!groups?.length) return NO_VALUE_PLACEHOLDER;

  return groups.map((group) => {
    const groupToDisplay = group.slice(1, group.length);
    const capitalizedGroup = groupToDisplay.charAt(0).toUpperCase() + groupToDisplay.slice(1);
    return {
      key: group,
      label: capitalizedGroup,
      value: group,
    };
  });
};

export const makeRoleOptions = (roles?: RoleRepresentation[]) => {
  if (!roles?.length) return NO_VALUE_PLACEHOLDER;

  return roles.map((role) => ({
    key: role.name,
    label: role.name,
    value: role.name,
    id: role.id,
  }));
};

export const makeUsersOptions = (users?: User[]) => {
  if (!users?.length) return NO_VALUE_PLACEHOLDER;

  return users.map((user) => {
    const capitalizedUser = user.username.charAt(0).toUpperCase() + user.username.slice(1);

    return {
      key: capitalizedUser,
      label: capitalizedUser,
      value: capitalizedUser,
      id: user.id,
    };
  });
};

export const makeMetaDataOptions = (metaData?: MetaDataCategory[]) => {
  if (!metaData?.length) return [];

  return metaData.map((data) => {
    return {
      key: data.id,
      label: data.value,
      value: data.value,
      id: data.id,
    };
  });
};
