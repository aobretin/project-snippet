import { DetectionProfileApprovalStatus } from 'api-gen/api';
import { useDetectionProfile } from 'router/loaders/detectionGroups';
import RegexConfiguration from 'routes/governance/DetectionProfilesTab/ViewDetectionProfileDetails/RegexConfiguration';

export default function RegexRules() {
  const profile = useDetectionProfile();
  const isApproved = profile?.approvalStatus === DetectionProfileApprovalStatus.Approved;
  return (
    <div className="p-4 bg-primary-gray-white rounded-[4px]">
      <RegexConfiguration {...{ isApproved }} />
    </div>
  );
}
