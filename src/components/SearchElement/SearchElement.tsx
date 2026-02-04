import { useIntl } from 'react-intl';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

import Input from 'components/Input/Input';

import { messages } from './messages';

export interface SearchElementProps {
  setSearchParam?: (value: string) => void;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  name?: string;
}

export default function SearchElement({
  setSearchParam,
  onChange,
  name = 'search',
}: SearchElementProps) {
  const intl = useIntl();

  return (
    <div>
      <Input
        name={name}
        label={intl.formatMessage(messages.searchLabel)}
        iconLeft={<MagnifyingGlassIcon strokeWidth={2} strokeOpacity={0.4} className="h-5 w-5" />}
        onChange={onChange ? onChange : (e) => setSearchParam?.(e.target.value)}
        isSearch
      />
    </div>
  );
}
