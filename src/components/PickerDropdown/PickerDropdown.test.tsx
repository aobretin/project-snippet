import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import PickerDropdown, { PickerDropdownProps } from './PickerDropdown';
import { selectOptionInSelectPicker } from 'test-utils';

const setup = ({
  disabled = false,
  required = false,
  hint,
  isSearchable,
  isClearable,
  isLoading,
  hasError,
  isMulti,
  onChange = vi.fn(),
}: Omit<
  PickerDropdownProps<{ label: string; value: string; key: string }>,
  'options' | 'name'
> = {}) => {
  render(
    <PickerDropdown
      placeholder="test placeholder"
      name="test picker dropdown"
      isMulti={isMulti}
      hasError={hasError}
      disabled={disabled}
      onChange={onChange}
      isLoading={isLoading}
      isSearchable={isSearchable}
      isClearable={isClearable}
      required={required}
      options={[{ label: 'Test label', value: 'test', key: 'test' }]}
      hint={hint}
      data-testid="test_picker_dropdown"
    />
  );
};

describe('Picker Dropdown', () => {
  it('should render', async () => {
    setup();

    expect(screen.getByTestId('test_picker_dropdown')).toBeTruthy();
  });

  it('should be disabled', async () => {
    setup({ disabled: true });

    expect(screen.getByTestId('test_picker_dropdown').querySelector('input')).toHaveProperty(
      'disabled',
      true
    );
  });

  it('should change the value', async () => {
    const mockChange = vi.fn();

    setup({ onChange: mockChange });

    await selectOptionInSelectPicker('test_picker_dropdown', 'Test label');

    expect(mockChange).toHaveBeenCalled();
  });
});
