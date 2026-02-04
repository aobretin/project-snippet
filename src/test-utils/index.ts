import { fireEvent, screen } from '@testing-library/react';

export const selectOptionInSelectPicker = async (selectId: string, optionName: string) => {
  fireEvent.keyDown(screen.getByTestId(selectId).querySelector('input') as Element, {
    key: 'ArrowDown',
  });
  const existingItem = await screen.findByText(optionName);
  fireEvent.click(existingItem);
};
