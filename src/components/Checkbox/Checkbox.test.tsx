import { fireEvent, render, screen } from '@testing-library/react';
import Checkbox from './Checkbox';

describe('Checkbox', () => {
  it('should be a checkbox', async () => {
    render(<Checkbox data-testid="test1" />);
    const checkbox: HTMLInputElement = screen.getByTestId('test1');
    expect(checkbox.checked).toBeFalsy();

    fireEvent.click(checkbox);
    expect(checkbox.checked).toBeTruthy();
  });

  it('should have a red border when error is passed', async () => {
    render(<Checkbox label="testbox" error />);

    const checkbox: HTMLInputElement = screen.getByLabelText('testbox');
    const classes = checkbox.classList.values();
    expect(Array.from(classes)).toEqual(expect.arrayContaining(['border-notification-error']));
  });

  it('should render children when expanded', async () => {
    const text = 'This should be visible';
    render(
      <Checkbox expanded>
        <span>{text}</span>
      </Checkbox>
    );
    screen.getByText(text);
  });

  it('should not render children when collapsed', async () => {
    const text = 'This should not be visible';
    render(
      <Checkbox expanded={false}>
        <span>{text}</span>
      </Checkbox>
    );
    expect(() => screen.getByText(text)).toThrow();
  });

  it('should show an icon when indeterminate', async () => {
    render(<Checkbox label="testbox" indeterminate />);
    screen.findByTestId('indeterminate-icon');
  });

  it('should render a grayed out chevron when expandable and disabled', async () => {
    render(<Checkbox label="testbox" expanded disabled />);

    const chevron = screen.getByTestId('chevron-down');
    const classes = chevron.classList.values();
    expect(Array.from(classes)).toEqual(expect.arrayContaining(['text-primary-gray-100']));
  });
});
