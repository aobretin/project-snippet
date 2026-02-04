import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import Chip, { ChipProps } from './Chip';
import { PlayIcon } from '@heroicons/react/20/solid';

const setup = ({ onClose = vi.fn(), open = true, icon }: Omit<ChipProps, 'value'> = {}) => {
  render(
    <Chip data-testid="test_chip" value="test chip" onClose={onClose} open={open} icon={icon} />
  );
};

describe('Chip', () => {
  it('should render', async () => {
    setup();

    expect(screen.getByTestId('test_chip')).toBeTruthy();
    expect(screen.getByText('test chip')).toBeTruthy();
  });

  it('should render with icon', async () => {
    setup({ icon: <PlayIcon data-testid="chip-icon" /> });

    expect(screen.getByTestId('chip-icon')).toBeTruthy();
  });

  it('should be dismissable', async () => {
    const mockOnClose = vi.fn();
    setup({ onClose: mockOnClose });

    expect(screen.getByTestId('test_chip')).toBeTruthy();

    fireEvent.click(screen.getByTestId('chip-close'));
    expect(mockOnClose).toHaveBeenCalled();
  });
});
