import { AuthContextProvider } from 'lib/useAuth';
import React, { useContext, PropsWithChildren } from 'react';

export const PrivateRoute: React.FC<PropsWithChildren> = ({ children }) => {
  const { authenticated } = useContext(AuthContextProvider);

  return authenticated ? children : null;
};
