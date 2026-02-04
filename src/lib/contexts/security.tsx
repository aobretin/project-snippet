import React, { PropsWithChildren } from 'react';

export const SecurityContext = React.createContext<string[]>([]);

interface IWithPermissionRequirementsProps {
  requiredPermission: string[];
}

export const SecurityProvider: React.FC<PropsWithChildren<IWithPermissionRequirementsProps>> = ({
  children,
  requiredPermission,
}) => {
  return <SecurityContext.Provider value={requiredPermission}>{children}</SecurityContext.Provider>;
};
