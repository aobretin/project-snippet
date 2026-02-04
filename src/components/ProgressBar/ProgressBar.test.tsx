import { render, screen } from '@testing-library/react';
import ProgressBar, { ProgressBarProps } from './ProgressBar';

const setup = ({ progress = 60, progressColor = 'bg-primary-gray-black' }: ProgressBarProps) => {
  render(<ProgressBar progress={progress} progressColor={progressColor} />);
};

describe('Progress Bar', () => {
  it('should render', async () => {
    setup({ progress: 60 });

    expect(screen.getByText(/60%/)).toBeTruthy();
  });
});
