import { InformationCircleIcon } from '@heroicons/react/24/outline';
import { IconButton, Popover, PopoverContent, PopoverHandler } from '@material-tailwind/react';
import { ReactNode } from 'react';

type PopoverIconProps = {
  children: ReactNode;
};

export default function PopoverIcon({ children }: PopoverIconProps) {
  return (
    <Popover>
      <PopoverHandler>
        <IconButton
          size="sm"
          className="rounded-full bg-transparent shadow-none text-black hover:shadow-none"
          ripple={false}
        >
          <InformationCircleIcon className="h-5 w-5" />
        </IconButton>
      </PopoverHandler>
      <PopoverContent className="bg-primary-blue-700 text-white max-w-xl">
        <div className="flex flex-col gap-3">{children}</div>
      </PopoverContent>
    </Popover>
  );
}
