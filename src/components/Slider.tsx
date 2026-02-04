import clsx from 'clsx';
import { Slider as MTWSlider } from '@material-tailwind/react';
import type { SliderProps as MTWSliderProps } from '@material-tailwind/react';
import { DetailedHTMLProps, InputHTMLAttributes } from 'react';

type SliderProps = DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>;

const chromeclassName =
  '[&::-webkit-slider-runnable-track]:bg-primary-gray-40 [&::-webkit-] [&::-webkit-slider-runnable-track]:h-[5px] [&::-webkit-slider-thumb]:mt-[-8px]';
const firefoxclassName =
  'rounded bg-transparent [&::-moz-range-track]:bg-primary-gray-40 [&::-moz-range-progress]:bg-primary-blue-700 [&::-moz-range-thumb]:border';

export default function Slider({
  min,
  value,
  max,
  className: providedClasses,
  ...inputProps
}: SliderProps) {
  return (
    <div className="relative w-full min-w-[200px] text-gray-900 h-2">
      <input
        type="range"
        min={min}
        value={value}
        max={max}
        className={clsx(firefoxclassName, chromeclassName, providedClasses)}
        {...inputProps}
      />
    </div>
  );
}

export function Slider2({ ref: _ref, value, max, ...props }: MTWSliderProps) {
  const numberValue = Number.isNaN(Number(value)) ? 0 : Number(value);
  const numberMax = Number.isNaN(Number(max)) ? 100 : Number(max);
  const percentage = (numberValue / numberMax) * 100;
  return <MTWSlider {...props} max={max} value={percentage} />;
}
