import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import QuizCard from "./components/QuizCard";
import ProgressBar from "./components/ProgressBar";
import Question from "./components/Question";
import Score from "./components/Score";
import FloatingMascot from "./components/FloatingMascot";
import { questions } from "./data/questions";

function App() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<(number | null)[]>(
    Array(questions.length).fill(null)
  );
  const [submitted, setSubmitted] = useState(false);

  function handleSelect(i: number) {
    const copy = [...selected];
    copy[index] = i;
    setSelected(copy);
  }

  function next() {
    if (index < questions.length - 1) setIndex(index + 1);
  }

  function prev() {
    if (index > 0) setIndex(index - 1);
  }

  function submit() {
    setSubmitted(true);
  }

  function retry() {
    setSubmitted(false);
    setSelected(Array(questions.length).fill(null));
    setIndex(0);
  }

  const hasCorrect = questions.some((q) => typeof q.answerIndex === "number");
  let scorePercent = 0;

  if (hasCorrect) {
    const correctCount = questions.reduce((acc, q, i) => {
      if (typeof q.answerIndex === "number" && selected[i] === q.answerIndex)
        return acc + 1;
      return acc;
    }, 0);
    scorePercent = Math.round((correctCount / questions.length) * 100);
  } else {
    const answeredCount = selected.filter((s) => s !== null).length;
    scorePercent = Math.round((answeredCount / questions.length) * 100);
  }

  return (
    <div className="relative">
      <QuizCard>
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
            >
    
<div className="text-center mt-6 mb-8">
  <h1 className="heading-figma">Test Your Knowledge</h1>

  <div className="mt-3 inline-block px-3 py-1 bg-white border rounded-md text-sm text-slate-500">
    Answer all questions to see your results
  </div>

</div>

           <div className="max-w-[640px] mx-auto">
  <Question
    q={questions[index].question}
    options={questions[index].options}
    selected={selected[index]}
    onSelect={handleSelect}
  />
</div>


              {/* Navigation */}
<div className="mt-10 flex items-center justify-end max-w-4xl mx-auto">
  <div className="flex items-center gap-3">

    {/* PREV ARROW */}
    {index > 0 && index < questions.length - 1 && (
      <button
        onClick={prev}
        aria-label="Previous"
        className={`
          w-9 h-9 flex items-center justify-center
          rounded-md
          border
          shadow-[0_2px_6px_rgba(0,0,0,0.06)]
          ${
            index === 1
              ? "bg-[#E6F4FF] border-[#CFE7F8] text-[#3C6E8F]"   // Q2+ BLUE
              : "bg-white border-slate-200 text-slate-400"     // Q1 GREY
          }
        `}
      >
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
          <path
            d="M12 15L7 10L12 5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    )}

    {/* NEXT ARROW */}
    {index < questions.length - 1 && (
      <button
        onClick={next}
        aria-label="Next"
        className="
          w-9 h-9 flex items-center justify-center
          rounded-md
          border border-[#CFE7F8]
          bg-[#E6F4FF]
          text-[#3C6E8F]
          shadow-[0_2px_6px_rgba(0,0,0,0.06)]
        "
      >
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
          <path
            d="M8 5L13 10L8 15"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    )}

    {/* SUBMIT BUTTON (Q4 ONLY) */}
    {index === questions.length - 1 && (
      <button
        onClick={submit}
        className="
          px-6 py-2
          rounded-md
          bg-[#E6F4FF]
          text-[#3C6E8F]
          border border-[#CFE7F8]
          shadow-[0_2px_6px_rgba(0,0,0,0.06)]
          font-medium
        "
      >
        Submit
      </button>
    )}

  </div>
</div>

              {/* END updated arrows */}
            </motion.div>
          ) : (
            <motion.div
              key="score"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Score scorePercent={scorePercent} onRetry={retry} />
            </motion.div>
          )}
        </AnimatePresence>
      </QuizCard>

      <FloatingMascot onClick={() => alert("Keep learning!")} />
    </div>
  );
}

export default App;
