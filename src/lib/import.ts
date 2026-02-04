import {
  ExportType,
  ImportCollectionResponse,
  ImportRolesResponse,
  ImportStatus,
} from 'api-gen/api';
import { DryRunSummary } from 'models/import';

export const NOT_JSON = 'The file cannot be parsed into valid JSON';

export const defaultSummary: DryRunSummary = {
  ready: false,
  noChanges: false,
  imported: 0,
  skipped: 0,
  updated: 0,
  failed: 0,
};

export function summarizeDryRun(
  result: ImportCollectionResponse,
  exportType?: ExportType
): DryRunSummary {
  const summary: DryRunSummary = { ...defaultSummary, ready: true, details: result };
  const results = exportType
    ? result.results.filter((type) => type.exportType === exportType)
    : result.results;

  summary.noChanges = !results.length;

  results.forEach((r) => {
    if (r.status === ImportStatus.Imported) {
      summary.imported += 1;
    } else if (r.status === ImportStatus.Skipped) {
      summary.skipped += 1;
    } else {
      summary.failed += 1;
    }
  });

  return summary;
}

export function summarizeDryRunRoles(result: ImportRolesResponse): DryRunSummary {
  const summary: DryRunSummary = { ...defaultSummary, ready: true, details: result };
  result.results.forEach((r) => {
    if (r.importStatus === ImportStatus.Imported) {
      summary.imported += 1;
    } else if (r.importStatus === ImportStatus.Updated) {
      summary.updated += 1;
    } else {
      summary.failed += 1;
    }
  });

  return summary;
}

export function readFileAsText(file: File, encoding?: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onloadend = () => {
      resolve(reader.result as string);
    };
    reader.readAsText(file, encoding);
  });
}

export async function parseFileIntoJSON(file: File): Promise<{ [key: string]: unknown }> {
  try {
    const text = await readFileAsText(file, file.type);
    return JSON.parse(text);
  } catch (e) {
    throw new Error(NOT_JSON);
  }
}
