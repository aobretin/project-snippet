import { AuthProviderProps } from 'react-oidc-context';

const host = import.meta.env.VITE_REACT_APP_URL ?? location.origin;
export const keycloakConfig: AuthProviderProps = {
  authority: `${
    import.meta.env.VITE_REACT_APP_KEYCLOAK_SERVER_URL ?? location.origin
  }/auth/realms/data-embassy`,
  client_id: 'data-embassy',
  redirect_uri: host,
  post_logout_redirect_uri: host,
};
