import { DetailedHTMLProps, InputHTMLAttributes, LegacyRef, forwardRef } from 'react';

function BasicRadio(
  props: DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>,
  ref?: LegacyRef<HTMLInputElement>
) {
  return (
    <input
      ref={ref}
      type="radio"
      className="w-4 h-4 bg-white my-1 appearance-none rounded-full py-1 border checked:border-4 border-primary-gray-100 checked:border-primary-blue-700 disabled:cursor-not-allowed"
      {...props}
    />
  );
}

export default forwardRef(BasicRadio);
