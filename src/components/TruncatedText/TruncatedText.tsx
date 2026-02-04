import { useEffect, useRef, useState } from 'react';
import { Tooltip } from '@material-tailwind/react';
import clsx from 'clsx';

export interface TruncatedTextProps {
  text: React.ReactNode;
  multiLine?: number;
  className?: string;
  toolTipContentClassName?: string;
}

export default function TruncatedText({
  text,
  multiLine,
  className,
  toolTipContentClassName,
}: TruncatedTextProps) {
  const [isTextOverflowing, setIsTextOverflowing] = useState<boolean>(false);
  const textRef = useRef<HTMLDivElement>(null);

  const handleOverflow = () => {
    if (textRef.current) {
      const isOverflowingWidth: boolean = textRef.current.scrollWidth > textRef.current.clientWidth;
      const isOverflowingHeight: boolean =
        textRef.current.scrollHeight > textRef.current.clientHeight;
      const isOverflowingMultiLine: boolean = isOverflowingHeight && !!multiLine;

      setIsTextOverflowing(isOverflowingWidth || isOverflowingMultiLine);
    }
  };

  useEffect(() => {
    handleOverflow();

    window.addEventListener('resize', handleOverflow);

    return () => {
      window.removeEventListener('resize', handleOverflow);
    };
  });

  return (
    <div className="relative">
      <div
        ref={textRef}
        className={clsx(
          className,
          {
            tooltip: isTextOverflowing,
            truncate: !multiLine,
            'truncate-multiline': multiLine,
          },
          'overflow-hidden'
        )}
        style={
          multiLine
            ? {
                display: '-webkit-box',
                WebkitBoxOrient: 'vertical',
                WebkitLineClamp: multiLine,
                wordBreak: 'break-word',
              }
            : {}
        }
      >
        {text}
      </div>
      {isTextOverflowing && (
        <Tooltip
          content={text}
          className="border border-blue-gray-50 bg-white px-4 py-3 shadow-xl shadow-black/10 text-black max-w-xl overflow-x-auto z-[99999]"
          placement="top-end"
        >
          <div
            className={clsx(
              'absolute top-0 left-0 w-full h-full opacity-0 hover:opacity-100 cursor-pointer',
              toolTipContentClassName
            )}
          />
        </Tooltip>
      )}
    </div>
  );
}
