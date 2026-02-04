import { Outlet } from 'react-router';
import { customName } from 'router/utils';
import { classificationProfileSetLoader } from 'router/loaders/classificationProfileSet';

export const clientLoader = classificationProfileSetLoader;

export const handle = {
  getCrumb: customName,
};

export default function ViewClassificationProfileSetLayout() {
  return <Outlet />;
}
