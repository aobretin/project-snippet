import { PropsWithChildren, useState } from 'react';
import { Bars3Icon, BarsArrowDownIcon, BarsArrowUpIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';

import Checkbox from 'components/Checkbox/Checkbox';
import TruncatedText from 'components/TruncatedText/TruncatedText';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';

export type Header = {
  name: string;
  label: string | JSX.Element;
  rightLabelContent?: string | JSX.Element;
  width?: string; // Width in css e.g. 100px, 75%, etc
  hideSort?: boolean;
};

export enum GenericSortOrderEnum {
  Ascending = 'ascending',
  Descending = 'descending',
}

export type GenericSortParams = {
  sortOrder: string;
  sortColumn: string;
};

type TableProps = {
  className?: string;
  headers: Header[];
  rows: object[];
  multiselect?: boolean;
  selectedRows?: number[];
  sortByHeader?: (header: string) => void;
  onRowSelected?: (selectedRows: number[], selectedRecords?: object[]) => void;
  sortColumn?: string;
  sortOrder?: string;
  cellWidth?: number;
};

type CellProps = PropsWithChildren & {
  checkbox?: boolean;
  maxWidth?: number;
};

type HeaderProps = Omit<CellProps, 'width'> & {
  onSortClick?: () => void;
  hideSort?: boolean;
  column?: string;
  width?: string;
  sortParams?: GenericSortParams;
};

const HeaderCell = ({
  checkbox,
  hideSort,
  sortParams,
  column,
  width,
  children,
  onSortClick = () => null,
}: HeaderProps) => {
  let SortIcon = Bars3Icon;
  if (sortParams && column === sortParams.sortColumn) {
    SortIcon =
      sortParams.sortOrder === GenericSortOrderEnum.Ascending ? BarsArrowDownIcon : BarsArrowUpIcon;
  }

  return (
    <th
      className={clsx(
        'leading-4  h-4 border-b-2 border-solid border-primary-gray-40 text-title-4 font-medium text-left [&:not(:last-child)>*]:border-r-2',
        checkbox ? 'w-10' : `py-3 pl-3`
      )}
      style={{ width }}
    >
      <div className="h-6 border-solid border-primary-gray-40 flex items-center gap-1">
        <div className="flex-1">{children}</div>
        {!hideSort && !checkbox && (
          <SortIcon
            strokeWidth={2}
            onClick={onSortClick}
            strokeOpacity={0.4}
            className="h-4 w-4 mr-3 cursor-pointer"
          />
        )}
      </div>
    </th>
  );
};

const TableCell = ({ checkbox, maxWidth, children }: CellProps) => (
  <td
    className={clsx(`leading-5 h-4 text-left`, checkbox ? '' : 'p-3')}
    style={{ maxWidth: `${maxWidth}rem` }}
  >
    {children}
  </td>
);

export default function Table({
  className = '',
  headers = [],
  rows = [],
  multiselect = false,
  onRowSelected = () => [],
  sortByHeader = () => null,
  sortColumn,
  sortOrder,
  cellWidth = 25,
}: TableProps) {
  const [selectedRows, setSelectedRows] = useState([] as number[]);

  const toggleSelectRow = (rowIndex: number) => {
    let nextSelectedRows;
    if (selectedRows.includes(rowIndex)) {
      nextSelectedRows = selectedRows.filter((n) => n !== rowIndex);
    } else {
      nextSelectedRows = selectedRows.concat(rowIndex);
    }
    setSelectedRows(nextSelectedRows);
    onRowSelected(
      nextSelectedRows,
      nextSelectedRows.map((selectedIndex) => rows[selectedIndex])
    );
  };

  const toggleSelectAll = () => {
    let nextSelectedRows;
    if (selectedRows.length == rows.length) {
      nextSelectedRows = [];
    } else {
      nextSelectedRows = rows.map((_, i) => i);
    }
    setSelectedRows(nextSelectedRows);
    onRowSelected(
      nextSelectedRows,
      nextSelectedRows.map((rowIndex) => rows[rowIndex])
    );
  };

  return (
    <table className={clsx('w-full', className)}>
      <thead className="h-4">
        <tr className="h-4">
          {multiselect && (
            <HeaderCell checkbox>
              <Checkbox
                disabled={rows.length === 0}
                onChange={toggleSelectAll}
                checked={rows.length > 0 && rows.length === selectedRows.length}
                containerProps={{ className: 'p-1' }}
              />
            </HeaderCell>
          )}
          {headers.map((header, i) => (
            <HeaderCell
              key={i}
              width={header.width as string | undefined}
              column={header.name}
              onSortClick={() => sortByHeader(header.name)}
              hideSort={header.hideSort}
              sortParams={sortOrder && sortColumn ? { sortOrder, sortColumn } : undefined}
            >
              <div className="flex justify-between items-center ">
                <span>{header.label}</span>
                <span>{header.rightLabelContent}</span>
              </div>
            </HeaderCell>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => {
          const customKey =
            Object.entries(row).find(([fieldName]) => fieldName === 'key')?.[1] ?? i;

          return (
            <tr key={customKey} className="border-solid border-primary-gray-40 border-b">
              {multiselect && (
                <TableCell checkbox maxWidth={cellWidth}>
                  <Checkbox
                    onChange={() => toggleSelectRow(i)}
                    checked={selectedRows.includes(i)}
                    containerProps={{ className: 'p-1' }}
                  />
                </TableCell>
              )}
              {Object.entries(row).map(([fieldName, fieldValue], j) => {
                if (['id', 'key'].includes(fieldName)) return null;
                const isObject = typeof fieldValue === 'object';

                const normalizedValue = Array.isArray(fieldValue)
                  ? fieldValue.join(', ')
                  : fieldValue;

                return (
                  <TableCell key={j} maxWidth={cellWidth}>
                    {normalizedValue ? (
                      isObject ? (
                        normalizedValue
                      ) : (
                        <TruncatedText text={normalizedValue} />
                      )
                    ) : (
                      NO_VALUE_PLACEHOLDER
                    )}
                  </TableCell>
                );
              })}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
