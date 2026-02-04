import { fireEvent, render } from '@testing-library/react';
import Switch, { SwitchProps } from './Switch';

const SWITCH_ID = 'test-switch';

const setup = ({ disabled = false, label = 'Switch label' }: SwitchProps = {}) =>
  render(<Switch data-testid={SWITCH_ID} disabled={disabled} label={label} />);

describe('Switch', () => {
  it('should render', () => {
    const { getByTestId, getByText } = setup({ label: 'Nice label' });

    const switchEl = getByTestId(SWITCH_ID);

    expect(switchEl).toBeTruthy();
    const switchLabel = getByText('Nice label');
    expect(switchLabel).toBeTruthy();
  });

  it('should become checked/unchecked on click', () => {
    const { getByTestId } = setup();

    const switchEl = getByTestId(SWITCH_ID);

    fireEvent.click(switchEl);
    expect(switchEl).toHaveProperty('checked', true);
    fireEvent.click(switchEl);
    expect(switchEl).toHaveProperty('checked', false);
  });

  it('element should have the disabled property', () => {
    const { getByTestId } = setup({
      disabled: true,
    });

    const switchEl = getByTestId(SWITCH_ID);

    expect(switchEl).toHaveProperty('disabled', true);
  });
});
