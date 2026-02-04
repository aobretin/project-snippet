import { PermissionWrapper } from 'components/PermissionWrapper';
import { SecurityProvider } from 'lib/contexts/security';
import { DataEmbassyPermissions } from 'lib/useAuth';
import ReversePseudonym from 'routes/projects/ProjectDetails/ReversePseudonym/ReversePseudonym';

export default function ReverseJobsRoute() {
  return (
    <SecurityProvider requiredPermission={[DataEmbassyPermissions.CanReversePseudonym]}>
      <PermissionWrapper>
        <ReversePseudonym />
      </PermissionWrapper>
    </SecurityProvider>
  );
}
