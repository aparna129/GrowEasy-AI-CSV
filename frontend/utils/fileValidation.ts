import {
  ALLOWED_FILE_TYPES,
  MAX_FILE_SIZE,
} from "@/constants";

export const validateCsvFile = (
  file: File
): string | null => {
  if (!ALLOWED_FILE_TYPES.includes(file.type)) {
    return "Please upload a valid CSV file";
  }

  if (file.size > MAX_FILE_SIZE) {
    return "File size must be less than 5MB";
  }

  return null;
};