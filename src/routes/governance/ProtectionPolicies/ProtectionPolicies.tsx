import Button from 'components/Button/Button';
import H2 from 'components/Text/H2';
import { FormattedMessage, useIntl } from 'react-intl';
import { messages } from './messages';
import ProtectionPoliciesConfig from './ProtectionPoliciesConfig/ProtectionPoliciesConfig';
import ProtectionPoliciesFiles from './ProtectionPoliciesFiles/ProtectionPoliciesFiles';
import { FormProvider, useForm } from 'react-hook-form';
import { useRouteLoaderData } from 'react-router';
import { PROTECTION_POLICY } from 'router/ids';
import { ProtectionPolicyLoaderReturnType } from 'router/loaders/protectionPolicy';
import { Policy, PolicyApprovalStatus, PolicyDataFile, PolicyFile } from 'api-gen/api';
import EmptyProtectionPolicies from './EmptyProtectionPolicies/EmptyProtectionPolicies';
import { useUpdateProtectionPolicies } from 'query/protectionPolicies/mutations';
import { useState } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';
import UploadProtectionPolicyModal from './UploadProtectionPolicyModal/UploadProtectionPolicyModal';
import { PermissionWrapper } from 'components/PermissionWrapper';
import { SecurityProvider } from 'lib/contexts/security';
import { DataEmbassyPermissions } from 'lib/useAuth';

export enum FILE_TYPES {
  REGO = 'rego',
  JSON = 'json',
}

export interface PolicyCommonFile {
  key: string;
  content: string;
  name: string;
  type: FILE_TYPES;
}

const POLICY_ID_PATTERN = /^\w+$/;
const POLICY_PATH_PATTERN = /^\w+(?:\/\w+)*$/;
const MAX_NAME_SIZE = 512;

const DEFAULT_REGO_FILE_NAME = 'Untitled';
export const DEFAULT_REGO_FILE_CONTENT = 'package anonos\n\n';
export const DEFAULT_JSON_FILE_CONTENT = `{
  "blacklist": {}
}`;

const formatPolicyData = (data: Policy): PolicyCommonFile[] => {
  const dataFiles = data.dataFiles;
  const policyFiles = data.policyFiles;

  return [...dataFiles, ...policyFiles].map((file, index) => {
    const fileType = 'policyId' in file ? FILE_TYPES.REGO : FILE_TYPES.JSON;
    const name =
      fileType === FILE_TYPES.REGO ? (file as PolicyFile).policyId : (file as PolicyDataFile).path;

    return {
      name,
      key: `${name}_${index}`,
      content: file.content,
      type: fileType,
    };
  });
};

export default function ProtectionPolicies() {
  const intl = useIntl();
  const { addNotification } = useNotifications();

  const { data: protectionPolicy } = useRouteLoaderData(
    PROTECTION_POLICY
  ) as ProtectionPolicyLoaderReturnType;
  const { mutate: startUpdateProtectionPolicies, isPending } = useUpdateProtectionPolicies();

  const formattedFilesData = formatPolicyData(protectionPolicy);

  const isEmpty = formattedFilesData.length === 0;

  const form = useForm<{ files: PolicyCommonFile[] }>({
    defaultValues: {
      files: formattedFilesData,
    },
    mode: 'onChange',
    // Using this here as pleasing TS with the exact dynamic shape of the form is a bit of a pain
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    resolver: yupResolver(
      yup.object().shape({
        files: yup.array().of(
          yup.object().shape({
            name: yup
              .string()
              .required(intl.formatMessage(messages.nameRequired))
              .max(MAX_NAME_SIZE, intl.formatMessage(messages.longNameError))
              .test({
                name: 'duplicateNameError',
                test(value, { createError }) {
                  const otherNames = form
                    .getValues()
                    .files.map((field) => field.name)
                    .filter((mappedFieldName) => !!mappedFieldName);

                  return (
                    otherNames.length === new Set(otherNames).size ||
                    createError({
                      message: intl.formatMessage(messages.duplicateNameError, {
                        fileName: value,
                      }),
                    })
                  );
                },
              })
              .test({
                name: 'patternCheck',
                test(value, { createError }) {
                  return (
                    POLICY_ID_PATTERN.test(value) ||
                    POLICY_PATH_PATTERN.test(value) ||
                    createError({
                      message: intl.formatMessage(messages.namePatternError, {
                        fileName: value,
                      }),
                    })
                  );
                },
              }),
          })
        ),
      })
    ),
  });

  const { isValid } = form.formState;

  const [currentSelectedFileIndex, setCurrentSelectedFileIndex] = useState<number>(0);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState<boolean>(false);

  const shouldControlsBeDisabled =
    protectionPolicy.approvalStatus === PolicyApprovalStatus.Approved;

  const handleApproveUnnaproveProtectionPolicies = () => {
    startUpdateProtectionPolicies(
      {
        ...protectionPolicy,
        approvalStatus:
          protectionPolicy.approvalStatus === PolicyApprovalStatus.Approved
            ? PolicyApprovalStatus.NotApproved
            : PolicyApprovalStatus.Approved,
      },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.updateSuccessMessage),
            testId: 'policy-update-notification-success',
            type: NotificationTypes.SUCCESS,
          });
        },
        onError() {
          addNotification({
            message: intl.formatMessage(messages.updateErrorMessage),
            type: NotificationTypes.ERROR,
          });
        },
      }
    );
  };

  const handleUpdateProtectionPolicies = (newFile?: PolicyCommonFile) => {
    const currentFiles = form.getValues().files;
    const newFileType = newFile?.type;

    const dataToSend: Policy = {
      ...protectionPolicy,
      dataFiles: currentFiles
        .filter((file) => file.type === FILE_TYPES.JSON)
        .map((file) => ({
          path: file.name,
          content: file.content,
        })),
      policyFiles: currentFiles
        .filter((file) => file.type === FILE_TYPES.REGO)
        .map((file) => ({
          policyId: file.name,
          content: file.content,
        })),
    };

    if (newFile) {
      if (newFileType === FILE_TYPES.JSON) {
        dataToSend.dataFiles.push({
          path: newFile.name,
          content: newFile.content,
        });
      } else {
        dataToSend.policyFiles.push({
          policyId: newFile.name,
          content: newFile.content,
        });
      }
    }

    startUpdateProtectionPolicies(dataToSend, {
      onSuccess(newPolicy) {
        addNotification({
          message: intl.formatMessage(messages.updateSuccessMessage),
          testId: 'policy-update-notification-success',
          type: NotificationTypes.SUCCESS,
        });

        form.setValue('files', formatPolicyData(newPolicy));
      },
      onError() {
        addNotification({
          message: intl.formatMessage(messages.updateErrorMessage),
          type: NotificationTypes.ERROR,
        });
      },
    });
  };

  const handleDeleteFile = (fileToDelete: PolicyCommonFile) => {
    const currentFiles = form.getValues().files;
    const newFiles = currentFiles.filter((file) => file.key !== fileToDelete.key);

    form.setValue('files', newFiles);

    handleUpdateProtectionPolicies();
  };

  const handleCreateNewFile = (
    fileName = DEFAULT_REGO_FILE_NAME,
    content = DEFAULT_REGO_FILE_CONTENT,
    type = FILE_TYPES.REGO
  ) => {
    const currentFiles = form.getValues().files;
    const lastNameOccurence = [
      ...currentFiles.filter((file) => file.name.includes(fileName)),
    ].pop();

    const splittedName = lastNameOccurence?.name.split('_');

    const numberOfDefaultNameOccurence = lastNameOccurence
      ? parseInt(splittedName?.length === 1 ? '0' : lastNameOccurence.name.split('_')[1]) + 1
      : 0;

    const newFile: PolicyCommonFile = {
      type,
      content,
      key: `${fileName}_${numberOfDefaultNameOccurence}`,
      name:
        numberOfDefaultNameOccurence === 0
          ? fileName
          : `${fileName}_${numberOfDefaultNameOccurence}`,
    };

    handleUpdateProtectionPolicies(newFile);
  };

  const handleFileUpload = (file: File) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      const content = event.target?.result as string;
      const fileName = file.name.split('.')[0];

      const fileType = file.name.toLowerCase().includes(FILE_TYPES.JSON.toLowerCase())
        ? FILE_TYPES.JSON
        : FILE_TYPES.REGO;

      setIsUploadModalOpen(false);
      handleCreateNewFile(fileName, content, fileType);
    };

    reader.readAsText(file);
  };

  return (
    <div className="h-full">
      <div className="w-full flex flex-1 items-baseline pt-6 pr-4 pl-4 pb-6 border-b border-primary-gray-50">
        <H2>
          <FormattedMessage {...messages.protectionRulesTitle} />
        </H2>
        {isEmpty ? (
          <span />
        ) : (
          <div className="flex gap-2 ml-auto items-center">
            <SecurityProvider requiredPermission={[DataEmbassyPermissions.CanApprovePolicy]}>
              <PermissionWrapper>
                <Button
                  size="S"
                  variant="outlined"
                  onClick={handleApproveUnnaproveProtectionPolicies}
                  disabled={!isValid || isPending}
                >
                  <FormattedMessage
                    {...messages[
                      shouldControlsBeDisabled
                        ? 'unapprovePolicyButtonText'
                        : 'approvePolicyButtonText'
                    ]}
                  />
                </Button>
              </PermissionWrapper>
            </SecurityProvider>
            <Button
              onClick={() => handleUpdateProtectionPolicies()}
              disabled={shouldControlsBeDisabled || !isValid || isPending}
              size="S"
            >
              <FormattedMessage {...messages.savePolicyButtonText} />
            </Button>
          </div>
        )}
      </div>
      <div className="h-full flex">
        <FormProvider {...form}>
          {isEmpty ? (
            <EmptyProtectionPolicies
              onCreateFile={() => handleCreateNewFile()}
              onUploadFile={() => setIsUploadModalOpen(true)}
            />
          ) : (
            <>
              <ProtectionPoliciesFiles
                shouldControlsBeDisabled={shouldControlsBeDisabled}
                currentSelectedFileIndex={currentSelectedFileIndex}
                onDeleteFile={handleDeleteFile}
                onCreateFile={handleCreateNewFile}
                setCurrentSelectedFileIndex={setCurrentSelectedFileIndex}
                setIsUploadModalOpen={setIsUploadModalOpen}
              />
              <ProtectionPoliciesConfig
                shouldControlsBeDisabled={shouldControlsBeDisabled}
                currentSelectedFileIndex={currentSelectedFileIndex}
              />
            </>
          )}
        </FormProvider>
      </div>
      {isUploadModalOpen && (
        <UploadProtectionPolicyModal
          onClose={() => setIsUploadModalOpen(false)}
          onFileUpload={handleFileUpload}
        />
      )}
    </div>
  );
}
