import React from "react";

type Props = { children: React.ReactNode };

const QuizCard: React.FC<Props> = ({ children }) => {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-10">
      {/* OUTER GLOW */}
      <div className="relative w-full max-w-[1200px]">
        <div
          className="absolute -inset-[22px] rounded-[48px]"
          style={{
            background:
              "linear-gradient(135deg, #bfe9ff 0%, #e6f7ff 45%, #c7f0ff 100%)",
            filter: "blur(28px)",
            opacity: 0.9,
          }}
        />

        {/* OUTER FRAME */}
        <div className="relative rounded-[42px] border border-[#d6eefc] bg-[#f9fdff] p-[18px]">
          {/* INNER CARD */}
          <div className="rounded-[34px] bg-white px-16 py-14 shadow-[0_30px_90px_rgba(30,120,200,0.12)]">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizCard;
