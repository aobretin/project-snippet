import Button from 'components/Button/Button';
import {
  PlusIcon,
  MinusIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  ClipboardIcon,
} from '@heroicons/react/20/solid';

import { IconButtonProps, ArrayFieldTemplateProps } from '@rjsf/utils';

export const CustomAddButton = (props: IconButtonProps) => (
  <Button
    variant="primary"
    size="S"
    isIconButton
    onClick={props.onClick}
    disabled={props.disabled}
    className="ml-2"
  >
    <PlusIcon className="h-4 w-4" />
  </Button>
);

export const CustomRemoveButton = (props: IconButtonProps) => (
  <Button
    variant="secondary"
    size="S"
    isIconButton
    onClick={props.onClick}
    disabled={props.disabled}
    className="text-white bg-notification-error"
  >
    <MinusIcon className="h-4 w-4" />
  </Button>
);

export const CustomMoveUpButton = (props: IconButtonProps) => (
  <Button
    variant="secondary"
    size="S"
    isIconButton
    onClick={props.onClick}
    disabled={props.disabled}
  >
    <ArrowUpIcon className="h-4 w-4" />
  </Button>
);

export const CustomMoveDownButton = (props: IconButtonProps) => (
  <Button
    variant="secondary"
    size="S"
    isIconButton
    onClick={props.onClick}
    disabled={props.disabled}
  >
    <ArrowDownIcon className="h-4 w-4" />
  </Button>
);

export const CustomCopyButton = (props: IconButtonProps) => (
  <Button
    variant="secondary"
    size="S"
    isIconButton
    onClick={props.onClick}
    disabled={props.disabled}
  >
    <ClipboardIcon className="h-4 w-4" />
  </Button>
);

export const CustomArrayFieldTemplate = (props: ArrayFieldTemplateProps) => {
  return (
    <div className="border border-primary-gray-100 rounded-md p-4 my-2">
      <div className="flex justify-between items-center mb-2 last:mb-0">
        {props.title && <h4 className="text-primary-gray-800 font-medium">{props.title}</h4>}
        {props.canAdd && (
          <CustomAddButton onClick={props.onAddClick} disabled={false} registry={props.registry} />
        )}
      </div>

      {props.items.map((element) => (
        <div key={element.key} className="mb-2 border-primary-gray-100 rounded-md">
          <div className="flex items-center gap-4">
            <div className="flex-grow">{element.children}</div>
            <div className="flex items-center gap-2">
              <CustomMoveUpButton
                onClick={element.onReorderClick(element.index, element.index - 1)}
                disabled={!element.hasMoveUp}
                registry={props.registry}
              />
              <CustomMoveDownButton
                onClick={element.onReorderClick(element.index, element.index + 1)}
                disabled={!element.hasMoveDown}
                registry={props.registry}
              />
              <CustomRemoveButton
                onClick={element.onDropIndexClick(element.index)}
                disabled={!element.hasRemove}
                registry={props.registry}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export const EmptySubmitButton = () => null;
