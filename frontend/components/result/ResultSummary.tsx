interface ResultSummaryProps {
  totalRecords: number;
  imported: number;
  skipped: number;
  processingTimeMs: number;
}

export default function ResultSummary({
  totalRecords,
  imported,
  skipped,
  processingTimeMs,
}: ResultSummaryProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
      <div className="bg-white rounded-2xl shadow-[0_0_25px_rgba(0,0,0,0.08)] p-6 border-l-4 border-blue-500">
        <p className="text-base font-semibold text-slate-800">Total Records</p>
        <h3 className="text-4xl font-bold mt-2 text-slate-900">
          {totalRecords}
        </h3>
      </div>

      <div className="bg-white rounded-2xl shadow-[0_0_25px_rgba(0,0,0,0.08)] p-6 border-l-4 border-green-500">
        <p className="text-base font-semibold text-slate-800">Imported</p>
        <h3 className="text-4xl font-bold mt-2 text-slate-900">{imported}</h3>
      </div>

      <div className="bg-white rounded-2xl shadow-[0_0_25px_rgba(0,0,0,0.08)] p-6 border-l-4 border-red-500">
        <p className="text-base font-semibold text-slate-800">Skipped</p>
        <h3 className="text-4xl font-bold mt-2 text-slate-900">{skipped}</h3>
      </div>

      <div className="bg-white rounded-2xl shadow-[0_0_25px_rgba(0,0,0,0.08)] p-6 border-l-4 border-purple-500">
        <p className="text-base font-semibold text-slate-800">
          Processing Time
        </p>
        <h3 className="text-4xl font-bold mt-2 text-slate-900">
          {(processingTimeMs / 1000).toFixed(1)}s
        </h3>
      </div>
    </div>
  );
}
