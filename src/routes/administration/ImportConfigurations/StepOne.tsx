import { FormattedMessage } from 'react-intl';

import FormFileUploader from 'components/form/FormFileUploader/FormFileUploader';
import { messages } from './messages';

export default function StepOne() {
  return (
    <div className="flex flex-col">
      <div className="mb-3 text-[16px] font-medium text-center">
        <FormattedMessage tagName="span" {...messages.filesHintText} />
      </div>
      <FormFileUploader acceptedFiles=".json,.zip" multiple />
    </div>
  );
}
