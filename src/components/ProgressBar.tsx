import React from "react";

type Props = { current: number; total: number };

const ProgressBar: React.FC<Props> = ({ current, total }) => {
  const pct = Math.round(((current + 1) / total) * 100);
  return (
    <div className="mt-10 mb-6 flex justify-center gap-4">
      <div className="flex items-center justify-center gap-4 mb-4">
        {/* small thin segments to mimic screenshot */}
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            className={`h-1 rounded-full transition-all duration-200 ${i <= current ? 'w-32 bg-slate-800/80' : 'w-32 bg-slate-200/60'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default ProgressBar;
