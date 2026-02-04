import { ReactNode } from 'react';
import { FormattedMessage } from 'react-intl';
import dayjs from 'dayjs';
import { useParams } from 'react-router';
import clsx from 'clsx';

import { useGetLicenseInfoQuery } from 'query/license/queries';
import { useGetUsageReport } from 'query/usageReport/queries';
import { useGetBuildInfo } from 'query/system/queries';

import PageCard from 'components/layout/PageCard';
import RoundLogo from 'assets/icons/logo-round.svg';
import StandardLogo from 'assets/icons/de-monotone-black.svg';
import { Loader } from 'components/Loader/Loader';

import { messages } from './messages';

const DATE_TIME_FORMAT = 'MM/DD/YYYY - HH:mm:ss';
const SMALL_TEXT_CLASSES =
  'text-subTitle font-medium leading-6 uppercase text-primary-gray-400 flex-1';

const TitleRow = ({ cellContent = [] }: { cellContent: ReactNode[] }) => (
  <div className="flex flex-row items-center border-b-[1px] border-primary-gray-50 border-solid pb-2 mb-2 mt-8">
    {cellContent.map((text, i) => {
      const mainLabelClasses = 'text-primary-blue-700';
      const standardLabelClasses = SMALL_TEXT_CLASSES;

      return (
        <div
          key={i}
          className={clsx('flex-1', { [mainLabelClasses]: i === 0, [standardLabelClasses]: i > 0 })}
        >
          {text}
        </div>
      );
    })}
  </div>
);

const DataRow = ({
  cellContent = [],
  className = '',
}: {
  cellContent: ReactNode[];
  className?: string;
}) => {
  const mainLabelClasses = SMALL_TEXT_CLASSES;
  return (
    <div className={clsx('flex flex-row my-4', className)}>
      {cellContent.map((text, i) => (
        <div
          key={i}
          className={clsx('flex-1 m-1', {
            [mainLabelClasses]: i === 0,
          })}
        >
          {text}
        </div>
      ))}
    </div>
  );
};

const HeaderInfo = ({ children }: { children: ReactNode }) => (
  <div className={SMALL_TEXT_CLASSES}>{children}</div>
);

const ReportTitle = ({ children }: { children: ReactNode }) => (
  <div className="text-title-1 font-thin leading-10 text-primary-blue-700 normal-case">
    {children}
  </div>
);

const VerticalSeparator = () => {
  return <span className="m-2">|</span>;
};

export const UsageReport = () => {
  const { startDate, endDate } = useParams();
  const startDateTime = dayjs(startDate);
  const endDateTime = dayjs(endDate).add(23, 'hour').add(59, 'minute').add(59, 'second');

  const { data: usageReportResponse, isLoading: usageReportLoading } = useGetUsageReport({
    startDate: startDateTime.toISOString(),
    endDate: endDateTime.toISOString(),
  });
  const { data: licenseDataResponse, isLoading: licenseDataLoading } = useGetLicenseInfoQuery();
  const { data: buildInfoResponse, isLoading: buildInfoLoading } = useGetBuildInfo();

  const usageReport = usageReportResponse?.data;
  const licenseData = licenseDataResponse?.data;
  const buildInfo = buildInfoResponse?.data;

  if (
    usageReportLoading ||
    licenseDataLoading ||
    buildInfoLoading ||
    !usageReport ||
    !licenseData ||
    !buildInfo
  ) {
    return <Loader />;
  }

  const {
    projects: totalProjects,
    groups: [dataSets, ...variantTwins],
  } = usageReport;
  const vtTotals = variantTwins.reduce(
    (sums, vt) => ({
      totalCount: sums.totalCount + vt.count,
      totalRecords: sums.totalRecords + vt.records,
      totalColummns: sums.totalColummns + vt.columns,
    }),
    {
      totalCount: 0,
      totalRecords: 0,
      totalColummns: 0,
    }
  );
  return (
    <PageCard className="w-[650px] mx-auto mt-6">
      <div className="flex flex-row w-full">
        <img src={RoundLogo} alt="anonos-logo-round" className="mr-4" />
        <HeaderInfo>
          <div className="flex flex-row items-center border-b-[1px] border-primary-gray-50 border-solid pb-2 mb-2">
            <div>
              <FormattedMessage {...messages.generatedBy} />
              {licenseData.userEmail}
            </div>
            <img src={StandardLogo} alt="anonos standard logo" className="ml-auto max-h-8" />
          </div>
          <ReportTitle>
            <FormattedMessage {...messages.reportTitle} />
          </ReportTitle>
          <div>
            <span>
              <FormattedMessage {...messages.startTimeLabel} />
              {startDateTime.format(DATE_TIME_FORMAT)}
            </span>
            <VerticalSeparator />
            <span>
              <FormattedMessage {...messages.endTimeLabel} />
              {endDateTime.format(DATE_TIME_FORMAT)}
            </span>
          </div>
          <div>
            <span>
              <FormattedMessage {...messages.organizationLabel} />
              {licenseData.metaData.ORG_NAME}{' '}
            </span>
            <VerticalSeparator />
            <span>
              <FormattedMessage {...messages.instanceLabel} />
              {licenseData.metaData.INSTANCE_NAME}
            </span>
          </div>
          <div>
            <span>
              <FormattedMessage {...messages.licenseLabel} />
              ************{licenseData.metaData.SDK_LICENSE?.slice(-6)}{' '}
            </span>
            <VerticalSeparator />
            <span>
              <FormattedMessage {...messages.instanceVersionLabel} /> {buildInfo.build.version}
            </span>
          </div>
        </HeaderInfo>
      </div>
      <div>
        <TitleRow
          cellContent={[
            <FormattedMessage {...messages.projectsLabel} key="projects-1" />,
            <FormattedMessage {...messages.totalCountLabel} key="projects-2" />,
            <FormattedMessage {...messages.dataSetsLabel} key="projects-3" />,
            <FormattedMessage {...messages.variantTwinsLabel} key="projects-4" />,
          ]}
        />
        <DataRow cellContent={['', totalProjects, dataSets.count, vtTotals.totalCount]} />
      </div>
      <div>
        <TitleRow
          cellContent={[
            <FormattedMessage {...messages.inputDatasetLabel} key="data-set-1" />,
            <FormattedMessage {...messages.totalCountLabel} key="data-set-2" />,
            <FormattedMessage {...messages.storedRecordsLabel} key="data-set-3" />,
            <FormattedMessage {...messages.inputColumnsLabel} key="data-set-4" />,
          ]}
        />
        <DataRow cellContent={['', dataSets.count, dataSets.records, dataSets.columns]} />
      </div>
      <div>
        <TitleRow
          cellContent={[
            <FormattedMessage {...messages.variantTwinsLabel} key="variant-twin-1" />,
            <FormattedMessage {...messages.totalCountLabel} key="variant-twin-2" />,
            <FormattedMessage {...messages.numberOfRecordsLabel} key="variant-twin-3" />,
            <FormattedMessage {...messages.numberOfColumnsLabel} key="variant-twin-4" />,
          ]}
        />
        {variantTwins.map((vtGroup) => (
          <DataRow
            key={vtGroup.type}
            cellContent={[
              <FormattedMessage {...messages[vtGroup.type]} key="variant-twin-type-label" />,
              vtGroup.count,
              vtGroup.records,
              vtGroup.columns,
            ]}
          />
        ))}
        <DataRow
          className="bg-primary-blue-50 font-semibold"
          cellContent={[
            <FormattedMessage {...messages.totalLabel} key="variant-twin-total-label" />,
            vtTotals.totalCount,
            vtTotals.totalRecords,
            vtTotals.totalColummns,
          ]}
        />
      </div>
      <div
        className={clsx(
          'flex flex-row items-center border-t-[1px] border-primary-gray-50 border-solid pb-2 mb-2 mt-12 justify-center',
          SMALL_TEXT_CLASSES
        )}
      >
        © 2012-{new Date().getFullYear()} Anonos
      </div>
    </PageCard>
  );
};
