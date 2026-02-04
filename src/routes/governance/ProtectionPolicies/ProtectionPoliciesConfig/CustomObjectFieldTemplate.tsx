import { ObjectFieldTemplateProps } from '@rjsf/utils';

export const CustomObjectFieldTemplate = ({
  title,
  properties,
  idSchema,
}: ObjectFieldTemplateProps) => {
  const isRootObject = idSchema.$id === 'root';

  if (isRootObject) {
    return (
      <div>
        {title && (
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-300">
            <h3 className="text-xl font-medium text-primary-gray-900">{title}</h3>
          </div>
        )}
        <div className="space-y-3">{properties.map((prop) => prop.content)}</div>
      </div>
    );
  }

  return (
    <div className="border border-primary-gray-100 rounded-lg p-3 mb-3">
      {title && (
        <div className="flex justify-between items-center mb-2 last:mb-0">
          <h4 className="text-lg font-medium text-primary-gray-800">{title}</h4>
        </div>
      )}
      {properties.length > 0 && (
        <div className="space-y-2 pl-2">{properties.map((prop) => prop.content)}</div>
      )}
    </div>
  );
};
