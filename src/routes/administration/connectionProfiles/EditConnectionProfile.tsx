import PageCard from 'components/layout/PageCard';
import { FormattedMessage, IntlShape, useIntl } from 'react-intl';
import { Link, useRouteLoaderData, useSubmit } from 'react-router';
import { messages } from './messages';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import Button from 'components/Button/Button';
import EditConnectionProfileForm, {
  ConnectionProfileFormValues,
  Option,
} from './EditConnectionProfileForm';
import { useForm } from 'react-hook-form';
import { ConnectionProfile, ConnectionProfileType, MetaData, MetaDataCategory } from 'api-gen/api';
import { useConnectionProfileActionResult } from './actions';
import { EDIT_CONNECTION_PROFILE_DETAILS } from 'router/ids';
import { ConnectionProfileLoaderReturnType } from 'router/loaders/connectionProfiles';

function tagToOption(tag: MetaData): Option {
  return {
    key: tag._id || '',
    value: tag._id || '',
    label: tag.value,
  };
}

function groupToOption(group: string): Option {
  return {
    key: group,
    value: group,
    label: group.slice(1),
  };
}

function toKey(option: Option): string {
  return option.key;
}

function toTag(option: Option) {
  return { category: MetaDataCategory.Tag, value: option.label, _id: option.key };
}

function getDefaults(
  intl: IntlShape,
  data: ConnectionProfile | undefined
): ConnectionProfileFormValues {
  if (!data) {
    return {
      name: '',
      description: '',
      accessGroups: [],
      tags: [],
      type: {
        key: ConnectionProfileType.Amazon,
        value: ConnectionProfileType.Amazon,
        label: intl.formatMessage(messages[ConnectionProfileType.Amazon]),
      },
    };
  }
  const tags = data.tags || [];
  const groups = data.accessGroups || [];
  return {
    name: data.name,
    description: data.description || '',
    accessGroups: groups.map(groupToOption),
    tags: tags.map(tagToOption),
    type: {
      key: data.type,
      value: data.type,
      label: intl.formatMessage(messages[data.type]),
    },
  };
}

export default function EditConnectionProfile() {
  // This will be undefined for the "New connection profile" workflow
  const loaderData = useRouteLoaderData(EDIT_CONNECTION_PROFILE_DETAILS) as
    | ConnectionProfileLoaderReturnType
    | undefined;
  const isEdit = !!loaderData?.data;

  const intl = useIntl();
  const submit = useSubmit();
  useConnectionProfileActionResult(isEdit ? 'edit' : 'create');
  const form = useForm<ConnectionProfileFormValues>({
    defaultValues: getDefaults(intl, loaderData?.data),
    mode: 'onBlur',
  });

  const { handleSubmit, formState } = form;
  const { isValid } = formState;

  const handleSave = (values: ConnectionProfileFormValues) => {
    const payload = {
      id: loaderData?.data?._id || '',
      name: values.name,
      description: values.description,
      accessGroups: values.accessGroups.map(toKey),
      tags: values.tags.map(toTag),
      type: values.type.value,
    };
    submit(payload, { method: isEdit ? 'PUT' : 'POST', encType: 'application/json' });
  };

  const titleKey = isEdit ? 'editTitle' : 'createTitle';
  const actionMessage = isEdit ? 'saveButton' : 'createButton';

  return (
    <PageCard>
      <CardHeader title={intl.formatMessage(messages[titleKey])}>
        <Link to="..">
          <Button variant="outlined">
            <FormattedMessage {...messages.cancel} />
          </Button>
        </Link>

        <Button disabled={!isValid} onClick={handleSubmit(handleSave)}>
          <FormattedMessage {...messages[actionMessage]} />
        </Button>
      </CardHeader>

      <EditConnectionProfileForm form={form} isEdit={isEdit} />
    </PageCard>
  );
}
