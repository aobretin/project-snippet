import { FormattedMessage, useIntl } from 'react-intl';
import { AuditParams, AuditResource } from 'api-gen/api';

import Button from 'components/Button/Button';
import { formatDate } from 'components/Datepicker/utils';
import Dialog from 'components/Dialog/Dialog';
import Textarea from 'components/Textarea/Textarea';
import TruncatedText from 'components/TruncatedText/TruncatedText';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';

import { UNKNOWN_EVENT_TYPE } from './AuditList';
import { messages } from './messages';

export const getObjectName = (params: AuditParams): string => {
  if (!params.dbOperationResult) {
    return NO_VALUE_PLACEHOLDER;
  }

  const objectAsJson = JSON.parse(params.dbOperationResult as unknown as string);
  return (
    objectAsJson.name ||
    objectAsJson.value ||
    objectAsJson.displayName ||
    objectAsJson.linkedDataSource?.name ||
    NO_VALUE_PLACEHOLDER
  );
};

interface ViewProgressModalProps {
  eventTypes: { text: string; value: string }[];
  auditEvent: AuditResource;
  onClose?: () => void;
}

export default function AuditEventDetailsModal({
  onClose,
  auditEvent,
  eventTypes,
}: ViewProgressModalProps) {
  const intl = useIntl();

  function renderTopSection() {
    const eventType = eventTypes.find((o) => o.value === auditEvent.type) ?? {
      text: UNKNOWN_EVENT_TYPE,
      value: UNKNOWN_EVENT_TYPE,
    };

    return (
      <div>
        <div className="flex mb-5">
          <div className="w-[50%] pr-2">
            <span className="text-primary-gray-300">
              <FormattedMessage {...messages.typeHeader} />
            </span>
            <TruncatedText text={eventType.text} />
          </div>

          <div className="w-[50%] pr-2">
            <span className="text-primary-gray-300">
              <FormattedMessage {...messages.timestampHeader} />
            </span>
            <TruncatedText text={formatDate(auditEvent.timestamp)} />
          </div>
        </div>

        <div className="flex">
          <div className="w-[50%] pr-2">
            <span className="text-primary-gray-300">
              <FormattedMessage {...messages.objectNameHeader} />
            </span>
            <TruncatedText text={getObjectName(auditEvent.params)} />
          </div>

          <div className="w-[50%] pr-2">
            <span className="text-primary-gray-300">
              <FormattedMessage {...messages.userNameHeader} />
            </span>
            <TruncatedText text={auditEvent.userName} />
          </div>
        </div>
      </div>
    );
  }

  const renderBottomSection = () => {
    return (
      <div className="mt-5">
        <span className="text-primary-gray-300">
          <FormattedMessage {...messages.rawHeader} />
        </span>
        <div>
          <Textarea
            name="auditEventRaw"
            rows={10}
            value={JSON.stringify(auditEvent, null, 2)}
            readOnly
          />
        </div>
      </div>
    );
  };

  return (
    <Dialog
      size="sm"
      title={intl.formatMessage(messages.auditEventDetailsModalTitle)}
      actions={
        <Button onClick={onClose} variant="outlined">
          <FormattedMessage {...messages.closeButtonText} />
        </Button>
      }
      onClose={onClose}
      open
    >
      <div className="text-[14px]">
        {renderTopSection()}
        {renderBottomSection()}
      </div>
    </Dialog>
  );
}
