import { FieldValues, FieldPath, ControllerProps } from 'react-hook-form';

export interface DropdownOptions {
  key?: string;
  label: string;
  value: string;
}

export type Rules<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = ControllerProps<TFieldValues, TName>['rules'];
