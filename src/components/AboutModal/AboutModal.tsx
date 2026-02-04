import { FormattedMessage, useIntl } from 'react-intl';
import { useNavigate, useRouteLoaderData } from 'react-router';
import dayjs from 'dayjs';

import Button from 'components/Button/Button';
import Dialog from 'components/Dialog/Dialog';
import TruncatedText from 'components/TruncatedText/TruncatedText';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';
import { ROOT_LOADER } from 'router/ids';
import { RootDataLoaderReturnValue } from 'router/loaders/root';

import { messages } from './messages';
import { useLicenseLimits } from 'query/license/queries';

interface AboutModalProps {
  open?: boolean;
  onClose?: () => void;
}

export default function AboutModal({ open = true, onClose }: AboutModalProps) {
  const intl = useIntl();
  const navigate = useNavigate();
  const { buildInfo } = useRouteLoaderData(ROOT_LOADER) as RootDataLoaderReturnValue;
  const build = buildInfo.build;
  const buildInfoData = build['length']
    ? `v${build.version} (${build.date})`
    : NO_VALUE_PLACEHOLDER;
  const { license } = useRouteLoaderData(ROOT_LOADER) as RootDataLoaderReturnValue;
  const expiration = dayjs.unix(license.expiryDate).format('MM/DD/YYYY');
  const { data: licenseLimitResponse } = useLicenseLimits();
  const licenseLimitResponseVTColumn = licenseLimitResponse?.data['VT_COLUMN'] ?? {
    limit: 0,
    current: 0,
  };
  const hasUnlimitedColumns =
    typeof licenseLimitResponseVTColumn?.limit === 'undefined' ||
    licenseLimitResponseVTColumn?.limit === 0;
  const columnsLeft = licenseLimitResponseVTColumn?.limit - licenseLimitResponseVTColumn?.current;

  const handleViewEULA = () => {
    if (onClose) {
      onClose();
    }
    navigate('help/eula');
  };

  return (
    <Dialog
      title={intl.formatMessage(messages.title)}
      actions={
        <div className="flex justify-between w-full px-6">
          <Button variant="ghost" onClick={handleViewEULA} className="whitespace-nowrap mr-6">
            <FormattedMessage {...messages.viewEULA} />
          </Button>
          <Button onClick={onClose} variant="outlined" className="ml-6">
            <FormattedMessage {...messages.closeButtonText} />
          </Button>
        </div>
      }
      open={open}
      onClose={onClose}
    >
      <div className="ml-12">
        <span className="text-primary-gray-300">{intl.formatMessage(messages.build)}</span>
        <div>
          <TruncatedText className="mb-5" text={buildInfoData} />
        </div>
        <span className="text-primary-gray-300">
          {intl.formatMessage(messages.licenseExpirationDate)}
        </span>
        <div>
          <TruncatedText className="mb-5" text={expiration} />
        </div>
        <span className="text-primary-gray-300">
          {intl.formatMessage(messages.columnsLeftLabel)}
        </span>
        <div>
          <TruncatedText
            text={
              hasUnlimitedColumns ? intl.formatMessage(messages.unlimitedColumnsText) : columnsLeft
            }
          />
        </div>
      </div>
    </Dialog>
  );
}
