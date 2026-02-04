import {
  createContext,
  Reducer,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from 'react';
import { useAuth as useOIDCAuth } from 'react-oidc-context';
import { User } from 'api-gen/api';
import { createApi, getAxios } from 'query/api';
import { sanitizeGroupName } from './utils';

export enum DataEmbassyPermissions {
  // admin
  CanAdministerSystem = 'PERMISSION_admin',
  // core permissions
  CanWriteDataSets = 'PERMISSION_dataSets_WRITE',
  CanWriteDataSources = 'PERMISSION_dataSources_WRITE',
  CanWriteDataTransformers = 'PERMISSION_dataTransformers_WRITE',
  CanWriteVariantTwins = 'PERMISSION_variantTwins_WRITE',
  CanApproveVariantTwins = 'PERMISSION_variantTwins_APPROVE',
  CanReversePseudonym = 'PERMISSION_pseudonym_READ',
  CanGenerateSyntheticData = 'PERMISSION_syntheticData',
  // governance permissions
  CanApproveDataTransformers = 'PERMISSION_dataTransformers_APPROVE',
  CanManageChangeRequests = 'PERMISSION_changeRequests_WRITE',
  CanManageProtectionRules = 'PERMISSION_protectionRules_WRITE',
  CanManageRiskScoreProfiles = 'PERMISSION_riskScoreProfile_WRITE',
  CanManageTagAssignmentRules = 'PERMISSION_tagAssignmentRules_WRITE',
  CanManagePseudonymKeys = 'PERMISSION_pseudonymKeys',
  CanManageAudit = 'PERMISSION_audit_WRITE',
  CanManageDetectionProfiles = 'PERMISSION_detectionProfiles',
  CanApproveDetectionProfiles = 'PERMISSION_detectionProfiles_APPROVE',
  CanManageClassificationProfiles = 'PERMISSION_classificationProfiles',
  CanApproveClassificationProfiles = 'PERMISSION_classificationProfiles_APPROVE',
  CanManagePolicy = 'PERMISSION_policy',
  CanApprovePolicy = 'PERMISSION_policy_APPROVE',
  // administrative
  CanManageRoles = 'PERMISSION_rolesAndPermissions_WRITE',
  CanManageTags = 'PERMISSION_tagManagement_WRITE',
  CanManageConnectionProfiles = 'PERMISSION_connectionProfiles',
}

export enum DataEmbassyPermissionsS3 {
  // admin
  CanAdministerSystem = 'PERMISSION_admin',
  // core permissions
  CanWriteDataSources = 'PERMISSION_dataSources_WRITE',
  CanGenerateSyntheticData = 'PERMISSION_syntheticData',
  // governance permissions
  CanManageAudit = 'PERMISSION_audit_WRITE',
  // administrative
  CanManageRoles = 'PERMISSION_rolesAndPermissions_WRITE',
  CanManageTags = 'PERMISSION_tagManagement_WRITE',
  CanManageConnectionProfiles = 'PERMISSION_connectionProfiles',
}

export enum DataEmbassyRoles {
  TransformerApprover = 'Transformer Approver',
  SystemAnalyst = 'System Analyst',
  PseudonymReverser = 'Pseudonym Reverser',
  PrivacyManager = 'Privacy Manager',
  PrivacyEngineer = 'Privacy Engineer',
  PrivacyAnalyst = 'Privacy Analyst',
  KeyManager = 'Key Manager',
  DataSteward = 'Data Steward',
  DataCataloger = 'Data Cataloger',
  Auditor = 'Auditor',
}

export enum DataEmbassyRolesS3 {
  SystemAnalyst = 'System Analyst',
  DataSteward = 'Data Steward',
  DataCataloger = 'Data Cataloger',
  Auditor = 'Auditor',
}

export const DataEmbassyPermissionsSortedWithCategories = {
  core: [
    DataEmbassyPermissions.CanWriteDataSets,
    DataEmbassyPermissions.CanWriteVariantTwins,
    DataEmbassyPermissions.CanReversePseudonym,
  ],
  governance: [
    DataEmbassyPermissions.CanApproveVariantTwins,
    DataEmbassyPermissions.CanManageChangeRequests,
    DataEmbassyPermissions.CanManageProtectionRules,
    DataEmbassyPermissions.CanManageRiskScoreProfiles,
    DataEmbassyPermissions.CanManageTagAssignmentRules,
    DataEmbassyPermissions.CanManagePseudonymKeys,
    DataEmbassyPermissions.CanManageAudit,
    DataEmbassyPermissions.CanManageDetectionProfiles,
    DataEmbassyPermissions.CanApproveDetectionProfiles,
    DataEmbassyPermissions.CanManageClassificationProfiles,
    DataEmbassyPermissions.CanApproveClassificationProfiles,
    DataEmbassyPermissions.CanManagePolicy,
    DataEmbassyPermissions.CanApprovePolicy,
  ],
  administration: [
    DataEmbassyPermissions.CanManageTags,
    DataEmbassyPermissions.CanManageRoles,
    DataEmbassyPermissions.CanManageConnectionProfiles,
  ],
};

export const DataEmbassyPermissionsSortedWithCategoriesS3 = {
  core: [
    DataEmbassyPermissions.CanWriteDataSources,
    DataEmbassyPermissions.CanGenerateSyntheticData,
  ],
  governance: [DataEmbassyPermissions.CanManageAudit],
  administration: [
    DataEmbassyPermissions.CanManageTags,
    DataEmbassyPermissions.CanManageRoles,
    DataEmbassyPermissions.CanManageConnectionProfiles,
  ],
};

export const DataEmbassyPermissionsSortedWithCategoriesUnstructured = {
  core: [],
  governance: [
    DataEmbassyPermissions.CanManageAudit,
    DataEmbassyPermissions.CanManageDetectionProfiles,
    DataEmbassyPermissions.CanApproveDetectionProfiles,
    DataEmbassyPermissions.CanManageClassificationProfiles,
    DataEmbassyPermissions.CanApproveClassificationProfiles,
    DataEmbassyPermissions.CanManagePolicy,
    DataEmbassyPermissions.CanApprovePolicy,
  ],
  administration: [DataEmbassyPermissions.CanManageRoles],
};

export const JWT_ACCESS_COOKIE = 'anonos_access_jwt';
export const ANONOS_REFRESH_COOKIE_NAME = 'anonos_refresh_jwt';
export const NOT_AUTHORIZED = 'NOT_AUTHORIZED';
export const LOGIN_FAILED = 'LOGIN_FAILED';
export const ACCOUNT_NOT_CONFIGURED = 'ACCOUNT_NOT_CONFIGURED';
export const REFRESH_FAILED = 'REFRESH_FAILED';
export const SESSION_EXPIRED = 'SESSION_EXPIRED';

const fiveDays = 1000 * 60 * 60 * 24 * 5; // 5 days in milliseconds

export interface OIDCUser {
  sub: string;
  email_verified: boolean;
  preferred_username: string;
  dataembassy?: {
    roles?: string[];
    groups?: string[];
  };
  given_name?: string;
  family_name?: string;
  email?: string;
  exp?: number;
}

export interface AuthContext {
  authenticated: boolean;
  authorized: boolean;
  authToken: string | null;
  authTokenExpiresAt: number | null;
  error: null | string;
  hasAPermission: (permissionList: DataEmbassyPermissions[]) => boolean;
  hasPermission: (permission: DataEmbassyPermissions) => boolean;
  isAdmin: boolean;
  loading: boolean;
  logout: (sessionExpired?: boolean) => void;
  user: null | UserData;
  disableLogout?: boolean;
}

export const defaultAuthContext: AuthContext = {
  authenticated: false,
  authorized: false,
  authToken: null,
  authTokenExpiresAt: null,
  error: null,
  hasAPermission: () => false,
  hasPermission: () => false,
  isAdmin: false,
  loading: false,
  logout: () => undefined,
  user: null,
};

export const AuthContextProvider = createContext<AuthContext>(defaultAuthContext);

export function getCurrentAuthContext() {
  // get current auth context
}

export interface UserData {
  sub: string;
  emailVerified: boolean;
  preferredUsername: string;
  roles?: DataEmbassyPermissions[];
  groups?: string[];
  fullName?: string;
  email?: string;
  jwtExpiration?: number;
}

interface AuthState {
  error: null | string;
  initializing: boolean;
  authToken: null | string;
  authTokenExpiresAt: null | number;
  loggingOut: boolean;
  user: null | UserData;
}

const initState = (): AuthState => ({
  error: null,
  // Initializing should always start true. An useEffect makes sure to update it
  initializing: true,
  authToken: null,
  authTokenExpiresAt: null,
  loggingOut: false,
  user: null,
});

const mapToUserData = (user: OIDCUser): UserData => {
  // remove trailing slash from groups
  const groups = user.dataembassy?.groups?.map(sanitizeGroupName) || [];

  return {
    emailVerified: user.email_verified,
    preferredUsername: user.preferred_username,
    sub: user.sub,
    email: user.email,
    roles: (user.dataembassy?.roles || []) as DataEmbassyPermissions[],
    groups,
    fullName: `${user.given_name} ${user.family_name}`.trim(),
    jwtExpiration: user?.exp,
  };
};

const stateReducer: Reducer<AuthState, Record<string, unknown>> = (
  state,
  deltaState
): AuthState => ({
  ...state,
  ...deltaState,
});

export const useKeycloakAuth = (): AuthContext => {
  // leaving the `state` variable as it is sometimes useful in debugging
  const [state, setState] = useReducer(stateReducer, initState());
  const { error, initializing, authTokenExpiresAt, loggingOut, user } = state;
  const {
    isLoading,
    isAuthenticated,
    signinRedirect,
    signoutRedirect,
    startSilentRenew,
    user: userManager,
  } = useOIDCAuth();

  useEffect(() => {
    const signIn = async () => {
      try {
        await signinRedirect();
      } catch (err) {
        setState({
          error: err,
          initializing: false,
        });
        throw err;
      }
    };

    if (!userManager?.access_token && initializing && !isLoading && !error) {
      signIn();
    } else if (userManager?.access_token && !isAuthenticated && initializing) {
      // token exists but is not valid
      if ((userManager?.expires_at || 0) * 1000 < +new Date()) {
        // refresh token is expired, request login
        signIn();
      } else {
        // refresh token can be renewed
        startSilentRenew();
      }
    } else if (userManager?.access_token) {
      setState({
        user: mapToUserData(userManager?.profile as OIDCUser),
        error: null,
        initializing: false,
        authTokenExpiresAt: userManager?.expires_at,
        authToken: userManager?.access_token,
      });
    }
  }, [
    userManager,
    initializing,
    signinRedirect,
    isLoading,
    error,
    startSilentRenew,
    isAuthenticated,
  ]);

  useEffect(() => {
    if (loggingOut) {
      signoutRedirect();
      setState({ user: null, authToken: null, authTokenExpiresAt: null, loggingOut: false });
    }
  }, [loggingOut, signoutRedirect]);

  const _hasPermission = useCallback(
    (permission: DataEmbassyPermissions) =>
      user?.roles?.find((r) => r === permission) !== undefined,
    [user]
  );

  const isAdmin = useMemo(
    () => _hasPermission(DataEmbassyPermissions.CanAdministerSystem),
    [_hasPermission]
  );

  const hasPermission = useCallback(
    (permission: DataEmbassyPermissions) => isAdmin || _hasPermission(permission),
    [_hasPermission, isAdmin]
  );

  const hasAPermission = useCallback(
    (permissionList: DataEmbassyPermissions[]) => isAdmin || permissionList.some(_hasPermission),
    [isAdmin, _hasPermission]
  );

  const logout = useCallback(
    (sessionExpired = false) => {
      setState({
        loggingOut: true,
        error: sessionExpired ? SESSION_EXPIRED : null,
      });
    },
    [setState]
  );

  return {
    authenticated: isAuthenticated,
    authorized: isAuthenticated,
    authToken: userManager?.access_token || null,
    authTokenExpiresAt,
    error,
    hasAPermission,
    hasPermission,
    isAdmin,
    loading: isLoading,
    logout: logout,
    user,
  };
};

/**
 * Snowflake Auth
 */

function snowflakeToUserData(user: User | null, expiresAt: number): UserData | null {
  if (!user) return null;
  return {
    sub: user.id,
    emailVerified: true,
    preferredUsername: user.username,
    fullName: `${user.firstName} ${user.lastName}`,
    roles: [...user.permissions] as unknown as DataEmbassyPermissions[],
    groups: user.groups.map((g) => g.substring(1)),
    jwtExpiration: expiresAt / 1000, // jwt uses seconds, not ms
  };
}

export const useSnowflakeAuth = (): AuthContext => {
  const [user, setUser] = useState<User | null>(null);
  const [expiresAt] = useState(Date.now() + fiveDays);

  useEffect(() => {
    const fetchUserFn = async () => {
      const api = createApi('fake-token', getAxios());
      const result = await api.users.getCurrentUser();
      setUser(result.data);
    };

    fetchUserFn();
  }, []);

  const abstractUser = useMemo(() => snowflakeToUserData(user, expiresAt), [user, expiresAt]);

  const _hasPermission = useCallback(
    (permission: DataEmbassyPermissions): boolean => {
      if (!abstractUser) return false;
      return (abstractUser.roles ?? []).includes(permission);
    },
    [abstractUser]
  );

  const isAdmin = useMemo(() => {
    const roles = abstractUser?.roles || [];
    return !!roles.find((r) => r === DataEmbassyPermissions.CanAdministerSystem);
  }, [abstractUser]);

  const hasPermission = useCallback(
    (p: DataEmbassyPermissions) => isAdmin || _hasPermission(p),
    [_hasPermission, isAdmin]
  );

  const hasAPermission = useCallback(
    (permissionList: DataEmbassyPermissions[]) => isAdmin || permissionList.some(_hasPermission),
    [_hasPermission, isAdmin]
  );

  return {
    authenticated: user !== null,
    authorized: user !== null,
    authToken: 'snowflake-user-no-token-required',
    // Snowflake takes care of session expiration. If the user is here, the session is valid.
    authTokenExpiresAt: expiresAt / 1000,
    error: null,
    hasAPermission,
    hasPermission,
    isAdmin,
    loading: false,
    disableLogout: true,
    logout: () => {},
    user: abstractUser,
  };
};
