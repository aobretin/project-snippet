import React, { useContext, PropsWithChildren } from 'react';

import { AuthContextProvider } from 'lib/useAuth';
import { SecurityContext } from 'lib/contexts/security';

interface PermissionWrapperProps extends PropsWithChildren {
  onMissingPermission?: React.ReactNode;
}

export const PermissionWrapper: React.FC<PermissionWrapperProps> = ({
  children,
  onMissingPermission,
}) => {
  const roles = useContext(SecurityContext);
  const { user, isAdmin } = useContext(AuthContextProvider);
  const hasRegularPermission = user?.roles?.find((role) => roles.includes(role));
  const hasPermission = isAdmin || hasRegularPermission;

  if (!hasPermission) {
    return onMissingPermission ?? null;
  }

  return children;
};
