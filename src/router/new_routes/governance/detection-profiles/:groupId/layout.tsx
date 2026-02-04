import { Outlet } from 'react-router';
import { detectionGroupLoader } from 'router/loaders/detectionGroups';
import { customName } from 'router/utils';

export const clientLoader = detectionGroupLoader;

export const handle = {
  getCrumb: customName,
};

export default function DetectionGroupRoute() {
  return <Outlet />;
}
