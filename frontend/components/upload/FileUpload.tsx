"use client";

import { useState } from "react";

import UploadBox from "./UploadBox";

import { validateCsvFile } from "@/utils/fileValidation";
import { uploadCsv } from "@/services/api";

interface FileUploadProps {
  onUploadSuccess: (data: any) => void;
}

export default function FileUpload({ onUploadSuccess }: FileUploadProps) {
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const handleFileSelect = async (file: File) => {
    setError("");

    const validationError = validateCsvFile(file);

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);

      const response = await uploadCsv(file);

      onUploadSuccess(response);
    } catch (err) {
      setError("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <UploadBox onFileSelect={handleFileSelect} />

      {loading && <p>Uploading...</p>}

      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
}
