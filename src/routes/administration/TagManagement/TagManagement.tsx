import { useState } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { useQueryClient } from '@tanstack/react-query';
import { MenuItem } from '@material-tailwind/react';
import { EllipsisVerticalIcon } from '@heroicons/react/20/solid';
import { ExportType, MetaData, MetaDataGetRequest } from 'api-gen/api';

import Button from 'components/Button/Button';
import { clearEmptyValues } from 'components/Filter/Filter';
import ImportFileModal from 'components/ImportFileModal/ImportFileModal';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import Menu from 'components/Menu';
import SearchElement from 'components/SearchElement/SearchElement';
import { useMetaData } from 'hooks/metaData/useMetaData';
import { useExport } from 'lib/export';
import { ImportedEntityType } from 'models/import';

import AddEditTagModal from './AddEditTagModal/AddEditTagModal';
import BulkAddTagsModal from './BulkAddTagsModal/BulkAddTagsModal';
import { messages as emptyPageMessages } from './EmptyTags/messages';
import Filters, { FilterFormValues } from './Filters/Filters';
import TagManagementList from './TagManagementList/TagManagementList';
import { messages } from './messages';

export default function TagManagement() {
  const intl = useIntl();
  const queryClient = useQueryClient();

  const [searchParam, setSearchParam] = useState<string>('');
  const [activeFilters, setActiveFilters] = useState<Partial<MetaDataGetRequest>>({});
  const [editTag, setEditTag] = useState<MetaData | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [isAddBulkModalOpen, setIsAddBulkModalOpen] = useState<boolean>(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState<boolean>(false);

  const callExport = useExport(
    'Data Embassy Tag Management Export',
    intl.formatMessage(messages.networkErrorDownload)
  );

  const { metaData } = useMetaData();
  const hasActiveFilters = Object.keys(activeFilters).length > 0;

  const handleFilters = (filterValues: FilterFormValues) => {
    const filtersToApply = Object.keys(filterValues).length
      ? clearEmptyValues({
          category: filterValues.category.map((category) => category.value),
        })
      : {};

    setActiveFilters(filtersToApply);
  };

  return (
    <div className="h-full">
      <CardHeader hasBorder={false} className="!mb-0">
        <div className="w-full flex flex-1">
          {!!metaData?.length && (
            <>
              <SearchElement setSearchParam={setSearchParam} />
              <Filters onSubmit={handleFilters} />
            </>
          )}

          <div className="flex gap-2 ml-auto items-center">
            <Button onClick={() => setIsAddModalOpen(true)}>
              <FormattedMessage {...emptyPageMessages.createTagText} />
            </Button>
            <Menu
              handler={
                <Button variant="ghost" isIconButton>
                  <EllipsisVerticalIcon className="h-5 w-5" strokeWidth={2} />
                </Button>
              }
            >
              <MenuItem onClick={() => setIsAddBulkModalOpen(true)}>
                <FormattedMessage {...messages.import} />
              </MenuItem>

              <MenuItem onClick={() => setIsImportModalOpen(true)}>
                <FormattedMessage {...messages.importJson} />
              </MenuItem>

              <MenuItem onClick={() => callExport(ExportType.MetaData)}>
                <FormattedMessage {...messages.export} />
              </MenuItem>
            </Menu>
          </div>
        </div>
      </CardHeader>
      <ImportFileModal
        open={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        onSuccess={() => {
          setIsImportModalOpen(false);
          queryClient.invalidateQueries({
            queryKey: ['getMetaData'],
          });
        }}
        importedEntityType={ImportedEntityType.Tags}
        title={intl.formatMessage(messages.importJson)}
      />
      {(isAddModalOpen || !!editTag) && (
        <AddEditTagModal
          onClose={() => {
            setIsAddModalOpen(false);
            setEditTag(null);
          }}
          editTag={editTag}
        />
      )}
      {isAddBulkModalOpen && <BulkAddTagsModal onClose={() => setIsAddBulkModalOpen(false)} />}
      <TagManagementList
        hasActiveFilters={hasActiveFilters}
        searchParam={searchParam}
        activeFilters={activeFilters}
        setEditTag={setEditTag}
      />
    </div>
  );
}
