interface ProgressBarProps {
  progress: number;
}

export default function ProgressBar({ progress }: ProgressBarProps) {
  return (
    <div className="mt-5 max-w-2xl mx-auto">
      <div className="flex justify-between mb-2">
        <span className="font-medium text-slate-700">Processing CSV...</span>

        <span className="font-semibold text-slate-700">{progress}%</span>
      </div>

      <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-600 transition-all duration-300"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>
    </div>
  );
}
