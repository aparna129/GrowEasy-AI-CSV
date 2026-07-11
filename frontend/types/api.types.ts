import { CRMRecord } from "./crm.types";

export interface ProcessResponse {
  success: boolean;

  records: CRMRecord[];
  skippedRecords?: Record<string, any>[];

  totalRecords: number;
  imported: number;
  skipped: number;

  processedAt: string;
  processingTimeMs: number;
}