import { Fragment, useState } from 'react';
import { FormattedMessage, MessageDescriptor, useIntl } from 'react-intl';
import { UseFormReturn } from 'react-hook-form';
import { useRouteLoaderData } from 'react-router';

import Checkbox from 'components/Checkbox/Checkbox';
import FormCheckbox from 'components/form/FormCheckbox';
import FormInput from 'components/form/FormInput';
import FormTextarea from 'components/form/FormTextarea';
import FormWrapper from 'components/form/FormWrapper';
import { MAX_INPUT_DESCRIPTION_LENGTH, MAX_INPUT_NAME_LENGTH } from 'lib/constants';
import {
  DataEmbassyPermissionsSortedWithCategoriesS3,
  DataEmbassyPermissionsSortedWithCategories,
  DataEmbassyPermissions,
  DataEmbassyPermissionsSortedWithCategoriesUnstructured,
} from 'lib/useAuth';
import { AddEditRoleFormType } from 'models/role';
import { ROOT_LOADER } from 'router/ids';
import { RootDataLoaderReturnValue } from 'router/loaders/root';

import { messages } from './messages';

interface CheckAllPerms {
  core: boolean;
  governance: boolean;
  administration: boolean;
}

const getPermissionCategory = (
  permissions: {
    core: DataEmbassyPermissions[];
    governance: DataEmbassyPermissions[];
    administration: DataEmbassyPermissions[];
  },
  permToCheck: string
): string => {
  return (
    Object.entries(permissions).find(([, childPerms]) => {
      return childPerms.includes(permToCheck as DataEmbassyPermissions);
    })?.[0] ?? 'core'
  );
};

const checkAllPermsAreChecked = (
  permissionsArray: DataEmbassyPermissions[],
  permissions: string[]
): boolean => {
  return permissionsArray.every((p) => permissions.includes(p));
};

const filterReverseByFeature = (
  permissionsToFilter: DataEmbassyPermissions[],
  features: Record<string, boolean>
): DataEmbassyPermissions[] =>
  features.masterStorage && features.allowRelinking
    ? permissionsToFilter
    : permissionsToFilter.filter((p) => p !== DataEmbassyPermissions.CanReversePseudonym);

export default function AddEditRoleForm({
  form,
  isEdit,
}: {
  form: UseFormReturn<AddEditRoleFormType>;
  isEdit: boolean;
}) {
  const intl = useIntl();
  const { featureFlags } = useRouteLoaderData(ROOT_LOADER) as RootDataLoaderReturnValue;

  const permissionsArray = (() => {
    if (featureFlags.enableStructuredProcessing) {
      return DataEmbassyPermissionsSortedWithCategories;
    }
    if (featureFlags.enableSdsOnly) {
      return DataEmbassyPermissionsSortedWithCategoriesS3;
    }
    return DataEmbassyPermissionsSortedWithCategoriesUnstructured;
  })();

  const corePermissions = filterReverseByFeature(permissionsArray.core, featureFlags);
  const governancePermissions = permissionsArray.governance;
  const administrationPermissions = permissionsArray.administration;

  const formPermission = form.watch('permissions');

  const [checkAllPerms, setCheckAllPerms] = useState<CheckAllPerms>({
    core: checkAllPermsAreChecked(permissionsArray.core, form.getValues('permissions')),
    governance: checkAllPermsAreChecked(permissionsArray.governance, form.getValues('permissions')),
    administration: checkAllPermsAreChecked(
      permissionsArray.administration,
      form.getValues('permissions')
    ),
  });

  const handlePermCheck = (e) => {
    const currentCheckboxValue = e.target.value;
    const currentPermsClone = [...form.getValues('permissions')];
    const permCategory = getPermissionCategory(permissionsArray, currentCheckboxValue);

    if (currentPermsClone.includes(currentCheckboxValue)) {
      const index = currentPermsClone.indexOf(currentCheckboxValue);
      currentPermsClone.splice(index, 1);
    } else {
      currentPermsClone.push(currentCheckboxValue);
    }

    setCheckAllPerms({
      ...checkAllPerms,
      [permCategory]: checkAllPermsAreChecked(permissionsArray[permCategory], currentPermsClone),
    });

    form.setValue('permissions', currentPermsClone);
  };

  const handleCheckAll = (e) => {
    const checked = e.target.checked;
    const name = e.target.name;

    const currentPermsClone = [...form.getValues('permissions')];

    if (checked) {
      form.setValue('permissions', [...new Set([...currentPermsClone, ...permissionsArray[name]])]);
    } else {
      form.setValue(
        'permissions',
        currentPermsClone.filter((p) => !permissionsArray[name].includes(p))
      );
    }

    setCheckAllPerms({
      ...checkAllPerms,
      [name]: checked,
    });
  };

  const renderRowWithCheckbox = (text: MessageDescriptor, value: string) => (
    <div className="flex items-center justify-between">
      <span className="text-[14px]">
        <FormattedMessage {...text} />
      </span>
      <FormCheckbox
        onChange={handlePermCheck}
        name="permissions"
        value={value}
        checked={formPermission.includes(value)}
      />
    </div>
  );

  return (
    <div className="max-w-[800px]">
      <FormWrapper form={form}>
        <FormInput
          label={intl.formatMessage(messages.roleNameLabel)}
          name="name"
          disabled={isEdit}
          required
          maxLength={MAX_INPUT_NAME_LENGTH}
        />
        <FormTextarea
          label={intl.formatMessage(messages.descriptionLabel)}
          name="description"
          maxLength={MAX_INPUT_DESCRIPTION_LENGTH}
        />

        <div className="p-1 mt-2 mb-2 bg-primary-blue-30">
          <FormCheckbox
            checked={formPermission.includes(DataEmbassyPermissions.CanAdministerSystem)}
            name="permissions"
            labelClassName="text-[14px]"
            onChange={handlePermCheck}
            label={intl.formatMessage(messages.administratorCheckBox)}
            value={DataEmbassyPermissions.CanAdministerSystem}
          />
        </div>

        <div className="flex gap-10">
          {featureFlags.enableStructuredProcessing && (
            <div className="flex-1">
              <div className="flex items-center justify-between border-b border-primary-gray-40">
                <span className="text-[14px] font-medium">
                  <FormattedMessage {...messages.corePermissions} />
                </span>
                <Checkbox name="core" onChange={handleCheckAll} checked={checkAllPerms.core} />
              </div>
              {corePermissions.map((permission) => (
                <Fragment key={permission}>
                  {renderRowWithCheckbox(messages[permission], permission)}
                </Fragment>
              ))}
            </div>
          )}
          <div className="flex-1">
            <div className="flex items-center justify-between border-b border-primary-gray-40">
              <span className="text-[14px] font-medium">
                <FormattedMessage {...messages.governancePermissions} />
              </span>

              <Checkbox
                name="governance"
                onChange={handleCheckAll}
                checked={checkAllPerms.governance}
              />
            </div>
            {governancePermissions.map((permission) => (
              <Fragment key={permission}>
                {renderRowWithCheckbox(messages[permission], permission)}
              </Fragment>
            ))}
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between border-b border-primary-gray-40">
              <span className="text-[14px] font-medium">
                <FormattedMessage {...messages.administrationPermissions} />
              </span>

              <Checkbox
                name="administration"
                onChange={handleCheckAll}
                checked={checkAllPerms.administration}
              />
            </div>
            {administrationPermissions.map((permission) => (
              <Fragment key={permission}>
                {renderRowWithCheckbox(messages[permission], permission)}
              </Fragment>
            ))}
          </div>
        </div>
      </FormWrapper>
    </div>
  );
}
