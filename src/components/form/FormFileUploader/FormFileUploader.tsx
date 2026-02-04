import clsx from 'clsx';
import Body2 from 'components/Text/Body2';
import Caption from 'components/Text/Caption';
import { useFormContext, Controller } from 'react-hook-form';
import { IntlShape, FormattedMessage, useIntl, MessageDescriptor } from 'react-intl';
import { messages } from './messages';
import Chip from 'components/Chip/Chip';
import { unzip } from 'fflate';

const MAX_CSV_SIZE = 5368709120;

function ErrorMessage({ error }: { error?: string; intl: IntlShape }) {
  if (!error || (error !== 'errorRequired' && error !== 'errorSizeLimit')) {
    return null;
  }
  return (
    <>
      <br />
      <Caption error>
        <FormattedMessage {...messages[error]} />
      </Caption>
    </>
  );
}

export interface FormFileUploaderProps {
  acceptedFiles?: string;
  multiple?: boolean;
  labelClassName?: string;
  additionalHint?: MessageDescriptor;
  customChangeHandler?: (files: FileList | File[]) => void;
  disabled?: boolean;
  isRequired?: boolean;
}

export default function FormFileUploader({
  acceptedFiles = '.csv,text/csv',
  multiple = false,
  isRequired = true,
  labelClassName,
  additionalHint,
  customChangeHandler,
  disabled,
}: FormFileUploaderProps) {
  const intl = useIntl();
  const { control } = useFormContext();

  const handleFilesUpload = async (fileList: FileList | File[]): Promise<File[]> => {
    const files: File[] = [];

    for await (const file of [...fileList]) {
      const isZipFile = file.type === 'application/zip';

      if (isZipFile && multiple) {
        const zipBuffer = new Uint8Array(await file.arrayBuffer());

        unzip(zipBuffer, (err, unzipped) => {
          if (err) return;

          const filesArray = Object.keys(unzipped)
            .filter((filename) => unzipped[filename].length > 0)
            .map((filename) => new File([unzipped[filename]], filename));

          const existingFiles = files.map((f) => f.name);

          files.push(...filesArray.filter((f) => !existingFiles.includes(f.name)));
        });
      } else {
        files.push(file);
      }
    }

    customChangeHandler?.(files);
    return files;
  };

  return (
    <Controller
      control={control}
      name="files"
      rules={
        isRequired
          ? {
              required: 'errorRequired',
              validate: (files: FileList) => {
                return files[0].size < MAX_CSV_SIZE ? true : 'errorSizeLimit';
              },
            }
          : undefined
      }
      render={({ field, fieldState }) => {
        return (
          <>
            <label
              htmlFor="files"
              className={clsx(
                `flex flex-col items-center py-4 border border-dashed rounded w-full ${labelClassName}`,
                {
                  ' border-red-700': !!fieldState.error,
                  'border-primary-gray-100': !fieldState.error,
                  'opacity-50': disabled,
                }
              )}
              onDragOver={(e) => e.preventDefault()}
              onDrop={async (e) => {
                e.preventDefault();
                if (disabled) return;

                if (e.dataTransfer.items) {
                  const files: File[] = [];
                  [...e.dataTransfer.items].forEach(async (item) => {
                    if (item.kind === 'file') {
                      const file = item.getAsFile();
                      files.push(file as File);
                    }
                  });
                  field.onChange(await handleFilesUpload(files));
                } else {
                  field.onChange(await handleFilesUpload(e.dataTransfer.files));
                }
              }}
            >
              <Body2 error={!!fieldState.error}>
                <FormattedMessage {...messages.chooseFile} />
              </Body2>
              <div className="mt-1 text-center">
                <div>
                  <Caption>
                    <FormattedMessage {...messages.maxSize} />
                  </Caption>
                </div>
                <div className="flex flex-col">
                  <Caption>
                    <FormattedMessage
                      {...messages.supportedFileSizes}
                      values={{ types: acceptedFiles }}
                    />
                  </Caption>
                  {additionalHint && (
                    <Caption>
                      <FormattedMessage {...additionalHint} />
                    </Caption>
                  )}
                </div>
                <ErrorMessage error={fieldState.error?.message} intl={intl} />
              </div>
              {!!field.value &&
                [...field.value].map((file) => (
                  <Chip key={file.name} value={file.name} className="mt-2 z-10 max-w-6xl" flow />
                ))}
            </label>
            <input
              disabled={disabled}
              id="files"
              className="hidden"
              type="file"
              accept={acceptedFiles}
              onChange={async (e) => {
                if (e.target.files) field.onChange(await handleFilesUpload(e.target.files));
              }}
              multiple={multiple}
            />
          </>
        );
      }}
    />
  );
}
