import { useRouteLoaderData } from 'react-router';
import { RootDataLoaderReturnValue } from 'router/loaders/root';
import { ExclamationCircleIcon, XMarkIcon } from '@heroicons/react/20/solid';
import { FormattedMessage } from 'react-intl';
import { ReactNode, useState } from 'react';
import clsx from 'clsx';
import dayjs from 'dayjs';

import { SUPPORT_URL } from 'lib/constants';

import { messages } from './messages';
import { ROOT_LOADER } from 'router/ids';

enum LicenseState {
  LimitReached,
  NotExpiringSoon,
  ExpiresWithin90Days,
  ExpiresWithin60Days,
  ExpiresWithin30Days,
}

function getLicenseState(licenseData: RootDataLoaderReturnValue['license']): LicenseState {
  const { isLimitReached, expiryDate } = licenseData;

  if (isLimitReached) {
    return LicenseState.LimitReached;
  }

  const expiration = dayjs.unix(expiryDate);
  const daysUntilExpiration = expiration.diff(dayjs(), 'days');

  if (daysUntilExpiration < 30) {
    return LicenseState.ExpiresWithin30Days;
  }

  if (daysUntilExpiration < 60) {
    return LicenseState.ExpiresWithin60Days;
  }

  if (daysUntilExpiration < 90) {
    return LicenseState.ExpiresWithin90Days;
  }

  return LicenseState.NotExpiringSoon;
}

type BannerProps = {
  children: ReactNode;
  className?: string;
};
function Banner({ children, className }: BannerProps) {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className={clsx(
        'h-14 px-6 flex flex-row items-center justify-between text-gray-100',
        className
      )}
    >
      <div className="flex flex-row items-center gap-5">
        <ExclamationCircleIcon className="h-4 w-4" />
        <div>{children}</div>
      </div>
      <button className="h-4 w-4" onClick={() => setIsOpen(false)}>
        <XMarkIcon />
      </button>
    </div>
  );
}

export default function LicenseWarningBanner() {
  const { license } = useRouteLoaderData(ROOT_LOADER) as RootDataLoaderReturnValue;
  const licenseState = getLicenseState(license);

  const expiration = dayjs.unix(license.expiryDate).format('MMMM D YYYY');

  const expirationMessage = (
    <FormattedMessage
      {...messages.expiring}
      values={{
        date: expiration,
        a: (msg) => (
          <a className="text-gray-100 hover:text-gray-100 underline" href={SUPPORT_URL}>
            {msg}
          </a>
        ),
      }}
    />
  );

  switch (licenseState) {
    case LicenseState.NotExpiringSoon:
      return null;
    case LicenseState.LimitReached:
      return (
        <Banner className="bg-[#e9453b]">
          <FormattedMessage {...messages.limitReached} />
        </Banner>
      );
    case LicenseState.ExpiresWithin30Days:
      return <Banner className="bg-[#e9453b]">{expirationMessage}</Banner>;
    case LicenseState.ExpiresWithin60Days:
      return <Banner className="bg-[#fc8800]">{expirationMessage}</Banner>;
    case LicenseState.ExpiresWithin90Days:
      return <Banner className="bg-[#176bcc]">{expirationMessage}</Banner>;
  }
}
