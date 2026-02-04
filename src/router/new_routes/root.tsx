import RootBoundary from 'components/Errors/RootBoundary';
import { PrivateRoute } from 'components/layout/Nav/PrivateRoute';
import { Loader } from 'components/Loader/Loader';
import { Outlet } from 'react-router';
import { rootLoader } from 'router/loaders/root';

export const clientLoader = rootLoader;
export const HydrateFallback = Loader;
export const errorElement = <RootBoundary />;

export default function RootRoute() {
  return (
    <PrivateRoute>
      <Outlet />
    </PrivateRoute>
  );
}
