import FormTextarea from 'components/form/FormTextarea';
import { useEffect, useMemo, useState } from 'react';
import { useFormContext } from 'react-hook-form';

interface FileContentVisualizerProps {
  currentSelectedFileIndex: number;
  shouldControlsBeDisabled: boolean;
}

export default function FileContentVisualizer({
  currentSelectedFileIndex,
  shouldControlsBeDisabled,
}: FileContentVisualizerProps) {
  const { watch } = useFormContext();
  const fileContent = watch(`files[${currentSelectedFileIndex}].content`);

  const lineCount = useMemo(
    () => (fileContent?.length ? fileContent.split('\n').length : 1),
    [fileContent]
  );

  const [rows, setRows] = useState<number>(lineCount);

  useEffect(() => {
    setRows(lineCount);
  }, [lineCount]);

  return (
    <>
      <div className="align-right text-primary-gray-300 pr-4">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>
      <FormTextarea
        disabled={shouldControlsBeDisabled}
        className="border-none !p-0 disabled:!text-primary-gray-black"
        name={`files[${currentSelectedFileIndex}].content`}
        rows={rows}
      />
    </>
  );
}
