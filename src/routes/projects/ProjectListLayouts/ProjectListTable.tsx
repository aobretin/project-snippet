import { Typography } from '@material-tailwind/react';
import { FormattedMessage, useIntl } from 'react-intl';
import { Link } from 'react-router';

import Table, { Header } from 'components/Table/Table';
import Pagination from 'components/Table/Pagination';
import Chip from 'components/Chip/Chip';
import { Loader } from 'components/Loader/Loader';
import TruncatedText from 'components/TruncatedText/TruncatedText';

import useProjectsData, { formatProjectData } from './useProjectsData';
import { messages } from './messages';
import useVariantTwins from 'routes/variantTwins/useVariantTwins';
import { extractRecordsNumber } from '../utils';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';

const DEFAULT_ITEMS_PER_PAGE = 10;

function ProjectListRowChips({ id }: { id: string }) {
  const { variantTwins, totalItems: totalVariantTwins } = useVariantTwins({
    projectId: id as string,
  });
  const recordsSum = extractRecordsNumber(variantTwins);

  return (
    <>
      <Chip value={totalVariantTwins} className="bg-secondary-green-50 w-fit h-6 mr-2" />
      <Chip value={recordsSum} className="bg-secondary-purple-50 w-fit h-6" />
    </>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex align-center">
      {tags?.map((tag) => <Chip variant="filled" className="mr-1" key={tag} value={tag} />)}
    </div>
  );
}

export default function ProjectListTable({ searchParam }: { searchParam: string }) {
  const {
    projects,
    pageNumber,
    setPageNumber,
    numberOfItems,
    setNumberOfItems,
    totalItems,
    sortByHeader,
    sortParams,
    isLoading,
  } = useProjectsData({ itemsPerPage: DEFAULT_ITEMS_PER_PAGE, searchParam });
  const intl = useIntl();

  const TABLE_HEAD: Header[] = [
    { name: 'name', label: intl.formatMessage(messages.nameHeader), width: '30%' },
    { name: 'description', label: intl.formatMessage(messages.descriptionHeader), width: '30%' },
    {
      name: 'accessGroups',
      label: intl.formatMessage(messages.groupsHeader),
      hideSort: true,
      width: '13.3%',
    },
    { name: 'tags', label: intl.formatMessage(messages.tagsLabel), hideSort: true, width: '13.3%' },
    { name: 'created', label: intl.formatMessage(messages.createdLabel), width: '13.3%' },
  ];

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Table
        headers={TABLE_HEAD}
        sortByHeader={sortByHeader}
        {...sortParams}
        rows={
          projects
            ?.map(formatProjectData)
            .map(({ id, name, description, accessGroups, tags, created }) => {
              return {
                id,
                name: (
                  <Typography
                    as={Link}
                    // we need this because Typography doesn't have the "to" prop
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    // @ts-ignore
                    to={id}
                    variant="small"
                    color="blue"
                    className="font-normal w-full flex"
                  >
                    <span className="flex-1 truncate mr-2">
                      <TruncatedText text={name} />
                    </span>
                    <ProjectListRowChips id={id as string} />
                  </Typography>
                ),
                description: description || <FormattedMessage {...messages.noDescriptionText} />,
                accessGroups,
                tags: tags?.length ? <Tags tags={tags} /> : NO_VALUE_PLACEHOLDER,
                created,
              };
            }) || []
        }
      />
      <Pagination
        currentPage={pageNumber}
        totalItems={totalItems}
        setPageNumber={setPageNumber}
        numberOfItems={numberOfItems}
        setNumberOfItems={setNumberOfItems}
      />
    </div>
  );
}
