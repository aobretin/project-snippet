import { ChevronRightIcon, ChevronDownIcon } from '@heroicons/react/20/solid';
import { Card, CardHeader, IconButton, CardBody, Collapse } from '@material-tailwind/react';
import clsx from 'clsx';
import H3 from './Text/H3';
import { ReactNode, useState } from 'react';

type CollapseCardProps = {
  children: ReactNode;
  className?: string;
  isInitialOpened?: boolean;
  disabled?: boolean;
  title: string;
};

export default function CollapseCard({
  children,
  className,
  title,
  isInitialOpened = false,
}: CollapseCardProps) {
  const [isVisible, setIsVisible] = useState(isInitialOpened);
  const id = `collapse-card-${title}`;
  const toggle = () => setIsVisible((current) => !current);

  return (
    <Card shadow={isVisible} className={clsx('transition-all duration-300', className)}>
      <CardHeader floated={false} shadow={false}>
        <div className="flex flex-row items-center">
          <IconButton id={id} variant="text" className=" w-6 h-6" onMouseDown={toggle}>
            <ChevronRightIcon
              className={clsx('w-4 h-4 transition-transform duration-300', {
                'rotate-90': isVisible,
              })}
            />
          </IconButton>
          <label htmlFor={id} onMouseDown={toggle}>
            <H3>{title}</H3>
          </label>
        </div>
      </CardHeader>
      <CardBody>
        <Collapse open={isVisible}>{children}</Collapse>
      </CardBody>
    </Card>
  );
}

export function CollapsePanel({
  children,
  className,
  title,
  disabled,
  isInitialOpened = false,
}: CollapseCardProps) {
  const [isVisible, setIsVisible] = useState(isInitialOpened);
  const id = `collapse-panel-${title}`;
  const toggle = () => {
    if (disabled) return;
    setIsVisible((current) => !current);
  };

  return (
    <Card shadow={isVisible} className={clsx('transition-all duration-300 py-4', className)}>
      <CardHeader floated={false} shadow={false}>
        <div className="flex flex-row items-center justify-between">
          <label htmlFor={id} onMouseDown={toggle}>
            <H3>{title}</H3>
          </label>
          <IconButton
            disabled={disabled}
            id={id}
            variant="text"
            className="w-6 h-6"
            onMouseDown={toggle}
          >
            <ChevronDownIcon
              className={clsx('w-6 h-6 transition-transform duration-300', {
                'rotate-180': isVisible,
              })}
            />
          </IconButton>
        </div>
      </CardHeader>
      <CardBody className="p-2">
        <Collapse open={isVisible}>{children}</Collapse>
      </CardBody>
    </Card>
  );
}
