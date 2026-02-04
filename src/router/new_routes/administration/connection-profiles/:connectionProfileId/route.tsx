import { loadConnectionProfile } from 'router/loaders/connectionProfiles';
import { customName } from 'router/utils';

export const clientLoader = loadConnectionProfile;

export const handle = { getCrumb: customName };
