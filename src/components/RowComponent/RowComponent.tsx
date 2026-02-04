import clsx from 'clsx';
import TruncatedText from 'components/TruncatedText/TruncatedText';

export const RowComponent = ({
  label,
  className,
  multiLine = 3,
  children,
  isTruncated = true,
}: {
  label: string;
  className?: string;
  multiLine?: number;
  children: React.ReactNode;
  isTruncated?: boolean;
}) => {
  return (
    <div className={clsx(`flex mb-4 text-[14px]`, className)}>
      <span className="text-primary-gray-300 flex-1">{label}</span>
      <div className="flex-1 overflow-hidden">
        {isTruncated ? <TruncatedText text={children} multiLine={multiLine} /> : children}
      </div>
    </div>
  );
};
