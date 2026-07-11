export interface CsvRow {
  [key: string]: string;
}

export interface UploadResponse {
  success: boolean;
  fileId: string;
  totalRows: number;
  previewRows: CsvRow[];
}