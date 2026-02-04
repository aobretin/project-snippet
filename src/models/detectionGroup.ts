import { DetectionGroup } from 'api-gen';

export type DetectionGroupFormCreate = Omit<DetectionGroup, 'created' | 'profilesCount'>;
