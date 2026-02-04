import { PropsWithChildren } from 'react';
import { Link } from 'react-router';
import { FormattedMessage } from 'react-intl';
import { Card } from '@material-tailwind/react';

import Button from 'components/Button/Button';
import Chip from 'components/Chip/Chip';
import { Loader } from 'components/Loader/Loader';
import TruncatedText from 'components/TruncatedText/TruncatedText';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';
import useVariantTwins from 'routes/variantTwins/useVariantTwins';

import { formatProjectData, useProjectsInfiniteData } from './useProjectsData';
import { messages } from './messages';
import { extractRecordsNumber } from '../utils';

const shadowClass = `shadow-[0_1px_5px_0_rgba(0,0,0,0.32),0_0_8px_0_rgba(80,86,94,0.05)`;

const CardRow = ({ children }: PropsWithChildren) => <div className="flex flex-1 ">{children}</div>;
const CardCell = ({ children }: PropsWithChildren) => (
  <div className="flex flex-col flex-1 text-ellipsis whitespace-nowrap overflow-hidden mr-4">
    {children}
  </div>
);
const CardLabel = ({ children }: PropsWithChildren) => (
  <label className="text-subTitle font-medium leading-4 uppercase text-primary-gray-400 cursor-pointer">
    {children}
  </label>
);

const ProjectCard = ({
  id,
  name,
  description,
  accessGroups,
  tags,
  owner,
  dataController,
  recipients,
  jurisdictions,
  useCases,
}: ReturnType<typeof formatProjectData>) => {
  const { variantTwins, totalItems } = useVariantTwins({
    projectId: id as string,
  });
  const recordsSum = extractRecordsNumber(variantTwins);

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
          <div className="border-b border-t border-primary-gray-50 mb-4 pb-4 pt-4">
            <CardRow>
              <CardCell>
                <FormattedMessage {...messages.variantTwinsCreateLabel} tagName={CardLabel} />
                <Chip value={totalItems} className="bg-secondary-green-50 w-fit h-6" />
              </CardCell>
              <CardCell>
                <FormattedMessage {...messages.recordsProcessedLabel} tagName={CardLabel} />
                <Chip value={recordsSum} className="bg-secondary-purple-50 w-fit h-6" />
              </CardCell>
            </CardRow>
          </div>
          <CardRow>
            <CardCell>
              <FormattedMessage {...messages.groupsLabel} tagName={CardLabel} />
              <TruncatedText text={accessGroups} />
            </CardCell>
            <CardCell>
              <FormattedMessage {...messages.ownerLabel} tagName={CardLabel} />
              <TruncatedText text={owner} />
            </CardCell>
          </CardRow>
          <CardRow>
            <CardCell>
              <FormattedMessage {...messages.dataControllerLabel} tagName={CardLabel} />
              <TruncatedText text={dataController} />
            </CardCell>
            <CardCell>
              <FormattedMessage {...messages.recipientsLabel} tagName={CardLabel} />
              <TruncatedText text={recipients} />
            </CardCell>
          </CardRow>
          <CardRow>
            <CardCell>
              <FormattedMessage {...messages.jurisdictionsLabel} tagName={CardLabel} />
              <TruncatedText text={jurisdictions} />
            </CardCell>
            <CardCell>
              <FormattedMessage {...messages.useCasesLabel} tagName={CardLabel} />
              <TruncatedText text={useCases} />
            </CardCell>
          </CardRow>
          <CardRow>
            <CardCell>
              <FormattedMessage {...messages.tagsLabel} tagName={CardLabel} />
              {tags?.length ? (
                <div className="flex gap-1">
                  {tags.map((t, i) => (
                    <Chip key={i} value={t} />
                  ))}
                </div>
              ) : (
                <div className="leading-6">{NO_VALUE_PLACEHOLDER}</div>
              )}
            </CardCell>
          </CardRow>
        </div>
      </Card>
    </Link>
  );
};
export default function Cards({ searchParam }: { searchParam: string }) {
  const { projects, fetchNextPage, hasNextPage, isLoading } = useProjectsInfiniteData({
    searchParam,
  });

  if (isLoading) {
    return <Loader />;
  }

  return (
    <>
      <div className="flex flex-wrap gap-4 m-0-auto">
        {projects.map(formatProjectData).map((project) => (
          <ProjectCard key={project.id} {...project} />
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
