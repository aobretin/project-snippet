import { FormattedMessage, useIntl } from 'react-intl';
import { ProtectionRule, ProtectionRuleSet } from 'api-gen';

import Chip from 'components/Chip/Chip';
import { formatDate } from 'components/Datepicker/utils';
import { RowComponent } from 'components/RowComponent/RowComponent';
import TruncatedText from 'components/TruncatedText/TruncatedText';

import { messages } from './messages';

export default function ProtectionRuleSetDetailsSidebar({
  protectionRuleSet,
}: {
  protectionRuleSet: ProtectionRuleSet;
}) {
  const intl = useIntl();
  const { protectionRules, description, created } = protectionRuleSet;
  const protectionRulesNumber = protectionRules.length;
  const filteredProtectionRules = protectionRules.filter(
    (protectionRule: ProtectionRule) => protectionRule.enabled
  );
  const enabledProtectionRulesNumber = protectionRules.length ? filteredProtectionRules.length : 0;

  return (
    <div>
      <h2 className="mb-5 font-medium">
        <FormattedMessage {...messages.about} />
      </h2>

      <div className="border-b border-primary-gray-50 mb-6">
        <div className="overflow-hidden mb-6">
          <TruncatedText text={description} multiLine={4} />
        </div>
      </div>

      <div>
        <RowComponent label={intl.formatMessage(messages.created)}>
          {created && formatDate(created)}
        </RowComponent>

        <RowComponent label={intl.formatMessage(messages.rules)}>
          <Chip value={protectionRulesNumber} className="bg-primary-blue-100" />
        </RowComponent>

        <RowComponent label={intl.formatMessage(messages.enabled)}>
          <Chip value={enabledProtectionRulesNumber} className="bg-secondary-yellow-50" />
        </RowComponent>
      </div>
    </div>
  );
}
