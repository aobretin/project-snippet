import { FieldTemplateProps } from '@rjsf/utils';

export const CustomFieldTemplate = ({
  classNames,
  style,
  help,
  description,
  errors,
  children,
}: FieldTemplateProps) => {
  return (
    <div className={classNames} style={style}>
      {children}
      {description}
      {errors}
      {help}
    </div>
  );
};
