import { VariantTwin, TaskStatus } from 'api-gen/api';

export const extractRecordsNumber = (variantTwins: VariantTwin[] = []): number => {
  const records = variantTwins
    .filter((variantTwin: VariantTwin) => variantTwin.task?.status === TaskStatus.Completed)
    .map((variantTwin: VariantTwin) => variantTwin?.dataSet?.records ?? 0);
  return records
    ? records.reduce((accumulator: number, value: number) => {
        return accumulator + value;
      }, 0)
    : 0;
};
