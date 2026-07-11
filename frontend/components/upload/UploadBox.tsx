"use client";

interface UploadBoxProps {
  onFileSelect: (file: File) => void;
}

export default function UploadBox({ onFileSelect }: UploadBoxProps) {
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();

    const file = e.dataTransfer.files[0];

    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      className="min-w-full border-2 border-dashed border-slate-300 rounded-2xl bg-white shadow-lg p-12 text-center transition hover:border-blue-500 hover:shadow-xl"
    >
      <p className="text-xl font-semibold text-slate-800">
        Drag & Drop your CSV file
      </p>

      <p className="mt-2 text-slate-900">
        Upload Facebook Leads, Google Ads exports, Real Estate CSVs, or any
        spreadsheet.
      </p>

      <p className="my-5 text-slate-800">OR</p>
      <input
        id="csv-upload"
        type="file"
        accept=".csv"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];

          if (file) {
            onFileSelect(file);
          }
        }}
      />

      <label
        htmlFor="csv-upload"
        className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-xl cursor-pointer transition hover:bg-blue-700 hover:scale-105"
      >
        Browse CSV
      </label>
    </div>
  );
}
