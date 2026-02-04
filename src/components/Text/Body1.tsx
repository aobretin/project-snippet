import clsx from 'clsx';
import { ReactNode } from 'react';

type Body1Props = {
  children: ReactNode;
  error?: boolean;
};

export default function Body1({ children, error }: Body1Props) {
  return (
    <span
      className={clsx('text-title-3 font-normal leading-6 tracking-[0.15px]', {
        'text-[#5F666B]': !error,
        'text-red-700': error,
      })}
    >
      {children}
    </span>
  );
}
