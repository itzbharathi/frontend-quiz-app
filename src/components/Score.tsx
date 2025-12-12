import React from "react";

type Props = { scorePercent: number; onRetry: () => void };

const Score: React.FC<Props> = ({ scorePercent, onRetry }) => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center">
      <div className="mb-6">
        <div className="inline-block px-3 py-1 bg-white border rounded-md text-sm text-slate-500">Keep Learning!</div>
      </div>

      <h2 className="h-display text-[36px] text-sky-700 mb-4">Your Final score is</h2>

      <div className="text-[96px] font-bold h-display text-sky-700 mb-6">{scorePercent}</div>

      <button onClick={onRetry} className="px-6 py-2 bg-sky-100 rounded-md border border-sky-200">Start Again</button>
    </div>
  );
};

export default Score;
