import {
  LinkableProject,
  LinkableVariantTwin,
  ProtectionRule,
  Schema,
  VariantTwin,
} from 'api-gen/api';
import H2 from 'components/Text/H2';
import { useGetLinkableFields } from 'query/protectionRules/queries';
import { FormattedMessage, useIntl } from 'react-intl';

import { messages } from './messages';
import Select from 'components/Select/Select';
import { useEffect, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import {
  EditFieldFormValues,
  collapseRuleConfig,
  getDefaultPseudonymizationValues,
} from './helpers';

type LinkFieldSectionProps = {
  variantTwin: VariantTwin;
  schema: Schema;
  rules: ProtectionRule[];
};

interface LinkableSelectValues {
  linkableProject: string | undefined;
  linkableVariantTwin: string | undefined;
  linkableField: string | undefined;
}

const findAndReturnLinkedData = (
  transformationId: string,
  linkableData: LinkableProject[] = []
): LinkableSelectValues => {
  const foundProject = linkableData.find((project) => {
    return project.linkableVariantTwins.find((variantTwin) => {
      return variantTwin.linkableTransformations.find((transformation) => {
        return transformation.transformationId === transformationId;
      });
    });
  });

  if (!foundProject) {
    return {
      linkableProject: undefined,
      linkableVariantTwin: undefined,
      linkableField: undefined,
    };
  }

  const foundVariantTwin = foundProject.linkableVariantTwins.find((variantTwin) => {
    return variantTwin.linkableTransformations.find((transformation) => {
      return transformation.transformationId === transformationId;
    });
  });

  return {
    linkableProject: foundProject.id,
    linkableVariantTwin: (foundVariantTwin as LinkableVariantTwin).id,
    linkableField: transformationId,
  };
};

export default function LinkFieldSection({ variantTwin, schema, rules }: LinkFieldSectionProps) {
  const intl = useIntl();
  const { setValue, getValues } = useFormContext();

  const { data: linkableData } = useGetLinkableFields({
    variantTwinId: variantTwin.id,
    schema: schema,
  });

  const [linkableSelectsValues, setLinkableSelectValues] = useState<LinkableSelectValues>({
    linkableProject: undefined,
    linkableVariantTwin: undefined,
    linkableField: undefined,
  });

  const linkableProjects = linkableData?.data || [];
  const linkableVariantTwins =
    linkableProjects.find((project) => project.id === linkableSelectsValues.linkableProject)
      ?.linkableVariantTwins || [];
  const linkableTransformations =
    linkableVariantTwins.find(
      (linkableVariantTwin) => linkableVariantTwin.id === linkableSelectsValues.linkableVariantTwin
    )?.linkableTransformations || [];

  const onSelectChange = (option, name) => {
    setLinkableSelectValues((prevValues) => ({
      ...prevValues,
      [name]: option,
    }));
  };

  const onLinkedFieldChange = (transformationId?: string) => {
    const transformation = linkableTransformations.find(
      (currentTansformation) => currentTansformation.transformationId === transformationId
    );
    const protectionRuleId = transformation?.protectionRuleId;

    onSelectChange(transformationId, 'linkableField');
    setValue('protectionRuleId', protectionRuleId);
    setValue('parent', transformation);

    const rule = rules.find((r) => r.id === protectionRuleId);
    if (!rule) return;

    const newValues: Partial<EditFieldFormValues> = {
      protectionRuleId: rule.id,
      actionId: rule.action.id,
      actionName: rule.action.name,
      actionDescription: rule.action.description,
      config: collapseRuleConfig(rule),
      ...getDefaultPseudonymizationValues(
        undefined,
        transformation?.outputField.pseudonymizeConfig
      ),
    };
    for (const [k, v] of Object.entries(newValues)) {
      setValue(k, v, { shouldDirty: true });
    }
  };

  useEffect(() => {
    const transformationId = getValues('parent')?.transformationId;

    if (linkableData?.data && transformationId) {
      setLinkableSelectValues(findAndReturnLinkedData(transformationId, linkableData?.data));
    }
  }, [getValues, linkableData?.data]);

  return (
    <>
      <H2>
        <FormattedMessage {...messages.linkFieldTitle} />
      </H2>

      <div className="flex flex-col gap-8">
        <Select
          key={linkableSelectsValues.linkableProject}
          name="linkableProject"
          options={linkableProjects.map((project) => ({
            label: project.name,
            value: project.id,
          }))}
          value={linkableSelectsValues.linkableProject}
          onChange={(v) => onSelectChange(v, 'linkableProject')}
          label={intl.formatMessage(messages.linkableProjectLabel)}
          disabled={!linkableProjects.length}
        />
        <Select
          key={linkableSelectsValues.linkableVariantTwin}
          name="linkableVariantTwin"
          options={linkableVariantTwins.map((linkableVariantTwin) => ({
            label: linkableVariantTwin.name,
            value: linkableVariantTwin.id,
          }))}
          value={linkableSelectsValues.linkableVariantTwin}
          onChange={(v) => onSelectChange(v, 'linkableVariantTwin')}
          label={intl.formatMessage(messages.linkableVariantTwinLabel)}
          disabled={!linkableVariantTwins.length}
        />
        <Select
          key={linkableSelectsValues.linkableField}
          name="linkableField"
          options={linkableTransformations.map((transformation) => ({
            label: transformation.outputField.name,
            value: transformation.transformationId as string,
          }))}
          value={linkableSelectsValues.linkableField}
          onChange={onLinkedFieldChange}
          label={intl.formatMessage(messages.linkableFieldTwinLabel)}
          disabled={!linkableTransformations.length}
        />
      </div>
    </>
  );
}
