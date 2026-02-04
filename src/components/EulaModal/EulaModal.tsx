import { marked } from 'marked';

import Dialog from 'components/Dialog/Dialog';
import { FormattedMessage, useIntl } from 'react-intl';
import { messages } from './messages';
import Button from 'components/Button/Button';
import {
  useMatches,
  useNavigate,
  useParams,
  useRevalidator,
  useRouteLoaderData,
} from 'react-router';
import { RootDataLoaderReturnValue } from 'router/loaders/root';
import { AuthContextProvider } from 'lib/useAuth';
import { useAcceptEula, useDeclineEula } from 'query/eula/mutations';
import { useContext, useEffect, useRef } from 'react';

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import { dataEmbassyLicense } from 'assets/de_license';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import { sdkLicense } from 'assets/sdk_license';
import { ROOT_LOADER } from 'router/ids';
import { EulaStatus } from 'api-gen/api';

interface EulaModalProps {
  open?: boolean;
  onClose?: () => void;
}

export default function EulaModal({ open = true, onClose }: EulaModalProps) {
  const { revalidate } = useRevalidator();
  const matches = useMatches();
  const params = useParams();
  const scrollableDivRef = useRef<HTMLDivElement>(null);
  const lastRoute = matches[matches.length - 1];
  const isEulaPage = lastRoute?.pathname === '/eula';
  const oss = params?.oss;

  const intl = useIntl();
  const { logout, authorized } = useContext(AuthContextProvider);
  const navigate = useNavigate();
  const { agreement, eula } = useRouteLoaderData(ROOT_LOADER) as RootDataLoaderReturnValue;
  const eulaAccepted = authorized && eula === EulaStatus.Accepted;

  const { mutate: acceptEula, isPending: isLoadingAccept } = useAcceptEula();
  const { mutate: declineEula, isPending: isLoadingDecline } = useDeclineEula();
  const isLoading = isLoadingAccept || isLoadingDecline;

  const handleAcceptEula = () => {
    acceptEula(
      {},
      {
        async onSuccess() {
          revalidate();
          navigate('/');
        },
      }
    );
  };

  const handleDeclineEula = () => {
    declineEula(
      {},
      {
        onSuccess() {
          logout();
        },
      }
    );
  };

  useEffect(() => {
    if (authorized && eulaAccepted && !oss && isEulaPage) {
      navigate('../');
    }
  }, [eulaAccepted, authorized, isEulaPage, oss, navigate]);

  const ossAction = (
    <Button variant="outlined" onClick={() => navigate(-1)}>
      {intl.formatMessage(messages.backToEulaText)}
    </Button>
  );

  const actions = isEulaPage ? (
    <div className="flex gap-2">
      <Button onClick={handleDeclineEula} variant="outlined" disabled={isLoading}>
        <FormattedMessage {...messages.cancelButtonText} />
      </Button>

      <Button onClick={handleAcceptEula} isLoading={isLoadingAccept} disabled={isLoading}>
        <FormattedMessage {...messages.acceptEULAText} />
      </Button>
    </div>
  ) : (
    <Button onClick={onClose} variant="outlined">
      <FormattedMessage {...messages.closeButtonText} />
    </Button>
  );

  const generateLicenseLines = (ossLicense: string) => {
    return ossLicense
      .split('\n')
      .map((paragraphElement: string, index: number) => <p key={index}>{paragraphElement}</p>);
  };

  const renderCorrectContent = () => {
    if (oss === 'deoss') {
      return generateLicenseLines(dataEmbassyLicense);
    } else if (oss === 'sdkoss') {
      return generateLicenseLines(sdkLicense);
    } else {
      return (
        <div
          dangerouslySetInnerHTML={{
            __html: marked.parse(agreement.agreement),
          }}
        />
      );
    }
  };

  useEffect(() => {
    // a small hack because no matter what "marked" scrolls to the middle of the div
    // because the "agreement" is available from the start
    setTimeout(() => {
      scrollableDivRef?.current?.scrollTo(0, 0);
    }, 100);
  }, []);

  if (eulaAccepted) {
    return (
      <div className="border border-primary-gray-300 rounded-[4px]">
        <div className="m-10">
          <h2>{intl.formatMessage(messages.eulaTitle)}</h2>
          <hr className="my-4 border-t border-primary-gray-300" />
        </div>
        <div>
          <div ref={scrollableDivRef} className="h-[600px] overflow-auto mt-10">
            <div className="text-minor p-3 m-10 mt-0">{renderCorrectContent()}</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Dialog
      title={intl.formatMessage(messages.eulaTitle)}
      actions={oss ? ossAction : actions}
      open={open}
      onClose={onClose}
    >
      <div
        ref={scrollableDivRef}
        className="h-[325px] overflow-auto border border-primary-gray-300 rounded-[4px]"
      >
        <div className="text-minor p-3">{renderCorrectContent()}</div>
      </div>
    </Dialog>
  );
}
