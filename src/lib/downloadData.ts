function createDownloadableLink(filename: string, type: string, data: string) {
  const link = document.createElement('a');
  link.href = data;
  link.setAttribute('download', `${filename}.${type}`);
  link.setAttribute('target', '_blank');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function downloadFile(fileName: string, content: string, contentType: string): void {
  const blob = new Blob([content], { type: `application/${contentType}` });
  const blobURL = window.URL.createObjectURL(blob);
  createDownloadableLink(fileName, contentType, blobURL);
}

export function downloadData(data: unknown, fileName: string): void {
  downloadFile(fileName, JSON.stringify(data), 'json');
}

function createCsvRow(cells: string[]): string {
  return `"${cells.map((c) => c.replace(/"/g, '\\"')).join('","')}"`;
}

export function downloadCsvData(header: string[], rows: unknown[][], fileName: string): void {
  const lines = [createCsvRow(header)];
  rows.forEach((row) => lines.push(createCsvRow(row.map((cell) => `${cell}`))));
  const content = lines.join('\n');
  downloadFile(fileName, content, 'csv');
}
