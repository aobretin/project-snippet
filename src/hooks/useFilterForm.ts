import { BaseSyntheticEvent, useEffect, useState } from 'react';
import { useForm, FieldValues, UseFormReturn, DefaultValues } from 'react-hook-form';

export enum YES_NO_ALL_ENUM {
  YES = '1',
  NO = '0',
  ALL = 'all',
}

interface UseFilterFormParams<F> {
  defaultValues: F;
  onSubmit: (values: F) => unknown;
  disabled?: boolean;
}

type FilterFormResults<F extends FieldValues> = {
  form: UseFormReturn<F>;
  isOpen: boolean;
  isActive: boolean;
  hasError: boolean;
  appliedFilters: F;
  handleOpen: () => void;
  handleCancel: () => void;
  handleClear: (newValues?: F) => void;
  manualHandleSubmit: (newValues: F) => void;
  handleSubmit: (e?: BaseSyntheticEvent) => Promise<void>;
};

export const isFilterActive = (filter: Record<string, unknown>): boolean =>
  Object.values(filter).some((value) => {
    if (typeof value === 'undefined' || value === null || value === YES_NO_ALL_ENUM.ALL)
      return false;

    if (Array.isArray(value)) return !!value.length;
    if (typeof value === 'boolean') return !!value;

    return !!value.toString();
  });

export function useFilterForm<FormShape extends FieldValues>({
  defaultValues,
  disabled,
  onSubmit,
}: UseFilterFormParams<FormShape>): FilterFormResults<FormShape> {
  const [applied, setApplied] = useState<FormShape>(defaultValues);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(isFilterActive(defaultValues));

  const hookForm = useForm<FormShape>({
    defaultValues: defaultValues as DefaultValues<FormShape>,
    shouldUnregister: false,
  });

  const { handleSubmit, reset, formState } = hookForm;
  const { errors } = formState;

  const setValues = (values: FormShape) => {
    reset(values);
  };

  const handleOpen = () => {
    setOpen(!disabled);
  };

  const handleClear = (newValues = defaultValues) => {
    setValues(newValues);
    setApplied(newValues);
    onSubmit(newValues);
    setActive(false);
    setOpen(false);
  };

  const handleCancel = () => {
    setValues(applied);
    setOpen(false);
  };

  const manualHandleSubmit = (formValues: FormShape): void => {
    setApplied(formValues);
    setValues(formValues);
    setActive(true);
    onSubmit(formValues);
  };

  const internalSubmitHandler = (formValues: FormShape): void => {
    setApplied(formValues);
    setActive(true);
    setOpen(false);
    onSubmit(formValues);
  };

  const hasError = Object.keys(errors).length > 0;

  useEffect(() => {
    if (open && disabled) {
      setOpen(false);
    }
  }, [open, disabled, setOpen]);

  return {
    form: hookForm,
    isOpen: open,
    isActive: active,
    hasError,
    appliedFilters: applied,
    handleOpen,
    manualHandleSubmit,
    handleCancel,
    handleClear,
    handleSubmit: handleSubmit(internalSubmitHandler),
  };
}
