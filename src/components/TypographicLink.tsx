import { Typography, TypographyProps } from '@material-tailwind/react';
import { Link, LinkProps } from 'react-router';

type TypographicLinkProps = TypographyProps & Pick<LinkProps, 'to'>;

export default function TypographicLink({
  children,
  to,
  ref: _ref,
  ...rest
}: TypographicLinkProps) {
  return (
    // we need this because Typography doesn't have the "to" prop
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    <Typography as={Link} to={to} {...rest}>
      {children}
    </Typography>
  );
}
