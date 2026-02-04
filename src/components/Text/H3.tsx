import clsx from 'clsx';
import { DetailedHTMLProps, HTMLAttributes } from 'react';

export default function H3(
  props: DetailedHTMLProps<HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement>
) {
  const { className, ...rest } = props;
  return (
    <h3
      className={clsx(
        'font-medium text-title-3 text-primary-gray-900 tracking-[0.12px] leading-6',
        className
      )}
      {...rest}
    />
  );
}
