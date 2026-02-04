import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { FormattedMessage, useIntl } from 'react-intl';
import * as yup from 'yup';
import { messages } from './messages';
import FormWrapper from 'components/form/FormWrapper';
import { FormFileUploaderWithText } from 'components/form/FormFileUploader/FormFileUploaderWithText';
import H2 from 'components/Text/H2';
import Switch from 'components/Switch/Switch';
import Button from 'components/Button/Button';
import {
  useReverseVariantTwinFieldNames,
  useReverseVariantTwinPseudonyms,
} from 'query/variantTwins/mutations';
import { NotificationTypes } from 'models/notifications';
import { useNotifications } from 'lib/contexts/notifications';
import { withFormattedApiError } from 'query/api';
import { ApiErrorCode, ReversedVariantTwinCellsResponse, VariantTwinApproach } from 'api-gen/api';
import { ReverseFieldNamesResponse } from './ReversePseudonym';

const SUPPORTED_FILE_TYPES = '.csv,.txt';
const INITIAL_VALUES = {
  rowAddids: '',
  files: '',
};

interface ReversePseudonymConfig {
  rowAddids: string;
}

interface StepOneProps {
  setIsReversingFieldNames: (data: boolean) => void;
  onNext: (
    responseWithPseudonyms: ReversedVariantTwinCellsResponse | ReverseFieldNamesResponse
  ) => void;
  isReversingFieldNames: boolean;
}

const splitWithNoSpaces = (rddids: string): string[] => rddids.split(/\r?\n/).filter((s) => s);

export default function StepOne({
  setIsReversingFieldNames,
  onNext,
  isReversingFieldNames,
}: StepOneProps) {
  const intl = useIntl();
  const { addNotification } = useNotifications();

  const { mutate: startReverseVariantTwinPseudonyms, isPending: isLoadingOutputFields } =
    useReverseVariantTwinPseudonyms();
  const { mutate: startReverseVariantTwinFieldNames, isPending: isLoadingFieldNames } =
    useReverseVariantTwinFieldNames();

  const isLoading = isLoadingOutputFields || isLoadingFieldNames;

  const form = useForm<ReversePseudonymConfig>({
    mode: 'all',
    defaultValues: INITIAL_VALUES,
    resolver: yupResolver(
      yup.object().shape({
        rowAddids: yup
          .string()
          .trim()
          .required(intl.formatMessage(messages.addidsRequiredError))
          .test({
            name: 'test-length-addids',
            test(addids) {
              const ADDID_LIMIT = 1000;
              const addidsCollection = splitWithNoSpaces(addids as string);

              return addidsCollection.length > ADDID_LIMIT
                ? this.createError({
                    message: intl.formatMessage(messages.addidsInvalidLengthError, {
                      limit: ADDID_LIMIT,
                    }),
                  })
                : true;
            },
          }),
      })
    ),
  });

  const { formState, handleSubmit } = form;
  const { isValid } = formState;

  const handleReverseFieldNames = (formValues: ReversePseudonymConfig) => {
    const { rowAddids } = formValues;
    const formattedAddids = [...new Set(splitWithNoSpaces(rowAddids))];

    startReverseVariantTwinFieldNames(
      {
        listOfPseudonymizedOutputFieldNames: formattedAddids,
        type: VariantTwinApproach.Pseudonymized,
      },
      {
        onSuccess({ content: responseWithFieldNames, totalElements }) {
          if (totalElements === 0) {
            addNotification({
              message: intl.formatMessage(messages.noResultsFoundError, {
                type: 'Field Names',
                addids: rowAddids,
              }),
              type: NotificationTypes.ERROR,
            });
          } else {
            onNext({
              fieldNames: formattedAddids,
              variantTwins: responseWithFieldNames,
            });
          }
        },
      }
    );
  };

  const handleReverseVariantTwinPseudonyms = (formValues: ReversePseudonymConfig) => {
    const { rowAddids } = formValues;

    startReverseVariantTwinPseudonyms(
      {
        pseudonyms: splitWithNoSpaces(rowAddids),
      },
      {
        onSuccess: onNext,
        onError: withFormattedApiError(({ errorCode }) => {
          if (errorCode === ApiErrorCode.NotFound) {
            addNotification({
              message: intl.formatMessage(messages.noResultsFoundError, {
                type: 'ADDIDs',
                addids: rowAddids,
              }),
              type: NotificationTypes.ERROR,
            });
          } else {
            addNotification({
              message: intl.formatMessage(messages.invalidAddidsError, { type: 'ADDIDs' }),
              type: NotificationTypes.ERROR,
            });
          }
        }),
      }
    );
  };

  return (
    <div>
      <div className="pt-2 pb-4 flex justify-between items-center">
        <H2 className="text-main">
          <FormattedMessage {...messages.title} />
        </H2>
        <Button
          onClick={handleSubmit(
            isReversingFieldNames ? handleReverseFieldNames : handleReverseVariantTwinPseudonyms
          )}
          disabled={!isValid || isLoading}
          isLoading={isLoading}
        >
          <FormattedMessage {...messages.nextButtonText} />
        </Button>
      </div>
      <FormWrapper form={form}>
        <FormFileUploaderWithText
          dropZoneProps={{
            acceptedFiles: SUPPORTED_FILE_TYPES,
            additionalHint: messages.additionalHintFile,
            disabled: isLoading,
          }}
          textareaProps={{
            name: 'rowAddids',
            hint: intl.formatMessage(messages.additionalHintText),
            disabled: isLoading,
          }}
        />
      </FormWrapper>
      <div className="mt-4">
        <span className="font-medium text-main text-black mb-2 block">
          <FormattedMessage {...messages.pseudonymTypeLabel} />
        </span>
        <div className="flex gap-2 items-center text-[14px] font-medium">
          <span>
            <FormattedMessage {...messages.outputValuesLabel} />
          </span>
          <Switch
            checked={isReversingFieldNames}
            onChange={() => setIsReversingFieldNames(!isReversingFieldNames)}
          />
          <span>
            <FormattedMessage {...messages.fieldNamesLabel} />
          </span>
        </div>
      </div>
    </div>
  );
}
