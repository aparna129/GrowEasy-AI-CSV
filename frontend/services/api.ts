import { ProcessResponse } from "@/types/api.types";

import { UploadResponse } from "@/types/csv.types";

import { API_BASE_URL } from "@/constants";

export const uploadCsv = async (file: File): Promise<UploadResponse> => {
  const formData = new FormData();

  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}/api/csv/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Upload failed");
  }

  return response.json();
};

export const processCsv = async (fileId: string): Promise<ProcessResponse> => {
  const response = await fetch(`${API_BASE_URL}/api/csv/process/${fileId}`, {
    method: "POST",
  });

  if (!response.ok) {
    throw new Error("Processing failed");
  }

  return response.json();
};
