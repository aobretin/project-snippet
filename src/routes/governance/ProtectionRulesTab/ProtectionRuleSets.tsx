import { useState } from 'react';
import { FormattedMessage } from 'react-intl';

import Button from 'components/Button/Button';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import { Loader } from 'components/Loader/Loader';
import SearchElement from 'components/SearchElement/SearchElement';
import { useGetProtectionRuleSets } from 'query/protectionRuleSets/queries';

import CreateEditProtectionRuleSet from './CreateEditProtectionRuleSet/CreateEditProtectionRuleSet';
import EmptyProtectionRuleSets from './EmptyProtectionRuleSets/EmptyProtectionRuleSets';
import ProtectionRuleSetCards from './ViewProtectionRules/ProtectionRuleSetCards';
import { messages } from './EmptyProtectionRuleSets/messages';

export default function ProtectionRuleSets() {
  const { data, isLoading } = useGetProtectionRuleSets({});
  const protectionRuleSetsResponse = data?.data;
  const { content: protectionRuleSets } = protectionRuleSetsResponse ?? {};
  const [searchParam, setSearchParam] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="h-full">
      {isCreateModalOpen && (
        <CreateEditProtectionRuleSet onClose={() => setIsCreateModalOpen(false)} />
      )}
      <CardHeader hasBorder={false} className="!mb-0">
        <div className="w-full flex flex-1">
          {!!protectionRuleSets?.length && <SearchElement setSearchParam={setSearchParam} />}
          <div className="flex gap-2 ml-auto items-center">
            <Button onClick={() => setIsCreateModalOpen(true)}>
              <FormattedMessage {...messages.createProtectionRuleSetButtonText} />
            </Button>
          </div>
        </div>
      </CardHeader>
      {!protectionRuleSets?.length ? (
        <EmptyProtectionRuleSets onClick={() => setIsCreateModalOpen(true)} />
      ) : (
        <ProtectionRuleSetCards searchParam={searchParam} />
      )}
    </div>
  );
}
