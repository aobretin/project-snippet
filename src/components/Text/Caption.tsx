import clsx from 'clsx';
import { ReactNode } from 'react';

type CaptionProps = {
  children: ReactNode;
  error?: boolean;
};

export default function Caption({ children, error }: CaptionProps) {
  return (
    <span
      className={clsx('text-title-5 leading-4 tracking-[0.4px]', {
        'text-primary-gray-300': !error,
        'text-red-700': error,
      })}
    >
      {children}
    </span>
  );
}
