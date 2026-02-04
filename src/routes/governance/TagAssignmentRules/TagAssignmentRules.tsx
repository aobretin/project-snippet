import { useState } from 'react';
import { useNavigate } from 'react-router';
import { FormattedMessage, useIntl } from 'react-intl';
import { useQueryClient } from '@tanstack/react-query';
import { ArrowUpOnSquareIcon, ArrowDownOnSquareIcon } from '@heroicons/react/24/outline';
import { ExportType, TagAssignmentRuleGetRequest } from 'api-gen/api';

import Button from 'components/Button/Button';
import { clearEmptyValues, convertToBooleanValue } from 'components/Filter/Filter';
import ImportFileModal from 'components/ImportFileModal/ImportFileModal';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import SearchElement from 'components/SearchElement/SearchElement';
import { useExport } from 'lib/export';
import { ImportedEntityType } from 'models/import';
import { useGetTagAssignmentRules } from 'query/tagAssignmentRules/queries';

import { messages as emptyPageMessages } from './EmptyTagAssignmentRules/messages';
import Filters, { FilterFormValues } from './Filters/Filters';
import TagAssignmentRulesList from './TagAssignmentRulesList/TagAssignmentRulesList';
import { messages } from './messages';

export default function TagAssignmentRules() {
  const intl = useIntl();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [searchParam, setSearchParam] = useState<string>('');
  const [activeFilters, setActiveFilters] = useState<Partial<TagAssignmentRuleGetRequest>>({});
  const [isImportModalOpen, setIsImportModalOpen] = useState<boolean>(false);

  const callExport = useExport(
    'Data Embassy Field Assignment Rules Export',
    intl.formatMessage(messages.networkErrorDownload)
  );

  const { data } = useGetTagAssignmentRules({});
  const tagAssignmentRulesResponse = data?.data;
  const tagAssignmentRules = tagAssignmentRulesResponse?.content;
  const hasActiveFilters = Object.keys(activeFilters).length > 0;

  const handleFilters = (filterValues: FilterFormValues) => {
    const filtersToApply = Object.keys(filterValues).length
      ? clearEmptyValues({
          fieldTags: filterValues.fieldTags?.map((tag) => tag.key),
          fieldNames: filterValues.fieldNames?.map((tag) => tag.key),
          enabled: convertToBooleanValue(filterValues.enabled),
        })
      : {};

    setActiveFilters(filtersToApply);
  };

  return (
    <div className="h-full">
      <CardHeader hasBorder={false} className="!mb-0">
        <div className="w-full flex flex-1">
          {!!tagAssignmentRules?.length && (
            <>
              <SearchElement setSearchParam={setSearchParam} />
              <Filters onSubmit={handleFilters} />
            </>
          )}

          <div className="flex gap-2 ml-auto items-center">
            <Button onClick={() => navigate('add')}>
              <FormattedMessage {...emptyPageMessages.createTagAssignmentRulesText} />
            </Button>
            <Button onClick={() => setIsImportModalOpen(true)} variant="ghost">
              <ArrowUpOnSquareIcon className="h-6 w-6 text-primary-gray-300" />
            </Button>
            <Button onClick={() => callExport(ExportType.TagAssignmentRule)} variant="ghost">
              <ArrowDownOnSquareIcon className="h-6 w-6 text-primary-gray-300" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <ImportFileModal
        open={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        onSuccess={() => {
          setIsImportModalOpen(false);
          queryClient.invalidateQueries({
            queryKey: ['getTagAssignmentRules'],
          });
          queryClient.invalidateQueries({
            queryKey: ['getTagAssignmentRuleById'],
          });
        }}
        importedEntityType={ImportedEntityType.TagAssignmentRule}
      />
      <TagAssignmentRulesList
        hasActiveFilters={hasActiveFilters}
        searchParam={searchParam}
        activeFilters={activeFilters}
      />
    </div>
  );
}
