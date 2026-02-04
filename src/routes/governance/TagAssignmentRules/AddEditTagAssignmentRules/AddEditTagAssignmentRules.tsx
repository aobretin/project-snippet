import { Link, useNavigate, useRouteLoaderData } from 'react-router';
import { FormattedMessage, useIntl } from 'react-intl';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

import CardHeader from 'components/layout/CardHeader/CardHeader';
import PageCard from 'components/layout/PageCard';
import { messages } from './messages';
import Button from 'components/Button/Button';
import { useForm } from 'react-hook-form';
import { AddEditTagAssignmentRulesFormType } from 'models/tagAssignmentRules';
import { NotificationTypes } from 'models/notifications';
import { withFormattedApiError } from 'query/api';
import { useNotifications } from 'lib/contexts/notifications';
import { mapOptionsForMetaData } from 'components/form/FormMetaDataSelector';
import { TAG_ASSIGNMENT_RULES } from 'router/ids';
import { TagAssignmentRule } from 'api-gen/api';
import {
  useCreateTagAssignmentRule,
  useUpdateTagAssignmentRule,
} from 'query/tagAssignmentRules/mutations';
import { castArrayToSet, castSetToArray } from 'lib/metaData';
import AddEditTagAssignmentRulesForm from './AddEditTagAssignmentRulesForm';

export default function AddEditTagAssignmentRules() {
  const intl = useIntl();
  const { data: tagAssignmentRule } = (useRouteLoaderData(TAG_ASSIGNMENT_RULES) ?? {}) as {
    data: TagAssignmentRule;
  };
  const isEdit = !!tagAssignmentRule;

  const { addNotification } = useNotifications();
  const navigate = useNavigate();
  const { mutate: startCreating, isPending: isLoadingCreateNew } = useCreateTagAssignmentRule();
  const { mutate: updateTagAssignmentRule, isPending: isLoadingUpdate } =
    useUpdateTagAssignmentRule();

  const form = useForm<AddEditTagAssignmentRulesFormType>({
    mode: 'onChange',
    defaultValues: {
      name: tagAssignmentRule?.name ?? '',
      description: tagAssignmentRule?.description ?? '',
      enabled: tagAssignmentRule?.enabled ?? false,
      fieldNames: tagAssignmentRule?.fieldNames
        ? mapOptionsForMetaData(castSetToArray(tagAssignmentRule.fieldNames))
        : [],
      fieldTags: tagAssignmentRule?.fieldTags
        ? mapOptionsForMetaData(castSetToArray(tagAssignmentRule.fieldTags))
        : [],
    },
    resolver: yupResolver(
      yup.object().shape({
        name: yup.string().required(intl.formatMessage(messages.nameRequired)),
        fieldNames: yup.array().min(1, intl.formatMessage(messages.fieldNameRequired)).required(),
        fieldTags: yup.array().min(1, intl.formatMessage(messages.fieldTagsRequired)).required(),
        enabled: yup.boolean().required(),
      })
    ),
  });

  const { isValid } = form.formState;

  const handleUpdateRule = (ruleValues: AddEditTagAssignmentRulesFormType) => {
    updateTagAssignmentRule(
      {
        id: tagAssignmentRule._id as string,
        tagAssignmentRule: {
          name: ruleValues.name,
          description: ruleValues.description,
          fieldNames: castArrayToSet(ruleValues.fieldNames),
          fieldTags: castArrayToSet(ruleValues.fieldTags),
          enabled: ruleValues.enabled,
        },
      },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.editSuccessMessage),
            testId: 'tag-assignment-rule-edit-notification-success',
            type: NotificationTypes.SUCCESS,
          });

          navigate('./tag-assignment-rules');
        },
        onError: withFormattedApiError(({ errorMessage }) => {
          addNotification({
            message: `${intl.formatMessage(messages.networkErrorEdit)}. ${errorMessage}.`,
            type: NotificationTypes.ERROR,
          });
        }),
      }
    );
  };

  const handleCreateProject = (ruleValues: AddEditTagAssignmentRulesFormType) => {
    startCreating(
      {
        name: ruleValues.name,
        description: ruleValues.description,
        fieldNames: castArrayToSet(ruleValues.fieldNames),
        fieldTags: castArrayToSet(ruleValues.fieldTags),
        enabled: ruleValues.enabled,
      },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.createSuccessMessage),
            testId: 'tag-assignment-rule-create-notification-success',
            type: NotificationTypes.SUCCESS,
          });

          navigate('./tag-assignment-rules');
        },
        onError: withFormattedApiError(({ errorMessage }) => {
          addNotification({
            message: `${intl.formatMessage(messages.networkError)}. ${errorMessage}.`,
            type: NotificationTypes.ERROR,
          });
        }),
      }
    );
  };

  const isLoading = isLoadingCreateNew || isLoadingUpdate;

  return (
    <PageCard>
      <CardHeader
        title={intl.formatMessage(
          isEdit ? messages.editTagAssignmentRule : messages.addTagAssignmentRule
        )}
      >
        <Link to="./tag-assignment-rules">
          <Button variant="outlined">
            <FormattedMessage {...messages.cancelButtonText} />
          </Button>
        </Link>

        <Button
          disabled={!isValid || isLoading}
          isLoading={isLoading}
          onClick={form.handleSubmit(isEdit ? handleUpdateRule : handleCreateProject)}
        >
          <FormattedMessage {...messages.saveButtonText} />
        </Button>
      </CardHeader>

      <AddEditTagAssignmentRulesForm form={form} />
    </PageCard>
  );
}
