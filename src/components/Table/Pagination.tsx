import { IconButton, Select, Option } from '@material-tailwind/react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/20/solid';
import clsx from 'clsx';
import { useState } from 'react';

const ITEMS_PER_PAGE_OPTIONS = [10, 20, 50] as const;
const DEFAULT_ITEMS_PER_PAGE = 10;
const getPages = (numberOfPages: number) => new Array(numberOfPages).fill('').map((_, i) => i + 1);

type PaginationProps = {
  currentPage: number;
  totalItems: number;
  setPageNumber: (i: number) => void;
  numberOfItems: number;
  setNumberOfItems: (i: number) => void;
  customItemsPerPageOptions?: readonly (number | string)[];
};
export default function Pagination({
  currentPage,
  totalItems,
  setPageNumber,
  numberOfItems,
  setNumberOfItems,
  customItemsPerPageOptions,
}: PaginationProps) {
  const numberOfPages = Math.ceil(totalItems / numberOfItems);
  const itemsPerPageOptions = customItemsPerPageOptions || ITEMS_PER_PAGE_OPTIONS;

  const isPossiblyPaginated = totalItems > ITEMS_PER_PAGE_OPTIONS[0];
  const isPaginated = !Number.isNaN(numberOfPages) && numberOfPages > 1;

  if (!isPossiblyPaginated) {
    return null;
  }

  const getPageNumbers = () => {
    if (numberOfPages <= 3 || currentPage === 1) {
      return getPages(numberOfPages).slice(0, 3);
    }

    if (currentPage === numberOfPages) {
      return getPages(numberOfPages).slice(numberOfPages - 3);
    }

    return getPages(numberOfPages).slice(currentPage - 2, currentPage + 1);
  };

  return (
    <div className="w-full flex mt-5 mb-4 justify-end">
      <div className="flex items-center">
        <Select
          label="Records per page"
          name="items-per-page"
          value={numberOfItems.toString()}
          onChange={(item) => {
            setNumberOfItems(item === 'All' ? totalItems : parseInt(item || '0'));
            setPageNumber(1);
          }}
          className="w-[120px]"
          containerProps={{ className: 'w-[120px] min-w-[unset]' }}
        >
          {itemsPerPageOptions.map((n) => (
            <Option key={n} value={n.toString()}>
              {n}
            </Option>
          ))}
        </Select>
      </div>
      {isPaginated && (
        <div className="flex items-center">
          <IconButton
            variant="text"
            className="ml-2 h-8 w-8 text-primary-gray-300"
            onClick={() => currentPage > 1 && setPageNumber(currentPage - 1)}
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </IconButton>
          {getPageNumbers().map((pageNumber) => {
            return (
              <IconButton
                variant={currentPage === pageNumber ? 'filled' : 'text'}
                className={clsx(
                  'ml-2 h-8 w-8 text-primary-gray-900 font-normal',
                  currentPage === pageNumber ? 'bg-primary-blue-40 text-primary-blue-700' : ''
                )}
                key={pageNumber}
                onClick={() => setPageNumber(pageNumber)}
              >
                {pageNumber}
              </IconButton>
            );
          })}

          <IconButton
            variant="text"
            className="ml-2 h-8 w-8 text-primary-gray-300"
            onClick={() => currentPage < numberOfPages && setPageNumber(currentPage + 1)}
          >
            <ChevronRightIcon className="h-5 w-5" />
          </IconButton>
        </div>
      )}
    </div>
  );
}

export function usePagination(defaultItemsPerPage = DEFAULT_ITEMS_PER_PAGE) {
  const [page, setPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(defaultItemsPerPage);

  const firstIndex = (page - 1) * itemsPerPage;
  const lastIndex = firstIndex + itemsPerPage;

  return { page, setPage, itemsPerPage, setItemsPerPage, firstIndex, lastIndex };
}
