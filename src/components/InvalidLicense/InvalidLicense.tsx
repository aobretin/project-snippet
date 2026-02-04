import { Card, CardBody, Typography } from '@material-tailwind/react';
import DELogo from 'assets/icons/data-embassy-logo-black.svg';
import { AuthContextProvider } from 'lib/useAuth';
import { useContext } from 'react';
import Button from '../Button/Button';
import { FormattedMessage } from 'react-intl';

import { messages } from './messages';
import { SUPPORT_URL } from 'lib/constants';

export function InvalidLicense() {
  const { logout } = useContext(AuthContextProvider);

  return (
    <div className="h-screen w-screen flex flex-col gap-5 justify-center items-center">
      <Card className="rounded-md">
        <CardBody className="flex flex-col text-center gap-5">
          <div className="w-full flex justify-center items-center mb-5">
            <img src={DELogo} className="w-full" />
          </div>
          <Typography as="h1">
            <FormattedMessage {...messages.title} />
          </Typography>
          <Typography as="p">
            <FormattedMessage {...messages.description} />
          </Typography>
          <Typography as="p">
            <FormattedMessage {...messages.pleaseContact} />
          </Typography>
          <div className="w-full flex flex-row justify-center">
            <Button onClick={() => logout()}>
              <FormattedMessage {...messages.logout} />
            </Button>
          </div>
        </CardBody>
      </Card>
      <Typography as="p">
        <FormattedMessage {...messages.needHelp} />{' '}
        <a target="_new" href={SUPPORT_URL}>
          <FormattedMessage {...messages.supportSite} />
        </a>
      </Typography>
      <div className="text-center text-subTitle font-medium leading-8">
        © 2012-{new Date().getFullYear()} Anonos
      </div>
    </div>
  );
}
