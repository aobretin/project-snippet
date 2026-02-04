import { FormattedMessage, useIntl } from 'react-intl';
import { ProtectionRule } from 'api-gen';

import Chip from 'components/Chip/Chip';
import { formatDate } from 'components/Datepicker/utils';
import { RowComponent } from 'components/RowComponent/RowComponent';
import { NO_VALUE_PLACEHOLDER } from 'lib/constants';
import { extractMetaDataValuesAndJoin } from 'lib/metaData';

import { messages } from './messages';

export default function ProtectionRuleDetailsSidebar({
  protectionRule,
}: {
  protectionRule: ProtectionRule;
}) {
  const intl = useIntl();
  const { created, jurisdictions, fieldTags, useCases } = protectionRule;

  return (
    <div>
      <h2 className="mb-5 font-medium">
        <FormattedMessage {...messages.about} />
      </h2>
      <div>
        <RowComponent label={intl.formatMessage(messages.created)}>
          {created && formatDate(created)}
        </RowComponent>
        <RowComponent label={intl.formatMessage(messages.jurisdictions)}>
          {extractMetaDataValuesAndJoin(jurisdictions)}
        </RowComponent>
        <RowComponent label={intl.formatMessage(messages.useCases)}>
          {extractMetaDataValuesAndJoin(useCases)}
        </RowComponent>
        <RowComponent label={intl.formatMessage(messages.fieldTypeTags)} isTruncated={false}>
          {fieldTags.length
            ? fieldTags.map((tag) => (
                <Chip variant="outlined" className="mr-1 mb-1" key={tag._id} value={tag.value} />
              ))
            : NO_VALUE_PLACEHOLDER}
        </RowComponent>
      </div>
    </div>
  );
}
