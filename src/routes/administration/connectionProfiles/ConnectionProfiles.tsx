import { useState } from 'react';
import { FormattedMessage, IntlShape, useIntl } from 'react-intl';
import { Link, useNavigate, useRouteLoaderData } from 'react-router';
import { ConnectionProfile } from 'api-gen/api';
import { Typography } from '@material-tailwind/react';

import Button from 'components/Button/Button';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import SearchElement from 'components/SearchElement/SearchElement';
import Pagination, { usePagination } from 'components/Table/Pagination';
import Table, { Header } from 'components/Table/Table';
import TruncatedText from 'components/TruncatedText/TruncatedText';
import { CONNECTION_PROFILES } from 'router/ids';
import { ConnectionProfilesLoaderReturnType } from 'router/loaders/connectionProfiles';

import Filters, { FilterFormValues } from './Filter';
import { messages } from './messages';

function makeFilter(options: Partial<FilterFormValues>, searchQuery: string) {
  return function filterProfiles(profile: ConnectionProfile): boolean {
    const groups = options.groups?.map((g) => g.value) || [];
    const { type, enabled } = options;

    if (groups.length > 0 && !profile.accessGroups.some((g) => groups.includes(g))) {
      return false;
    }
    if ((profile.enabled && enabled === '0') || (!profile.enabled && enabled === '1')) {
      return false;
    }
    if (type?.value && type.value !== profile.type) {
      return false;
    }

    if (searchQuery && searchQuery.trim()) {
      const searchLowerCase = searchQuery.trim().toLowerCase();
      const { name, description, type: profileType } = profile;
      if (
        ![name, description, profileType].some((field) =>
          field?.toLowerCase().includes(searchLowerCase)
        )
      ) {
        return false;
      }
    }

    return true;
  };
}

function useToRow() {
  const intl = useIntl();
  return (profile: ConnectionProfile) => ({
    name: (
      <Link to={profile._id || ''}>
        <Typography variant="small" color="blue" className="font-normal w-full flex">
          <span className="flex-1 truncate mr-2">
            <TruncatedText text={profile.name} />
          </span>
        </Typography>
      </Link>
    ),
    description: profile.description,
    groups: profile.accessGroups.map((g) => g.substring(1)),
    type: intl.formatMessage(messages[profile.type]),
    details: profile.details,
    enabled: profile.enabled ? 'Yes' : 'No',
  });
}

function tableHeaders(intl: IntlShape): Header[] {
  return [
    { name: 'name', label: intl.formatMessage(messages.name), hideSort: true },
    { name: 'description', label: intl.formatMessage(messages.description), hideSort: true },
    { name: 'groups', label: intl.formatMessage(messages.groups), hideSort: true },
    { name: 'type', label: intl.formatMessage(messages.type), hideSort: true },
    { name: 'details', label: intl.formatMessage(messages.details), hideSort: true },
    { name: 'enabled', label: intl.formatMessage(messages.enabled), hideSort: true },
  ];
}

export default function ConnectionProfiles() {
  const intl = useIntl();
  const navigate = useNavigate();
  const profiles = useRouteLoaderData(CONNECTION_PROFILES) as ConnectionProfilesLoaderReturnType;
  const [activeFilters, setActiveFilters] = useState<Partial<FilterFormValues>>({});
  const [searchQuery, setSearchQuery] = useState<string>('');
  const searchInFields = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
    setPage(1);
  };

  const isEmpty = Array.isArray(profiles) && profiles.length === 0;
  const filteredProfiles = profiles.filter((profile: ConnectionProfile) =>
    makeFilter(activeFilters, searchQuery)(profile)
  );
  const toRow = useToRow();

  const { page, setPage, itemsPerPage, setItemsPerPage, firstIndex, lastIndex } = usePagination();

  return (
    <div className="h-full">
      <CardHeader hasBorder={false} className="!mb-0">
        <div className="w-full flex flex-1">
          {!isEmpty && (
            <>
              <SearchElement onChange={searchInFields} />
              <Filters onSubmit={setActiveFilters} />
            </>
          )}

          <div className="flex gap-2 ml-auto items-center">
            <Button onClick={() => navigate('create')}>
              <FormattedMessage {...messages.create} />
            </Button>
          </div>
        </div>
      </CardHeader>
      <Table
        headers={tableHeaders(intl)}
        rows={filteredProfiles.slice(firstIndex, lastIndex).map(toRow)}
      />
      <Pagination
        currentPage={page}
        totalItems={filteredProfiles.length}
        setPageNumber={setPage}
        numberOfItems={itemsPerPage}
        setNumberOfItems={setItemsPerPage}
      />
    </div>
  );
}
