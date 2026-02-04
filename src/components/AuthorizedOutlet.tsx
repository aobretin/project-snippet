import { AuthContextProvider, DataEmbassyPermissions } from 'lib/useAuth';
import { useContext } from 'react';
import { Outlet } from 'react-router';

function Unauthorized() {
  return <div>Not Authorized</div>;
}

type AuthorizedOutletProps = {
  required?: DataEmbassyPermissions;
  any?: DataEmbassyPermissions[];
};

export default function AuthorizedOutlet({ required, any }: AuthorizedOutletProps) {
  if (required) {
    return <RequiredAuthorizedOutlet required={required} />;
  }
  if (any) {
    return <AnyAuthorizedOutlet any={any} />;
  }
  throw new Error('AuthorizedOutlet required either "required" or "any" prop!');
}

function RequiredAuthorizedOutlet({
  required,
}: {
  required: DataEmbassyPermissions;
  redirect?: string;
}) {
  const { hasPermission } = useContext(AuthContextProvider);
  if (hasPermission(required)) {
    return <Outlet />;
  }
  return <Unauthorized />;
}

function AnyAuthorizedOutlet({ any }: { any: DataEmbassyPermissions[]; redirect?: string }) {
  const { hasAPermission } = useContext(AuthContextProvider);
  if (hasAPermission(any)) {
    return <Outlet />;
  }
  return <Unauthorized />;
}

export function CanGovernOutlet() {
  return (
    <AnyAuthorizedOutlet
      any={[
        DataEmbassyPermissions.CanManageDetectionProfiles,
        DataEmbassyPermissions.CanManageProtectionRules,
        DataEmbassyPermissions.CanManageRiskScoreProfiles,
        DataEmbassyPermissions.CanManageTagAssignmentRules,
        DataEmbassyPermissions.CanManageRiskScoreProfiles,
        DataEmbassyPermissions.CanManageClassificationProfiles,
      ]}
    />
  );
}
