interface ImportedRecordsTableProps {
  records: Record<string, any>[];
}

export default function ImportedRecordsTable({
  records,
}: ImportedRecordsTableProps) {
  if (!records.length) return null;

  const headers = Object.keys(records[0]).filter((header) =>
    records.some((record) => {
      const value = record[header];

      return (
        value !== null &&
        value !== undefined &&
        String(value).trim() !== ""
      );
    }),
  );

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold text-slate-900 mb-4">
        Imported CRM Records
      </h2>

      <div className="overflow-auto max-h-[500px] rounded-2xl border border-slate-300 shadow-md">
        <table className="min-w-full border-collapse">
          <thead className="sticky top-0 z-10 bg-stone-100">
            <tr>
              {headers.map((header) => (
                <th
                  key={header}
                  className="px-5 py-4 text-left font-semibold text-slate-900 border border-slate-300"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {records.map((record, index) => (
              <tr
                key={index}
                className="hover:bg-slate-50 transition"
              >
                {headers.map((header) => (
                  <td
                    key={header}
                    className="px-5 py-3 text-slate-700 border border-slate-300"
                  >
                    {record[header] &&
                    String(record[header]).trim() !== ""
                      ? record[header]
                      : "-"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}