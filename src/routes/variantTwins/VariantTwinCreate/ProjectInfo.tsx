import { ReactNode } from 'react';
import TruncatedText from 'components/TruncatedText/TruncatedText';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';

export function ProjectInfo({
  label,
  value,
  multiLine = 3,
}: {
  label: string;
  value?: string | ReactNode;
  multiLine?: number;
}) {
  return (
    <div className="flex flex-row w-full">
      <span className="inline-block w-32 text-primary-gray-300 text-title-4 flex-shrink-0">
        {label}
      </span>
      <span className="inline-block ml-1 text-title-4 flex-1 overflow-hidden">
        <TruncatedText text={value ?? NO_VALUE_PLACEHOLDER} multiLine={multiLine} />
      </span>
    </div>
  );
}
