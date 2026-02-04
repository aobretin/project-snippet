import { FormProvider, UseFormReturn, FieldValues } from 'react-hook-form';
import clsx from 'clsx';

interface FormWrapperProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  children: React.ReactNode;
  className?: string;
}

export default function FormWrapper<T extends FieldValues>({
  form,
  children,
  className,
}: FormWrapperProps<T>) {
  return (
    <FormProvider {...form}>
      <form className={clsx('flex flex-col gap-4', className)}>{children}</form>
    </FormProvider>
  );
}
