import { Card } from '@material-tailwind/react';
import { boxShadowClass } from 'styles/reusable';

export default function PageCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card
      className={`flex-1 flex py-6 px-4 rounded-[4px] text-inherit ${className} ${boxShadowClass}`}
    >
      {children}
    </Card>
  );
}
