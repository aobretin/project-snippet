import React, { ReactNode, useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import { ThemeProvider } from '@material-tailwind/react';
import { CustomRouteProvider } from './router';
import { IntlProvider } from 'react-intl';
import { QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider as OIDCAuthProvider } from 'react-oidc-context';

import { keycloakConfig } from './keycloak';
import './assets/fonts/roboto/roboto.css';
import './styles/index.css';
import { intlSettings } from './locale';
import { client } from './query';
import { createApi, Provider as ApiProvider, getAxios } from './query/api';
import { NotificationsProvider } from 'lib/contexts/notifications';
import { AuthContext, AuthContextProvider, useKeycloakAuth, useSnowflakeAuth } from 'lib/useAuth';
import { Loader } from 'components/Loader/Loader';
import { BreadcrumbsProvider } from 'components/Breadcrumbs/Breadcrumbs';
import { getAuthType } from 'query/system/queries';
import { ApiAuthenticationType } from 'api-gen/api';
import { getApi, setApi, setAuth } from 'router/utils';

const RootProvider = ({ auth }: { auth: AuthContext }) => {
  const { authToken, user, error, authorized } = auth;

  useEffect(() => {
    setApi(auth.authToken || 'invalid-token', getAxios());
    setAuth(auth);
  }, [auth]);

  if (error) {
    return <div>There was an error trying to reach the Auth server.</div>;
  }

  if (!user || !authorized || !authToken) {
    return <Loader />;
  }

  return (
    <ApiProvider api={getApi()}>
      <QueryClientProvider client={client}>
        <AuthContextProvider.Provider value={auth}>
          <NotificationsProvider>
            <ThemeProvider>
              <BreadcrumbsProvider>
                <CustomRouteProvider />
              </BreadcrumbsProvider>
            </ThemeProvider>
          </NotificationsProvider>
        </AuthContextProvider.Provider>
      </QueryClientProvider>
    </ApiProvider>
  );
};

/**
 * Snowflake
 */

const SnowflakeAuthProvider = () => {
  const auth = useSnowflakeAuth();
  return <RootProvider auth={auth} />;
};

/**
 * Keycloak
 */

const KeycloakAuthWrapper = ({ children }: { children: (auth: AuthContext) => ReactNode }) => {
  const auth = useKeycloakAuth();
  return children(auth);
};

// KeycloakAuthProvider uses KeycloakAuthWrapper because we must call useKeycloakAuth from _within_ OIDCAuthProvider.
const KeycloakAuthProvider = () => {
  return (
    <OIDCAuthProvider {...keycloakConfig}>
      <KeycloakAuthWrapper>{(auth) => <RootProvider auth={auth} />}</KeycloakAuthWrapper>
    </OIDCAuthProvider>
  );
};

/**
 * Authentication Switch
 */

const AbstractAuthProvider = () => {
  const [authType, setAuthType] = useState<ApiAuthenticationType | null>(null);

  useEffect(() => {
    const queryAuthType = async () => {
      const unauthenticatedApi = createApi('fake-token');
      const query = getAuthType(unauthenticatedApi);
      const result = await client.fetchQuery(query);
      setAuthType(result.data.apiAuthenticationType);
    };

    queryAuthType();
  }, []);

  if (!authType) {
    return <Loader />;
  }

  if (authType === ApiAuthenticationType.Keycloak) {
    return <KeycloakAuthProvider />;
  }
  if (authType === ApiAuthenticationType.Snowflake) {
    return <SnowflakeAuthProvider />;
  }
  throw new Error('invalid authentication type');
};

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

root.render(
  <React.StrictMode>
    <IntlProvider {...intlSettings}>
      <AbstractAuthProvider />
    </IntlProvider>
  </React.StrictMode>
);
