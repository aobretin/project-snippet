import clsx from 'clsx';
import { DetailedHTMLProps, HTMLAttributes } from 'react';

export default function H2(
  props: DetailedHTMLProps<HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement>
) {
  const { className, ...rest } = props;
  return (
    <h3
      className={clsx(
        'font-medium text-[20px] text-primary-gray-900 tracking-[0.12px] leading-6',
        className
      )}
      {...rest}
    />
  );
}
