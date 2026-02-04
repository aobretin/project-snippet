import clsx from 'clsx';
import Chip from 'components/Chip/Chip';
import TruncatedText from 'components/TruncatedText/TruncatedText';

interface CardHeaderProps {
  title?: React.ReactNode | string;
  hasBorder?: boolean;
  children?: React.ReactNode;
  className?: string;
  description?: string;
  chip?: {
    label: string;
    color: string;
  };
}

export default function CardHeader({
  title,
  children,
  className,
  chip,
  description,
  hasBorder = true,
}: CardHeaderProps) {
  return (
    <div
      className={clsx(
        'w-full flex justify-between items-center pb-6 mb-10',
        {
          ['border-b border-primary-gray-40']: hasBorder,
        },
        className
      )}
    >
      <div className="flex flex-col text-ellipsis whitespace-nowrap overflow-hidden max-w-[90rem]">
        <div className="flex items-center">
          {chip && <Chip value={chip.label} className={`${chip.color} mr-2`} />}
          {typeof title === 'string' ? (
            <h1 className="text-ellipsis whitespace-nowrap overflow-hidden">
              <TruncatedText text={title} />
            </h1>
          ) : (
            title
          )}
        </div>
        <span className="whitespace-pre-wrap max-w-6xl">
          <TruncatedText text={description as string} multiLine={2} />
        </span>
      </div>

      <div className="flex justify-end items-center gap-4 flex-1">{children}</div>
    </div>
  );
}
