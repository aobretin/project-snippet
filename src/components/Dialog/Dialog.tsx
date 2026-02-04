import {
  DialogBody,
  DialogFooter,
  DialogHeader,
  Dialog as MTWDialog,
} from '@material-tailwind/react';
import type { DialogProps as MTWDialogProps } from '@material-tailwind/react';
import { Ref } from 'react';
import { XMarkIcon } from '@heroicons/react/20/solid';

export interface DialogProps extends Omit<MTWDialogProps, 'variant' | 'handler' | 'dismiss'> {
  open: boolean;
  onClose?: () => void;
  icon?: React.ReactNode;
  title?: string;
  actions?: React.ReactNode;
  dismiss?: boolean;
  isScrollable?: boolean;
  customClassName?: string;
}

export default function Dialog({
  open,
  onClose,
  icon,
  title,
  actions,
  children,
  dismiss = false,
  isScrollable,
  customClassName,
  ref,
  ...rest
}: DialogProps) {
  return (
    <MTWDialog
      placeholder={undefined}
      onPointerEnterCapture={undefined}
      onPointerLeaveCapture={undefined}
      className={`rounded-[4px] ${customClassName ? customClassName : ''}`}
      handler={() => onClose?.()}
      ref={ref as Ref<HTMLDivElement>}
      open={open}
      dismiss={{ outsidePress: dismiss }}
      {...rest}
    >
      <DialogHeader
        className="text-primary-gray-black flex justify-between items-center p-6"
        placeholder={undefined}
        onPointerEnterCapture={undefined}
        onPointerLeaveCapture={undefined}
      >
        <div className="flex items-center">
          {icon && <span className="w-[24px] h-[24px] mr-1.5">{icon}</span>}
          <span className="font-medium text-[20px]">{title}</span>
        </div>

        {onClose && (
          <XMarkIcon
            className="w-[24px] h-[24px] text-primary-gray-300 cursor-pointer"
            onClick={onClose}
          />
        )}
      </DialogHeader>
      <DialogBody
        className={`text-primary-gray-black font-normal px-6 ${isScrollable ? 'max-h-[400px] overflow-scroll border-b border-primary-gray-100' : ''}`}
        placeholder={undefined}
        onPointerEnterCapture={undefined}
        onPointerLeaveCapture={undefined}
      >
        {children}
      </DialogBody>
      <DialogFooter
        className="p-6"
        placeholder={undefined}
        onPointerEnterCapture={undefined}
        onPointerLeaveCapture={undefined}
      >
        {actions}
      </DialogFooter>
    </MTWDialog>
  );
}
