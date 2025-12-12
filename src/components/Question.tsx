import React from "react";

type Props = {
  q: string;
  options: string[];
  selected: number | null;
  onSelect: (i: number) => void;
};

const Question: React.FC<Props> = ({ q, options, selected, onSelect }) => {
  return (
    <div className="max-w-3xl mx-auto">

      {/* Question blue bar */}
      <div
        className="
          mb-6
          px-6 py-3
          rounded-lg
          bg-[#D9F1FB]
          border border-[#BEE6F7]
          text-center
          text-slate-700
          font-medium
        "
      >
        {q}
      </div>

      {/* Options */}
      <div className="space-y-3">
        {options.map((opt, i) => {
          const active = selected === i;
          return (
            <button
              key={i}
              onClick={() => onSelect(i)}
              aria-pressed={active}
              className={`w-[640px] mx-auto text-left px-6 py-4 rounded-lg border transition-colors duration-150 cursor-pointer
                ${
                  active
                    ? "bg-sky-100 border-sky-300"
                    : "bg-white/90 border-slate-200 hover:bg-sky-50"
                }
                focus:outline-none focus:ring-2 focus:ring-brand-100`}
            >
              <span className="text-slate-700">{opt}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Question;
