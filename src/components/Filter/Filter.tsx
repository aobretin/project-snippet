import React from 'react';

import { FormattedMessage } from 'react-intl';

import { messages } from './messages';
import { FunnelIcon } from '@heroicons/react/20/solid';
import { Popover, PopoverHandler, PopoverContent } from '@material-tailwind/react';
import { YES_NO_ALL_ENUM } from 'hooks/useFilterForm';
import Button from 'components/Button/Button';

interface FilterProps extends React.PropsWithChildren {
  active: boolean;
  open: boolean;
  hideFilterBtn?: boolean;
  handleOpen: () => void;
  onSubmit: () => void;
  onCancel: () => void;
  onClear: (newValues?: Record<string, string>) => void;
}

export function convertToBooleanValue(value: YES_NO_ALL_ENUM): boolean | undefined {
  return ['0', '1'].includes(value) ? !!parseInt(value) : undefined;
}

export function clearEmptyValues(filter: Record<string, unknown>): Record<string, unknown> {
  const newObject = {};
  Object.keys(filter).forEach((key) => {
    if (
      !(
        filter[key] === undefined ||
        filter[key] === null ||
        (Array.isArray(filter[key]) && (filter[key] as []).length === 0)
      )
    ) {
      newObject[key] = filter[key];
    }
  });
  return newObject;
}

export default function Filter({
  active,
  open,
  hideFilterBtn = false,
  onSubmit,
  handleOpen,
  onCancel,
  onClear,
  children,
}: FilterProps) {
  return (
    <Popover open={open} handler={handleOpen} placement="bottom-start">
      <PopoverHandler>
        {!hideFilterBtn && (
          <Button size="S" variant={active ? 'primary' : 'outlined'} className="ml-4 h-12">
            <FunnelIcon className="h-4 w-4 text-primary-gray-300" />
            <FormattedMessage {...messages.filter} />
          </Button>
        )}
      </PopoverHandler>
      <PopoverContent className="w-[600px] z-10">
        {children}
        <div className="flex items-center justify-between mt-5">
          <Button size="S" variant="outlined" onClick={onCancel}>
            <FormattedMessage {...messages.cancel} />
          </Button>
          <div className="flex">
            <Button className="mr-4" size="S" variant="outlined" onClick={() => onClear()}>
              <FormattedMessage {...messages.clearFilters} />
            </Button>
            <Button variant="primary" size="S" onClick={onSubmit}>
              <FormattedMessage {...messages.apply} />
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
