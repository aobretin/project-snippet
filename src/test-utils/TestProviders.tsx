// There is still a discrepancy between the test and the real app axios versions.
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
import { IntlProvider } from 'react-intl';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@material-tailwind/react';
import { intlSettings } from '../locale';
import { NotificationsProvider } from '../lib/contexts/notifications';
import { AuthProvider as OIDCAuthProvider } from 'react-oidc-context';
import { createApi, Provider as ApiProvider, Api } from 'query/api';
import { AuthContext, AuthContextProvider } from 'lib/useAuth';
import { defaultMockAuth } from './mocks/auth';
import { EulaStatus, MetaData } from 'api-gen/api';
import { AxiosResponse } from 'axios';

interface TestProvidersProps {
  children: React.ReactNode;
  mockAuth?: AuthContext;
  mockToken?: string;
  eulaStatus?: EulaStatus;
  agreement?: string;
  groups?: string[];
  metaData?: MetaData[];
}

export function mockResponse<T>(data: T) {
  return {
    data: data,
    status: 200,
    statusText: 'Good!',
    headers: {},
    config: {},
  } as AxiosResponse<T>;
}

vi.mock('react-oidc-context', () => ({
  AuthProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

const Component = ({
  children,
  api,
  eulaStatus,
  groups,
  agreement,
  metaData,
}: {
  children: React.ReactNode;
  api: Api;
  eulaStatus: EulaStatus;
  agreement: string;
  groups: string[];
  metaData: MetaData[];
}) => {
  const eulaGetStatus = vi.spyOn(api.eula, 'getStatus');
  const eulaGetAgreement = vi.spyOn(api.eula, 'getLatest');
  const metaDataGet = vi.spyOn(api.metaData, 'getMetaData');
  const groupsGet = vi.spyOn(api.system, 'getGroups');

  eulaGetStatus.mockResolvedValue(mockResponse({ eula: eulaStatus }));
  eulaGetAgreement.mockResolvedValue(mockResponse({ agreement: { agreement } }));
  metaDataGet.mockResolvedValue(
    mockResponse({ content: metaData, totalElements: metaData.length })
  );
  groupsGet.mockResolvedValue(mockResponse({ groups }));

  return <ThemeProvider>{children}</ThemeProvider>;
};

export default function TestProviders({
  children,
  mockToken = 'fake-token',
  mockAuth = defaultMockAuth,
  eulaStatus = EulaStatus.Accepted,
  agreement = 'agreement',
  groups = [],
  metaData = [],
}: TestProvidersProps) {
  const api = createApi(mockToken);

  return (
    <IntlProvider {...intlSettings}>
      <QueryClientProvider client={new QueryClient()}>
        <OIDCAuthProvider {...{}}>
          <ApiProvider api={api}>
            <AuthContextProvider.Provider value={mockAuth}>
              <NotificationsProvider>
                <Component
                  api={api}
                  eulaStatus={eulaStatus}
                  agreement={agreement}
                  groups={groups}
                  metaData={metaData}
                >
                  {children}
                </Component>
              </NotificationsProvider>
            </AuthContextProvider.Provider>
          </ApiProvider>
        </OIDCAuthProvider>
      </QueryClientProvider>
    </IntlProvider>
  );
}
