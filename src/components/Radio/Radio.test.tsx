import { render, screen } from '@testing-library/react';
import Radio, { RadioProps } from './Radio';

const setup = ({
  disabled = false,
  defaultChecked = false,
  hasError = false,
}: Omit<RadioProps, 'id' | 'name' | 'label'> = {}) => {
  render(
    <Radio
      data-testid="test_radio_button"
      id="testRadioId"
      name="testRadioName"
      label="test label"
      disabled={disabled}
      defaultChecked={defaultChecked}
      hasError={hasError}
    />
  );
};

describe('Radio', () => {
  it('should render radio button', async () => {
    setup();

    expect(screen.getByTestId('test_radio_button')).toBeTruthy();
    expect(screen.getByText('Test label')).toBeTruthy();
  });

  it('should render radio button with error', async () => {
    setup({ hasError: true });

    const testRadioButton: HTMLInputElement = screen.getByTestId('test_radio_button');
    expect(testRadioButton).toBeTruthy();
    const radioButtonClasses = testRadioButton.classList.values();
    expect(Array.from(radioButtonClasses)).toEqual(
      expect.arrayContaining(['border-notification-error'])
    );
  });
});
