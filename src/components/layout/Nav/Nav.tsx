import { ReactNode, useContext, useState } from 'react';
import { FormattedMessage } from 'react-intl';
import { Link, useLocation, Location, useNavigate, useRouteLoaderData } from 'react-router';
import { MenuItem } from '@material-tailwind/react';
import { QuestionMarkCircleIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';

import DELogo from 'assets/icons/Inverted-Color.svg';
import AboutModal from 'components/AboutModal/AboutModal';
import Button from 'components/Button/Button';
import Menu from 'components/Menu';
import Body2 from 'components/Text/Body2';
import H3 from 'components/Text/H3';
import { API_DOCS_URL, SUPPORT_URL } from 'lib/constants';
import { AuthContext, AuthContextProvider, DataEmbassyPermissions } from 'lib/useAuth';
import { ROOT_LOADER } from 'router/ids';
import { RootDataLoaderReturnValue } from 'router/loaders/root';

import { messages } from './messages';

type ModuleName = 'dashboard' | 'projects' | 'governance' | 'administration' | 'audit';

type NavButtonData = {
  href: string;
  moduleName: ModuleName;
  permissions?: DataEmbassyPermissions[];
  dropDownItems?: NavButtonData[];
};

const NavButton = ({ selected, children }: { selected: boolean; children: ReactNode }) => {
  return (
    <div
      className={clsx(
        selected
          ? 'text-primary-gray-white border-b-2 border-primary-gray-white'
          : 'text-primary-gray-100 border-b-2 border-transparent',
        'pt-1 pb-0.5 px-2'
      )}
    >
      {children}
    </div>
  );
};

const filterRoutesByPermissions = (
  currentRoutes: NavButtonData[],
  auth: AuthContext
): NavButtonData[] => {
  return currentRoutes.filter((route) => {
    if (route.dropDownItems?.length)
      route.dropDownItems = filterRoutesByPermissions(route.dropDownItems, auth);

    if (!route.permissions) return true;

    return auth.isAdmin || auth.hasAPermission(route.permissions);
  });
};

const getIsSelected = (location: Location | undefined) => (buttonHref: string) =>
  !!location?.pathname.startsWith(buttonHref);

const NAV_BUTTONS: NavButtonData[] = [
  // uncomment this line to add dashboard button
  // { href: '/dashboard', moduleName: 'dashboard' },
  { href: '/projects', moduleName: 'projects' },
  { href: '/governance', moduleName: 'governance' },
  { href: '/administration', moduleName: 'administration' },
  { href: '/audit', moduleName: 'audit', permissions: [DataEmbassyPermissions.CanManageAudit] },
];

export default function Nav() {
  const auth = useContext(AuthContextProvider);
  const { user, logout, disableLogout, isAdmin } = auth;
  const { featureFlags } = useRouteLoaderData(ROOT_LOADER) as RootDataLoaderReturnValue;
  const { buildInfo } = useRouteLoaderData(ROOT_LOADER) as RootDataLoaderReturnValue;
  const { docsUrl } = buildInfo?.build ?? {};

  const userPermissions = user?.roles || [];
  const userRoles = userPermissions.filter((p) => !p.includes('PERMISSION'));
  const userGroups = user?.groups || [];

  const location = useLocation();
  const navigate = useNavigate();
  const isSelected = getIsSelected(location);
  const navButtons = featureFlags.enableStructuredProcessing
    ? NAV_BUTTONS
    : NAV_BUTTONS.filter(({ href }) => href !== '/projects');

  const filteredNavButtons = filterRoutesByPermissions(navButtons, auth);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);

  return (
    <div className="bg-secondary-blue-800 text-primary-gray-100  text-title-4 leading-4 font-medium h-[4.25rem] py-4 px-6 flex flex-row items-center gap-2.5">
      <div className="h-full max-h-6 border-r border-primary-gray-500 pr-6 mr-3.5">
        <Link to="/">
          <img src={DELogo} alt="Anonos logo" className="max-h-6" />
        </Link>
      </div>
      {filteredNavButtons.map(({ href, moduleName }) =>
        moduleName === 'governance' && featureFlags.enableStructuredProcessing ? (
          <Menu
            handler={
              <Button variant="ghost">
                <NavButton selected={isSelected(href)}>
                  <FormattedMessage {...messages[moduleName]} />
                </NavButton>
              </Button>
            }
            key={moduleName}
          >
            <MenuItem onClick={() => navigate('governance/protection-rules')}>
              <FormattedMessage {...messages.structured} />
            </MenuItem>
            {
              <MenuItem onClick={() => navigate('governance/detection-profiles')}>
                <FormattedMessage {...messages.unstructured} />
              </MenuItem>
            }
          </Menu>
        ) : (
          <Link key={href} to={href}>
            <NavButton selected={isSelected(href)}>
              <FormattedMessage {...messages[moduleName]} />
            </NavButton>
          </Link>
        )
      )}
      <div className="ml-auto flex">
        <Menu
          handler={
            <Button variant="ghost" isIconButton className="text-primary-gray-100">
              <QuestionMarkCircleIcon strokeWidth={2} className="h-6 w-6" />
            </Button>
          }
        >
          <MenuItem onClick={() => window.open(`https://${docsUrl}`, '_blank')}>
            <FormattedMessage {...messages.userGuide} />
          </MenuItem>
          <MenuItem onClick={() => window.open(SUPPORT_URL, '_blank')}>
            <FormattedMessage {...messages.customerSupport} />
          </MenuItem>
          <MenuItem onClick={() => navigate('help/eula')}>
            <FormattedMessage {...messages.viewEULA} />
          </MenuItem>
          <MenuItem onClick={() => window.open(API_DOCS_URL, '_blank')}>
            <FormattedMessage {...messages.apiDocs} />
          </MenuItem>
          <MenuItem onClick={() => setIsAboutModalOpen(true)}>
            <FormattedMessage {...messages.about} />
          </MenuItem>
        </Menu>
        <Menu
          handler={
            <Button variant="ghost" isIconButton className="text-primary-gray-100">
              <UserCircleIcon strokeWidth={2} className="h-6 w-6" />
              {user?.preferredUsername}
            </Button>
          }
        >
          <MenuItem className="p-4 flex flex-col gap-4">
            <div className="flex flex-row gap-2 items-center">
              <H3>{user?.fullName?.length ? user?.fullName : user?.preferredUsername}</H3>
              {isAdmin && (
                <div className=" fill-primary-blue-700">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="size-6">
                    <path
                      fillRule="evenodd"
                      d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              )}
            </div>
            <div className="flex flex-col">
              <Body2 className="text-primary-gray-300">
                <FormattedMessage {...messages.username} />
              </Body2>
              <Body2 className="text-primary-gray-900">{user?.preferredUsername}</Body2>
            </div>
            <div className="flex flex-col">
              <Body2 className="text-primary-gray-300">
                <FormattedMessage {...messages.roles} />
              </Body2>
              <Body2 className="text-primary-gray-900">
                {userRoles.length > 0 ? userRoles.join(', ') : 'None'}
              </Body2>
            </div>
            <div className="flex flex-col">
              <Body2 className="text-primary-gray-300">
                <FormattedMessage {...messages.groups} />
              </Body2>
              <Body2 className="text-primary-gray-900">{userGroups.join(', ')}</Body2>
            </div>
          </MenuItem>
          {!disableLogout && (
            <MenuItem onClick={() => logout()}>
              <FormattedMessage {...messages.logoutText} />
            </MenuItem>
          )}
        </Menu>
      </div>
      {<AboutModal open={isAboutModalOpen} onClose={() => setIsAboutModalOpen(false)} />}
    </div>
  );
}
