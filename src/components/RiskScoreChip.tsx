import { RiskScoreCategory } from 'api-gen/api';
import { messages } from '../messages';
import { useIntl } from 'react-intl';
import Chip from './Chip/Chip';

export function RiskScoreChip({ category }: { category: RiskScoreCategory | null | undefined }) {
  const intl = useIntl();
  if (!category) {
    return <Chip value={intl.formatMessage(messages.unknown)} />;
  }
  return <Chip value={category.name} style={{ backgroundColor: category.color }} />;
}

export function RiskScoreValueChip({
  category,
  value,
}: {
  category?: RiskScoreCategory | null;
  value?: number;
}) {
  const intl = useIntl();
  const valueAsNumber = Number(value);
  const isValid = !Number.isNaN(valueAsNumber);
  const contents = isValid ? String(value) : intl.formatMessage(messages.unknown);
  const style = category ? { backgroundColor: category.color } : {};
  return <Chip value={contents} style={style} />;
}
