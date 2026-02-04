export interface ProgressBarProps {
  progress?: number;
  progressColor?: string;
}

export default function ProgressBar({
  progress = 0,
  progressColor = 'bg-primary-gray-black',
}: ProgressBarProps) {
  return (
    <div className="flex-start flex h-[16px] w-full overflow-hidden rounded-[12px] bg-primary-gray-40 text-minor">
      <div
        className={`flex items-center h-full transition-[width] justify-center overflow-hidden break-all text-primary-gray-white ${progressColor}`}
        style={{ width: `${progress}%` }}
      >
        {progress}%
      </div>
    </div>
  );
}
