import { useState } from 'react';
import { FormattedMessage } from 'react-intl';

import Button from 'components/Button/Button';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import { Loader } from 'components/Loader/Loader';
import SearchElement from 'components/SearchElement/SearchElement';
import { useGetClassificationProfileSets } from 'query/classificationProfileSets/queries';

import CreateEditClassificationProfileSet from './CreateEditClassificationProfileSet/CreateEditClassificationProfileSet';
import EmptyClassificationProfileSets from './EmptyClassificationProfileSets/EmptyClassificationProfileSets';
import ClassificationProfileSetCards from './ViewClassificationProfileSets/ClassificationProfileSetCards';
import { messages } from './EmptyClassificationProfileSets/messages';

export default function ClassificationProfileSets() {
  const { data, isLoading } = useGetClassificationProfileSets({});
  const classificationProfileSetsResponse = data?.data;
  const { content: classificationProfileSets } = classificationProfileSetsResponse ?? {};
  const [searchParam, setSearchParam] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="h-full">
      {isCreateModalOpen && (
        <CreateEditClassificationProfileSet onClose={() => setIsCreateModalOpen(false)} />
      )}
      <CardHeader hasBorder={false} className="!mb-0">
        <div className="w-full flex flex-1">
          {!!classificationProfileSets?.length && <SearchElement setSearchParam={setSearchParam} />}
          <div className="flex gap-2 ml-auto items-center">
            <Button onClick={() => setIsCreateModalOpen(true)}>
              <FormattedMessage {...messages.createClassificationProfileSetButtonText} />
            </Button>
          </div>
        </div>
      </CardHeader>
      {!classificationProfileSets?.length ? (
        <EmptyClassificationProfileSets onClick={() => setIsCreateModalOpen(true)} />
      ) : (
        <ClassificationProfileSetCards searchParam={searchParam} />
      )}
    </div>
  );
}
