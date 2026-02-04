import React, { useContext } from 'react';

type AppLoadingContext = {
  loading: boolean;
  setLoading: (loading: boolean) => void;
};
export const appLoadingContext = React.createContext<AppLoadingContext>({
  loading: false,
  setLoading: () => {
    /**/
  },
});
export const useAppLoadingContext = (): AppLoadingContext => useContext(appLoadingContext);
