import clsx from 'clsx';
import { ReactNode } from 'react';

type Body2Props = {
  children: ReactNode;
  className?: string;
  error?: boolean;
};

export default function Body2({ children, className, error }: Body2Props) {
  return (
    <span
      className={clsx(
        'text-title-4 font-normal leading-5 tracking-[0.15px]',
        {
          'text-primary-blue-700': !error,
          'text-red-700': error,
        },
        className
      )}
    >
      {children}
    </span>
  );
}
