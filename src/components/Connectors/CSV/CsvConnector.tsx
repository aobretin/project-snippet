import FormFileUploader from 'components/form/FormFileUploader/FormFileUploader';
import CsvOptions from './CSVOptions';

export default function CsvConnector({ hasUpload = true }: { hasUpload?: boolean }) {
  return (
    <section className="flex flex-col gap-4">
      {hasUpload && <FormFileUploader />}
      <CsvOptions />
    </section>
  );
}
