import { useFormContext } from 'react-hook-form';
import { generateSchemaFromJson } from './utils';
import { RegistryWidgetsType, TemplatesType } from '@rjsf/utils';
import Form from '@rjsf/core';
import validator from '@rjsf/validator-ajv8';
import { FILE_TYPES } from '../ProtectionPolicies';
import {
  CustomArrayFieldTemplate,
  CustomAddButton,
  CustomRemoveButton,
  CustomMoveUpButton,
  CustomMoveDownButton,
  CustomCopyButton,
  EmptySubmitButton,
} from './CustomButtons';
import { CustomFieldTemplate } from './CustomFieldTemplate';
import { CustomInputWidget } from './CustomInputWidget';
import { CustomObjectFieldTemplate } from './CustomObjectFieldTemplate';

interface JSONBuilderProps {
  currentSelectedFileIndex: number;
  shouldControlsBeDisabled: boolean;
}

export default function JSONBuilder({
  currentSelectedFileIndex,
  shouldControlsBeDisabled,
}: JSONBuilderProps) {
  const { watch, setValue } = useFormContext();
  const fileContent = watch(`files[${currentSelectedFileIndex}].content`);
  const fileType = watch(`files[${currentSelectedFileIndex}].type`);

  if (fileType !== FILE_TYPES.JSON) {
    return null;
  }

  const schema = generateSchemaFromJson(JSON.parse(fileContent));

  const templates: Partial<TemplatesType> = {
    ObjectFieldTemplate: CustomObjectFieldTemplate,
    FieldTemplate: CustomFieldTemplate,
    ArrayFieldTemplate: CustomArrayFieldTemplate,
    ButtonTemplates: {
      AddButton: CustomAddButton,
      RemoveButton: CustomRemoveButton,
      MoveUpButton: CustomMoveUpButton,
      MoveDownButton: CustomMoveDownButton,
      CopyButton: CustomCopyButton,
      SubmitButton: EmptySubmitButton,
    },
  };

  const widgets: RegistryWidgetsType = {
    TextWidget: CustomInputWidget,
  };

  return (
    <Form
      schema={schema}
      disabled={shouldControlsBeDisabled}
      templates={templates}
      widgets={widgets}
      validator={validator}
      formData={JSON.parse(fileContent)}
      onChange={(e) => {
        setValue(`files[${currentSelectedFileIndex}].content`, JSON.stringify(e.formData, null, 2));
      }}
      noHtml5Validate
      showErrorList={false}
      liveValidate
      omitExtraData
      focusOnFirstError
    />
  );
}
