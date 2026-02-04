import { useState } from 'react';
import { IntlShape, useIntl } from 'react-intl';
import { useNavigate } from 'react-router';
import { TagAssignmentRuleGetRequest } from 'api-gen/api';
import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

import Button from 'components/Button/Button';
import ConfirmDialog from 'components/Dialog/ConfirmDialog';
import { Loader } from 'components/Loader/Loader';
import Pagination from 'components/Table/Pagination';
import Table, { Header } from 'components/Table/Table';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';
import { useNotifications } from 'lib/contexts/notifications';
import { castSetToArray, extractMetaDataValuesAndJoin } from 'lib/metaData';
import { NotificationTypes } from 'models/notifications';
import { useDeleteTagAssignmentRule } from 'query/tagAssignmentRules/mutations';

import EmptyTagAssignmentRules from '../EmptyTagAssignmentRules/EmptyTagAssignmentRules';
import useTagAssignmentRules from '../useTagAssignmentRules';
import { messages } from './messages';

const generateTableHeader = (intl: IntlShape): Header[] => [
  { name: 'name', label: intl.formatMessage(messages.name) },
  { name: 'description', label: intl.formatMessage(messages.description) },
  {
    name: 'fieldTags',
    label: intl.formatMessage(messages.fieldTags),
    hideSort: true,
    width: '15%',
  },
  {
    name: 'fieldNames',
    label: intl.formatMessage(messages.fieldName),
    hideSort: true,
    width: '30%',
  },
  { name: 'enabled', label: intl.formatMessage(messages.enabled), hideSort: true },
  { name: 'actions', label: '', hideSort: true, width: '50px' },
];

const DEFAULT_ITEMS_PER_PAGE = 10;

export default function TagAssignmentRulesList({
  searchParam,
  activeFilters,
  hasActiveFilters,
}: {
  searchParam: string;
  hasActiveFilters: boolean;
  activeFilters: Partial<TagAssignmentRuleGetRequest>;
}) {
  const intl = useIntl();
  const { addNotification } = useNotifications();
  const navigate = useNavigate();
  const tableHeader = generateTableHeader(intl);
  const [deleteRuleId, setDeleteRuleId] = useState<string | null>(null);

  const {
    sortByHeader,
    sortParams,
    tagAssignmentRules,
    pageNumber,
    totalItems,
    setPageNumber,
    setNumberOfItems,
    numberOfItems,
    isLoading,
  } = useTagAssignmentRules({
    itemsPerPage: DEFAULT_ITEMS_PER_PAGE,
    searchParam,
    ...activeFilters,
  });

  const { mutate: deleteTagAssignmentRule, isPending: isDeleteLoading } =
    useDeleteTagAssignmentRule();

  const handleDeleteTagAssignmentRule = () => {
    deleteTagAssignmentRule(
      {
        id: deleteRuleId as string,
      },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.ruleDeleteSuccess),
            type: NotificationTypes.SUCCESS,
          });
          setDeleteRuleId(null);
        },
        onError() {
          addNotification({
            message: intl.formatMessage(messages.ruleDeleteError),
            type: NotificationTypes.ERROR,
          });
        },
      }
    );
  };

  if (isLoading) {
    return <Loader />;
  }

  return !tagAssignmentRules?.length ? (
    <EmptyTagAssignmentRules hasActiveFilters={hasActiveFilters} />
  ) : (
    <div className="flex flex-col h-full overflow-hidden">
      <Table
        headers={tableHeader}
        sortByHeader={sortByHeader}
        {...sortParams}
        rows={
          tagAssignmentRules.map(({ _id, name, description, fieldTags, fieldNames, enabled }) => {
            const enabledString = enabled
              ? intl.formatMessage(messages.yes)
              : intl.formatMessage(messages.no);

            return {
              id: _id,
              name,
              description: description ?? NO_VALUE_PLACEHOLDER,
              fieldTags: extractMetaDataValuesAndJoin(castSetToArray(fieldTags)),
              fieldNames: extractMetaDataValuesAndJoin(castSetToArray(fieldNames)),
              enabled: enabledString,
              actions: (
                <div className="flex">
                  <Button onClick={() => navigate(_id as string)} variant="ghost">
                    <PencilIcon className="h-5 w-5 text-primary-gray-300" />
                  </Button>
                  <Button onClick={() => setDeleteRuleId(_id as string)} variant="ghost">
                    <TrashIcon className="h-5 w-5 text-primary-gray-300" />
                  </Button>
                </div>
              ),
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
      <ConfirmDialog
        text={intl.formatMessage(messages.deleteModalText)}
        confirmButtonText={intl.formatMessage(messages.deleteButtonLabel)}
        confirmButtonAction={handleDeleteTagAssignmentRule}
        confirmButtonIsLoading={isDeleteLoading}
        icon={<TrashIcon className="text-notification-error" />}
        confirmButtonClassName="text-primary-gray-white bg-notification-error hover:bg-secondary-red-400 disabled:bg-secondary-red-400 disabled:text-primary-gray-white"
        onClose={() => setDeleteRuleId(null)}
        open={!!deleteRuleId}
        title={intl.formatMessage(messages.deleteModalTitle)}
        hasConfirm={false}
      />
    </div>
  );
}
