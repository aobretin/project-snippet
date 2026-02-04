import { DetectionProfileApprovalStatus } from 'api-gen/api';
import { useDetectionProfile } from 'router/loaders/detectionGroups';
import NaturalLanguageConfiguration from 'routes/governance/DetectionProfilesTab/ViewDetectionProfileDetails/NaturalLanguageConfiguration';

export default function NaturalLanguageRules() {
  const profile = useDetectionProfile();
  const isApproved = profile?.approvalStatus === DetectionProfileApprovalStatus.Approved;
  return (
    <div className="p-4 bg-primary-gray-white rounded-[4px]">
      <NaturalLanguageConfiguration isApproved={isApproved} />
    </div>
  );
}
