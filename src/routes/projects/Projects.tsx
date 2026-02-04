import { useState } from 'react';
import { FormattedMessage } from 'react-intl';
import { Link } from 'react-router';
import { TableCellsIcon, Squares2X2Icon } from '@heroicons/react/24/outline';

import PageCard from 'components/layout/PageCard';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import Button from 'components/Button/Button';
import { InlineLoader } from 'components/Loader/Loader';
import SearchElement from 'components/SearchElement/SearchElement';
import { useGetProjects } from 'query/project/queries';

import ProjectsCardGrid from './ProjectListLayouts/Cards';
import ProjectsListTable from './ProjectListLayouts/ProjectListTable';
import EmptyProjects from './EmptyProjects/EmptyProjects';
import { messages } from './EmptyProjects/messages';

enum ListLayout {
  LIST,
  CARDS,
}

const LAYOUT_MAP = {
  [ListLayout.LIST]: ProjectsListTable,
  [ListLayout.CARDS]: ProjectsCardGrid,
};

export default function Projects() {
  // we need some logic here to check what the listing preference is
  // list / grid and decide what component will render the list or grid
  // and make the request to get the projects (paginated or infinite scroll) and each of them
  // will have the "EmptyProjects" component as a fallback

  // we can use an initial query here to know if there are any projects
  const { data, isLoading } = useGetProjects({});
  const projectsResponse = data?.data;
  const { content: projects } = projectsResponse ?? {};
  const [listLayout, setListLayout] = useState<ListLayout>(ListLayout.CARDS);
  const [searchParam, setSearchParam] = useState('');

  if (isLoading || !projects) {
    return (
      <PageCard>
        <InlineLoader />
      </PageCard>
    );
  }

  // when we have the list/grid preference we can decide what component to render
  const ListLayoutToRender = LAYOUT_MAP[listLayout];

  const layoutButtons = (
    <>
      <Squares2X2Icon
        strokeWidth={2}
        onClick={() => setListLayout(ListLayout.CARDS)}
        strokeOpacity={listLayout === ListLayout.CARDS ? 1 : 0.5}
        className="h-6 w-6 cursor-pointer"
      />
      <TableCellsIcon
        strokeWidth={2}
        onClick={() => setListLayout(ListLayout.LIST)}
        strokeOpacity={listLayout === ListLayout.LIST ? 1 : 0.5}
        className="h-6 w-6 cursor-pointer"
      />
    </>
  );

  return (
    <PageCard>
      <CardHeader hasBorder={false} className="!mb-0">
        <div className="w-full flex flex-1">
          {!!projects.length && <SearchElement setSearchParam={setSearchParam} />}
          <div className="flex gap-2 ml-auto items-center">
            {!!projects.length && layoutButtons}
            <Link to="create">
              <FormattedMessage {...messages.createProjectButtonText} tagName={Button} />
            </Link>
          </div>
        </div>
      </CardHeader>
      {!projects.length ? <EmptyProjects /> : <ListLayoutToRender searchParam={searchParam} />}
    </PageCard>
  );
}
