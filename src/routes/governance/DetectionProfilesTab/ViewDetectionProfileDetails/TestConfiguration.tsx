import Textarea from 'components/Textarea/Textarea';
import { useState } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { messages } from './messages';
import Button from 'components/Button/Button';
import { useTestDetectionProfileConfig } from 'query/detectionProfiles/mutations';
import { DetectionResult } from 'api-gen/api';
import { useNotifications } from 'lib/contexts/notifications';
import { NotificationTypes } from 'models/notifications';
import H2 from 'components/Text/H2';

interface TestConfigurationProps {
  profileId: string;
}

interface FormattedTestResponse extends DetectionResult {
  color: string;
}

const replaceSensitiveData = (text: string, replacements: FormattedTestResponse[]) => {
  const sortedReplacements = [...replacements].sort((a, b) => {
    if (a.start !== b.start) return a.start - b.start;
    return b.clearText.length - a.clearText.length;
  });

  let result = '';
  let lastEnd = 0;

  sortedReplacements.forEach((match) => {
    if (match.start >= lastEnd) {
      result += text.substring(lastEnd, match.start);

      const matchText = text.substring(match.start, match.end);
      result += `<span class="labelled bg-primary-gray-20 p-1 mr-1 rounded-[4px]">
          ${matchText}
          <span class="pl-2 pr-2 rounded-[4px]" style="background: ${match.color};">
            ${match.label} ${match.confidenceScore}
          </span>
        </span>`;

      lastEnd = match.end;
    }
  });

  result += text.substring(lastEnd);

  return result;
};

export default function TestConfiguration({ profileId }: TestConfigurationProps) {
  const intl = useIntl();
  const { addNotification } = useNotifications();
  const [textToTest, setTextToTest] = useState<string>('');
  const [detectedTextResponse, setDetectedTextResponse] = useState<FormattedTestResponse[] | null>(
    null
  );

  const { mutate: startTestDetectionProfileConfig, isPending } = useTestDetectionProfileConfig();

  const handleTestDetectionProfileConfig = () => {
    startTestDetectionProfileConfig(
      {
        profileId,
        text: textToTest,
      },
      {
        onSuccess(data) {
          const testResult = data;

          const formattedResult: FormattedTestResponse[] = testResult.pseudonyms.map(
            (pseudonym) => ({
              ...pseudonym,
              color: `hsl(${Math.random() * 360}, 100%, ${70 + Math.random() * 20}%)`,
            })
          );

          setDetectedTextResponse(formattedResult);
        },
        onError() {
          addNotification({
            type: NotificationTypes.ERROR,
            message: intl.formatMessage(messages.testTextErrorMessage),
          });
        },
      }
    );
  };

  return (
    <div className="p-4 pl-2">
      <div className="flex flex-col">
        <Textarea
          name="testText"
          value={textToTest}
          label={intl.formatMessage(messages.testTextLabel)}
          onChange={(e) => setTextToTest(e.currentTarget.value)}
          rows={4}
        />
        <div className="flex justify-end">
          <Button
            onClick={handleTestDetectionProfileConfig}
            size="S"
            variant="primary"
            className="mt-1"
            disabled={!textToTest.length || isPending}
          >
            {intl.formatMessage(messages.testButtonText)}
          </Button>
        </div>
      </div>
      {detectedTextResponse && (
        <div className="flex flex-col mt-4">
          <H2 className="mb-4">
            <FormattedMessage {...messages.detectedTextLabel} />
          </H2>

          <div>
            <p
              className="text-main text-primary-gray-black leading-8"
              dangerouslySetInnerHTML={{
                __html: replaceSensitiveData(textToTest, detectedTextResponse),
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
