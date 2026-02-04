import { QueryClient } from '@tanstack/react-query';
import { AxiosInstance } from 'axios';
import { AuthContext } from 'lib/useAuth';
import { Api, createApi } from 'query/api';

const inMemoryQueryClient: QueryClient = new QueryClient();
let api: Api | null = null;
let auth: AuthContext = {
  authenticated: false,
  authorized: false,
  authToken: 'no-token',
  authTokenExpiresAt: 0,
  error: null,
  hasPermission: () => false,
  hasAPermission: () => false,
  isAdmin: false,
  loading: false,
  logout: () => undefined,
  user: {
    sub: '',
    emailVerified: false,
    preferredUsername: 'nobody',
  },
};

export function getQueryClient(): QueryClient {
  return inMemoryQueryClient;
}

export function setApi(token: string, axiosInstance?: AxiosInstance) {
  api = createApi(token, axiosInstance);
}

export function getApi(): Api {
  if (!api) {
    api = createApi('fake-token-on-init');
  }
  return api;
}

export function getAuth(): AuthContext {
  return auth;
}

// Yes, somebody could abuse this to show buttons in the client, but they can do that
// with context too...                           6 of 💩 ¯\_(ツ)_/¯ a half-dozen of 💩
export function setAuth(newAuth: AuthContext) {
  auth = newAuth;
}

export function customName(name: string | undefined): string {
  return name || 'Unknown';
}
