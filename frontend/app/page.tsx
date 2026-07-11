"use client";

import { useState } from "react";

import FileUpload from "@/components/upload/FileUpload";
import CSVPreviewTable from "@/components/preview/CSVPreviewTable";
import ResultSummary from "@/components/result/ResultSummary";
import ImportedRecordsTable from "@/components/result/ImportedRecordsTable";
import SkippedRecordsTable from "@/components/result/SkippedRecordsTable";
import ProgressBar from "@/components/ProgressBar";

import { processCsv } from "@/services/api";

export default function Home() {
  const [previewRows, setPreviewRows] = useState<any[]>([]);

  const [fileId, setFileId] = useState("");

  const [result, setResult] = useState<any>(null);

  const [processing, setProcessing] = useState(false);

  const [progress, setProgress] = useState(0);

  const handleProcess = async () => {
    try {
      setProcessing(true);
      setProgress(0);

      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 99) {
            return prev;
          } else if (prev >= 95) {
            return prev + 1;
          }

          return prev + 5;
        });
      }, 500);

      const response = await processCsv(fileId);

      clearInterval(interval);

      setProgress(100);

      setResult(response);
    } catch (error) {
      console.error(error);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <main className="w-full max-w-7xl mx-auto p-6">
      <div className="text-center mb-10">
        <h1 className="text-5xl font-bold text-slate-900 mt-5">
          GrowEasy AI CSV Importer
        </h1>

        <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
          Upload any CSV file and intelligently transform it into CRM-ready lead
          data using AI-powered field extraction.
        </p>
      </div>

      <FileUpload
        onUploadSuccess={(data) => {
          setPreviewRows(data.previewRows);
          setFileId(data.fileId);

          setResult(null);
          setProgress(0);
        }}
      />

      {previewRows.length > 0 && <CSVPreviewTable rows={previewRows} />}

      {fileId && !result && !processing && (
        <button
          onClick={handleProcess}
          disabled={processing}
          className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-xl cursor-pointer transition hover:bg-blue-700 hover:scale-105 mt-5"
        >
          Confirm Import
        </button>
      )}

      {processing && <ProgressBar progress={progress} />}

      {result && (
        <>
          <ResultSummary
            totalRecords={result.totalRecords}
            imported={result.imported}
            skipped={result.skipped}
            processingTimeMs={result.processingTimeMs}
          />

          <ImportedRecordsTable records={result.records} />
        </>
      )}

      {result?.skippedRecords?.length > 0 && (
        <SkippedRecordsTable records={result.skippedRecords} />
      )}
    </main>
  );
}
