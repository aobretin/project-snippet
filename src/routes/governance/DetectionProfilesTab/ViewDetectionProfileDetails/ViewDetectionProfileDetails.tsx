import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { FieldPath, FormProvider, useForm, UseFormRegister } from 'react-hook-form';
import { useQueryClient } from '@tanstack/react-query';
import { isAxiosError } from 'axios';

import {
  ApiErrorResponse,
  DetectionProfileLabelSetting,
  DetectionProfileApprovalStatus,
  DetectionProfileRegexSetting,
  DetectionProfileListSetting,
  DetectionProfile,
} from 'api-gen/api';
import { Loader } from 'components/Loader/Loader';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';
import { detectionProfileQueryKey } from 'query/detectionProfiles/queries';
import { useDetectionProfile } from 'router/loaders/detectionGroups';

import CreateDetectionProfileModal from '../CreateDetectionProfileModal/CreateDetectionProfileModal';
import DetectionProfileDetailsHeader from './DetectionProfileDetailsHeader';
import DetectionProfileDetailsSidebar from './DetectionProfileDetailsSidebar';
import { useUpdateDetectionProfile } from './DetectionProfileHooks';
import { messages } from './messages';
import { useRevalidator } from 'react-router';
import ViewDetectionProfileCompleted from './ViewDetectionProfileCompleted';
import ViewDetectionProfileError from './ViewDetectionProfileError';
import ViewDetectionProfileProcessing from './ViewDetectionProfileProcessing';

type LabelFormValue = {
  selected: boolean;
  entity: string;
  definition: string;
  threshold: number;
};

type RegexFormValue = {
  entity: string;
  patterns: string;
  context: string;
  score: number;
};

type ListFormValue = {
  entity: string;
  values: string[];
  score: number;
};

export type DetectionProfileFormValues = {
  chunkSize: number;
  chunkOverlap: number;
  batchSize: number;
  labels: LabelFormValue[];
  regex: RegexFormValue[];
  list: ListFormValue[];
};

export type CellProps = {
  name: FieldPath<DetectionProfileFormValues>;
  register: UseFormRegister<DetectionProfileFormValues>;
  disabled?: boolean;
};

export function toLabelFormValue(label: DetectionProfileLabelSetting): LabelFormValue {
  return {
    selected: false,
    entity: label.name,
    definition: label.entityDefinitions,
    threshold: label.threshold,
  };
}

export function toRegexFormValue(regex: DetectionProfileRegexSetting): RegexFormValue {
  return {
    entity: regex.name,
    patterns: regex.pattern,
    context: regex.context as string,
    score: regex.score,
  };
}

export function toListFormValue(list: DetectionProfileListSetting): ListFormValue {
  return {
    entity: list.name,
    values: list.values,
    score: list.score,
  };
}

export function toLabelSetting(formValue: LabelFormValue): DetectionProfileLabelSetting {
  return {
    name: formValue.entity,
    entityDefinitions: formValue.definition,
    threshold: formValue.threshold,
  };
}

export function toRegexSetting(formValue: RegexFormValue): DetectionProfileRegexSetting {
  return {
    context: formValue.context,
    name: formValue.entity,
    pattern: formValue.patterns,
    score: formValue.score,
  };
}

export function toListSetting(formValue: ListFormValue): DetectionProfileListSetting {
  return {
    name: formValue.entity,
    score: formValue.score,
    values: formValue.values,
  };
}

function isApiError(e: unknown): e is { response: { data: ApiErrorResponse } } {
  if (!isAxiosError(e)) return false;
  const data = e.response?.data;
  return !!data;
}

export function mapProfileToDefaultValues(
  profile: DetectionProfile | null
): DetectionProfileFormValues {
  return {
    labels: (profile?.labelSettings || []).map(toLabelFormValue),
    regex: (profile?.regexSettings || []).map(toRegexFormValue),
    list: (profile?.listSettings || []).map(toListFormValue),
    batchSize: profile?.batchSize || 1,
    chunkOverlap: profile?.chunkOverlap || 0,
    chunkSize: profile?.chunkSize || 250,
  };
}

export default function ViewDetectionProfileDetails() {
  const intl = useIntl();
  const { revalidate } = useRevalidator();
  const queryClient = useQueryClient();
  const { detectionProfile: profile, isCompleted, isError, isProcessing } = useDetectionProfile();
  const { addNotification } = useNotifications();
  const [isEditProfileVisible, setIsEditProfileVisible] = useState(false);
  const isApproved = profile?.approvalStatus === DetectionProfileApprovalStatus.Approved;

  // Set up form
  const form = useForm<DetectionProfileFormValues>({
    mode: 'onBlur',
    defaultValues: mapProfileToDefaultValues(profile),
  });

  useEffect(() => {
    form.reset(mapProfileToDefaultValues(profile));
  }, [form, profile]);

  const updateProfile = useUpdateDetectionProfile();
  const {
    formState: { isDirty },
  } = form;

  const handleSave = async (values: DetectionProfileFormValues) => {
    if (!profile) return;
    try {
      await updateProfile(profile, values);
      queryClient.invalidateQueries({ queryKey: detectionProfileQueryKey(profile.id) });
      addNotification({
        type: NotificationTypes.SUCCESS,
        message: intl.formatMessage(messages.updated, { name: profile.name }),
      });
      revalidate();
      form.reset(values);
    } catch (e) {
      if (!isApiError(e)) throw e;
      addNotification({
        type: NotificationTypes.ERROR,
        message: e.response.data.errorMessage || 'Unknown error',
      });
    }
  };

  if (!profile) {
    return <Loader />;
  }

  const renderDetectionProfile = () => {
    if (isProcessing) return <ViewDetectionProfileProcessing />;
    if (isError) return <ViewDetectionProfileError profile={profile} />;
    if (isCompleted)
      return <ViewDetectionProfileCompleted profile={profile} isApproved={isApproved} />;
  };

  // Two Column Layout, but customized to allow for multiple CollapsePanels on the right side
  return (
    <>
      <FormProvider {...form}>
        <div className="flex flex-col h-full">
          <DetectionProfileDetailsHeader
            profile={profile}
            onSubmit={handleSave}
            onEdit={() => setIsEditProfileVisible(true)}
            onReset={() => form.reset()}
            isSaveDisabled={!isDirty}
            isProcessing={isProcessing}
            isError={isError}
          />

          <div className="flex gap-6 h-full">
            {/* Left Panel*/}
            <div className="bg-primary-gray-white p-4 rounded-[4px] overflow-clip w-[340px] h-full">
              <DetectionProfileDetailsSidebar profile={profile} />
            </div>

            {/* Right Panel*/}
            <div className="flex flex-col gap-4 overflow-clip w-[calc(100%-340px)]">
              {renderDetectionProfile()}
            </div>
          </div>
        </div>
      </FormProvider>
      <CreateDetectionProfileModal
        group={profile.group}
        profile={profile}
        open={isEditProfileVisible}
        onClose={() => setIsEditProfileVisible(false)}
      />
    </>
  );
}
