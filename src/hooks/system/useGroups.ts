import { AuthContextProvider } from 'lib/useAuth';
import { useGetGroups } from 'query/system/queries';
import { useContext } from 'react';

export const useGroups = (): { key: string; label: string; value: string }[] => {
  const { data } = useGetGroups();
  const { user } = useContext(AuthContextProvider);

  const { groups = [] } = user ?? {};

  const allGroups = data?.data?.groups;

  return (allGroups ?? groups).map((group: string) => {
    const groupToDisplay = group.includes('/') ? group.slice(1, group.length) : group;
    const capitalizedGroup = groupToDisplay.charAt(0).toUpperCase() + groupToDisplay.slice(1);
    return {
      key: group,
      label: capitalizedGroup,
      value: group,
    };
  });
};
