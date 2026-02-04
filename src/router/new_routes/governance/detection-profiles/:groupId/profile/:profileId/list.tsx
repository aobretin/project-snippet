import { DetectionProfileApprovalStatus } from 'api-gen/api';
import { useDetectionProfile } from 'router/loaders/detectionGroups';
import ListConfiguration from 'routes/governance/DetectionProfilesTab/ViewDetectionProfileDetails/ListConfiguration';

export default function ListRules() {
  const profile = useDetectionProfile();
  const isApproved = profile?.approvalStatus === DetectionProfileApprovalStatus.Approved;
  return (
    <div className="p-4 bg-primary-gray-white rounded-[4px]">
      <ListConfiguration {...{ isApproved }} />
    </div>
  );
}
