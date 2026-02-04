import { AuthContext, DataEmbassyPermissions } from 'lib/useAuth';

export const defaultMockAuth: AuthContext = {
  authenticated: true,
  authorized: true,
  authToken: 'token',
  authTokenExpiresAt: 1,
  error: null,
  hasAPermission: vi.fn(),
  hasPermission: vi.fn(),
  isAdmin: true,
  loading: false,
  logout: vi.fn(),
  user: {
    sub: 'test',
    emailVerified: true,
    preferredUsername: 'admin',
    roles: [DataEmbassyPermissions.CanAdministerSystem],
    groups: [],
    fullName: 'Admin',
    email: 'admin@test.com',
    jwtExpiration: 1,
  },
};
