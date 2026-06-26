import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SAFETY_QUIZ } from "../data/storyData";
import { QuizQuestion } from "../types";
import { audio } from "../utils/audio";
import { Award, Check, AlertTriangle, ArrowRight, RotateCcw, ShieldCheck, Sparkles } from "lucide-react";

interface SafetyQuizProps {
  onClose: () => void;
}

export default function SafetyQuiz({ onClose }: SafetyQuizProps) {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const question: QuizQuestion = SAFETY_QUIZ[currentIdx];

  const handleSelectOption = (optIdx: number) => {
    if (isAnswered) return;
    setSelectedOption(optIdx);
    setIsAnswered(true);

    if (optIdx === question.correctAnswerIndex) {
      audio.playSuccess();
      setScore((s) => s + 1);
    } else {
      audio.playCrack();
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    if (currentIdx + 1 < SAFETY_QUIZ.length) {
      setCurrentIdx((idx) => idx + 1);
    } else {
      setIsFinished(true);
      audio.playSuccess();
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <div className="bg-gradient-to-b from-teal-50 to-emerald-50 rounded-3xl p-6 border-4 border-emerald-300 shadow-xl max-w-xl mx-auto relative overflow-hidden" id="safety-quiz-container">
      {/* Sparkly graphics */}
      <div className="absolute top-4 right-4 text-emerald-400 animate-pulse">
        <Sparkles size={24} />
      </div>

      <div className="text-center mb-6">
        <h3 className="font-sans text-xl font-bold text-emerald-800 tracking-tight flex items-center justify-center gap-2">
          🛡️ Store Safety Quiz! 🛡️
        </h3>
        <p className="text-xs text-emerald-700 font-bold uppercase tracking-wider">Test your safety superpowers!</p>
      </div>

      <AnimatePresence mode="wait">
        {!isFinished ? (
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-4"
          >
            {/* Question Card */}
            <div className="bg-white rounded-2xl p-4 border border-emerald-200 shadow-sm text-center">
              <span className="text-5xl block mb-2 filter drop-shadow">{question.emoji}</span>
              <span className="text-xs font-bold text-emerald-600">QUESTION {currentIdx + 1} OF {SAFETY_QUIZ.length}</span>
              <h4 className="font-sans text-lg font-bold text-emerald-900 mt-1 leading-snug">
                {question.question}
              </h4>
            </div>

            {/* Answer Options */}
            <div className="space-y-2.5">
              {question.options.map((option, idx) => {
                const isCorrect = idx === question.correctAnswerIndex;
                const isSelected = idx === selectedOption;
                
                let btnStyle = "bg-white border-emerald-200 text-emerald-900 hover:bg-emerald-50/50";
                if (isAnswered) {
                  if (isCorrect) {
                    btnStyle = "bg-emerald-100 border-emerald-500 text-emerald-900 font-bold";
                  } else if (isSelected) {
                    btnStyle = "bg-rose-100 border-rose-400 text-rose-950";
                  } else {
                    btnStyle = "bg-gray-50 border-gray-200 text-gray-400 pointer-events-none";
                  }
                }

                return (
                  <motion.button
                    key={idx}
                    whileHover={!isAnswered ? { scale: 1.02 } : {}}
                    whileTap={!isAnswered ? { scale: 0.98 } : {}}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-3.5 rounded-2xl border-2 shadow-sm transition-all text-sm md:text-base font-semibold focus:outline-none flex items-center justify-between ${btnStyle}`}
                    id={`quiz-option-${idx}`}
                  >
                    <span>{option}</span>
                    {isAnswered && isCorrect && <Check className="text-emerald-600 shrink-0 ml-2" />}
                    {isAnswered && isSelected && !isCorrect && <AlertTriangle className="text-rose-600 shrink-0 ml-2 animate-shake" />}
                  </motion.button>
                );
              })}
            </div>

            {/* Explanation / Feedback Bubble */}
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-3.5 rounded-2xl border text-sm shadow-sm ${
                  selectedOption === question.correctAnswerIndex
                    ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                    : "bg-amber-50 border-amber-200 text-amber-800"
                }`}
              >
                <div className="font-bold flex items-center gap-1.5 mb-1">
                  {selectedOption === question.correctAnswerIndex ? (
                    <>⭐ Super Safety Work! ⭐</>
                  ) : (
                    <>💡 Helpful Safety Hint! 💡</>
                  )}
                </div>
                <p className="font-medium text-xs md:text-sm">{question.explanation}</p>
              </motion.div>
            )}

            {/* Next Button */}
            {isAnswered && (
              <div className="flex justify-end">
                <button
                  onClick={handleNext}
                  className="bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white font-bold py-2.5 px-5 rounded-2xl flex items-center gap-1.5 shadow-md transition-all text-sm md:text-base"
                  id="quiz-next-button"
                >
                  <span>{currentIdx + 1 === SAFETY_QUIZ.length ? "Show Certificate" : "Next Question"}</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center space-y-6 py-4"
          >
            {/* Score Badge */}
            <div className="relative inline-block">
              <div className="bg-emerald-500 text-white rounded-full p-6 inline-flex items-center justify-center shadow-lg border-4 border-white">
                <Award size={64} className="animate-pulse" />
              </div>
              <div className="absolute -top-1 -right-1 bg-amber-400 text-amber-950 font-bold rounded-full w-8 h-8 flex items-center justify-center text-sm border-2 border-white shadow">
                {score}
              </div>
            </div>

            <div>
              <h4 className="font-sans text-2xl font-black text-emerald-900 tracking-tight leading-none mb-1">
                You're a Safety Hero!
              </h4>
              <p className="text-sm text-emerald-700 font-medium">
                Awesome store safety learning! You scored {score} out of {SAFETY_QUIZ.length}!
              </p>
            </div>

            {/* Simulated certificate card */}
            <div className="bg-white border-4 border-dashed border-amber-300 rounded-2xl p-4 shadow-inner max-w-sm mx-auto space-y-2">
              <ShieldCheck className="text-amber-500 mx-auto" size={40} />
              <span className="font-mono text-xs text-amber-600 font-bold tracking-widest block">OFFICIAL CERTIFICATE</span>
              <p className="font-sans font-bold text-base text-amber-900 uppercase">
                {score === SAFETY_QUIZ.length ? "Super Store Inspector" : "Grocery Safety Helper"}
              </p>
              <p className="text-xs text-amber-700 font-medium italic">
                "Awarded for safe walking feet, helpful teamwork, and careful shopping eyes!"
              </p>
            </div>

            <div className="flex justify-center gap-3">
              <button
                onClick={handleRestart}
                className="bg-emerald-100 hover:bg-emerald-200 text-emerald-800 font-bold py-2.5 px-4 rounded-xl flex items-center gap-1 shadow transition-all text-xs md:text-sm"
                id="quiz-play-again"
              >
                <RotateCcw size={16} />
                <span>Play Again</span>
              </button>
              <button
                onClick={onClose}
                className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2.5 px-5 rounded-xl shadow-md transition-all text-xs md:text-sm"
                id="quiz-finish-close"
              >
                Back to Story
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
