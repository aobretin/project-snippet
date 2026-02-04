import { render, screen } from '@testing-library/react';
import Dialog, { DialogProps } from './Dialog';

const setup = ({
  actions,
  title,
  icon,
}: Omit<DialogProps, 'children' | 'open' | 'onClose'> = {}) => {
  render(
    <Dialog actions={actions} title={title} icon={icon} open onClose={vi.fn()}>
      <div data-testid="dialog_content_test">Dialog content</div>
    </Dialog>
  );
};

describe('Dialog', () => {
  it('should render', async () => {
    setup();

    expect(screen.getByTestId('dialog_content_test')).toBeTruthy();
  });

  it('should show the title', async () => {
    setup({ title: 'Test title' });

    expect(screen.getByText('Test title')).toBeTruthy();
  });

  it('should render an icon', async () => {
    setup({ icon: <div>Test icon</div> });

    expect(screen.getByText('Test icon')).toBeTruthy();
  });

  it('should render actions', async () => {
    setup({ actions: <button data-testid="test-action">cancel</button> });

    expect(screen.getByTestId('test-action')).toBeTruthy();
  });
});
