import { PropsWithChildren } from 'react';
import { Link } from 'react-router';
import { FormattedMessage } from 'react-intl';
import { Card } from '@material-tailwind/react';
import { DetectionGroup } from 'api-gen';

import Button from 'components/Button/Button';
import { formatDate } from 'components/Datepicker/utils';
import { Loader } from 'components/Loader/Loader';
import TruncatedText from 'components/TruncatedText/TruncatedText';

import { formatDetectionGroupData, useDetectionGroupsInfiniteData } from './useDetectionGroupsData';
import { messages } from './messages';

const shadowClass = `shadow-[0_1px_5px_0_rgba(0,0,0,0.32),0_0_8px_0_rgba(80,86,94,0.05)`;

const CardRow = ({ children }: PropsWithChildren) => <div className="flex flex-1 ">{children}</div>;
const CardCell = ({ children }: PropsWithChildren) => (
  <div className="flex flex-col flex-1 text-ellipsis whitespace-nowrap overflow-hidden max-w-[15rem] mr-4">
    {children}
  </div>
);
const CardLabel = ({ children }: PropsWithChildren) => (
  <label className="text-subTitle font-medium leading-4 uppercase text-primary-gray-400 cursor-pointer">
    {children}
  </label>
);

const DetectionGroupCard = ({
  id,
  name,
  description,
  created,
  profilesCount,
}: ReturnType<typeof formatDetectionGroupData>) => {
  if (!id) return null;

  return (
    <Link to={id} style={{ flexBasis: 'calc(25% - 12px)', minWidth: '245px' }}>
      <Card
        className={`flex-1 flex p-4 rounded-[4px] text-primary-gray-900 font-normal ${shadowClass}`}
      >
        <div className="font-medium leading-6 h-6 text-ellipsis whitespace-nowrap overflow-hidden">
          <TruncatedText text={name} />
        </div>
        <div className="text-primary-gray-400 leading-4 text-minor mb-2 h-8 whitespace-pre-wrap line-clamp-2">
          {description ? (
            <TruncatedText text={description} multiLine={2} />
          ) : (
            <FormattedMessage {...messages.noDescriptionText} />
          )}
        </div>
        <div className="flex gap-4 flex-col mt-2">
          <CardRow>
            <CardCell>
              <FormattedMessage {...messages.profilesLabel} tagName={CardLabel} />
              <TruncatedText text={profilesCount} />
            </CardCell>
            <CardCell>
              <FormattedMessage {...messages.createdLabel} tagName={CardLabel} />
              <TruncatedText text={formatDate(created)} />
            </CardCell>
          </CardRow>
        </div>
      </Card>
    </Link>
  );
};
export default function DetectionGroupCards({ searchParam }: { searchParam: string }) {
  const { detectionGroups, fetchNextPage, hasNextPage, isLoading } = useDetectionGroupsInfiniteData(
    {
      searchParam,
    }
  );

  if (isLoading) {
    return <Loader />;
  }

  return (
    <>
      <div className="flex flex-wrap gap-4 m-0-auto">
        {detectionGroups.map((detectionGroup: DetectionGroup) => (
          <DetectionGroupCard key={detectionGroup.id} {...detectionGroup} />
        ))}
      </div>
      {hasNextPage && (
        <div className="mt-auto flex justify-center">
          <Button variant="ghost" onClick={() => fetchNextPage()}>
            Load more
          </Button>
        </div>
      )}
    </>
  );
}
