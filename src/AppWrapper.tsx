import { Outlet, useRouteLoaderData, Navigate } from 'react-router';
import Breadcrumbs from 'components/Breadcrumbs/Breadcrumbs';
import Notifications from './components/Notifications/Notifications';
import Nav from 'components/layout/Nav/Nav';
import { AuthContextProvider } from 'lib/useAuth';
import { useContext, useState } from 'react';
import { useIdleTimer } from 'react-idle-timer';
import TimeoutModal from 'components/TimeoutModal/TimeoutModal';
import { Loader } from 'components/Loader/Loader';
import { EulaStatus } from 'api-gen/api';
import LicenseWarningBanner from 'components/LicenseWarningBanner/LicenseWarningBanner';
import { RootDataLoaderReturnValue } from 'router/loaders/root';
import { ROOT_LOADER } from 'router/ids';

const determineIdleTimeout = (jwtExpiration: number | undefined): number => {
  // Set idle timeout duration
  const twoMinutes = 1000 * 60 * 2;
  const fifteenMinutes = 1000 * 60 * 15;
  let idleTimeout = fifteenMinutes; // default

  if (jwtExpiration) idleTimeout = jwtExpiration * 1000 - Date.now() - twoMinutes;
  if (idleTimeout < 0) idleTimeout = Math.floor((idleTimeout + twoMinutes) / 2);

  return idleTimeout;
};

export default function AppWrapper() {
  const { user, authorized, error, logout } = useContext(AuthContextProvider);
  const { eula } = useRouteLoaderData(ROOT_LOADER) as RootDataLoaderReturnValue;
  const [isIdle, setIdle] = useState<boolean>(false);

  const jwtExpiration = user?.jwtExpiration;
  const jwtExpDate = new Date((jwtExpiration ?? 0) * 1000);

  const eulaAccepted = authorized && eula === EulaStatus.Accepted;

  const { pause, activate } = useIdleTimer({
    onIdle: () => {
      pause();
      setIdle(true);
    },
    timeout: determineIdleTimeout(jwtExpiration),
    disabled: !authorized || !user || !eulaAccepted,
  });

  if (error) {
    return <div>There was an error trying to reach the Auth server.</div>;
  }

  if (!user || !authorized) {
    return <Loader />;
  }

  if (!eulaAccepted) {
    return (
      <>
        <Navigate to="../eula" />
        <Loader />
      </>
    );
  }

  return (
    <>
      <div className="h-full flex flex-col" data-testid="app-wrapper">
        <LicenseWarningBanner />
        <Nav />
        <div className="flex flex-col flex-1 px-6 pt-4">
          <Breadcrumbs />
          <Outlet />
        </div>
        <div className="text-center text-subTitle font-medium leading-8">
          © 2012-{new Date().getFullYear()} Anonos
        </div>
      </div>
      <TimeoutModal
        open={isIdle}
        countDownTo={jwtExpDate}
        onLogout={() => {
          logout(true);
          setIdle(false);
        }}
        onKeepWorking={() => {
          activate();
          setIdle(false);
        }}
      />
      <Notifications />
    </>
  );
}
