import { useState } from "react";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { submitAttempt } from "../api";
import { QUIZ_QUESTIONS } from "../data/quiz";
import type { AnswerRecord } from "../types";

interface QuizStepProps {
  learnerId: string;
  waterUsedLiters: number;
  waterSavedLiters: number;
  onRestart: () => void;
  onGoToFacilitator: () => void;
}

export function QuizStep({
  learnerId,
  waterUsedLiters,
  waterSavedLiters,
  onRestart,
  onGoToFacilitator,
}: QuizStepProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [isDone, setIsDone] = useState(false);
  const [saveStatus, setSaveStatus] = useState<
    "idle" | "saving" | "saved" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQuestion.correctIndex;

  const handleSelect = (optionIndex: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIndex);
    setAnswers((previous) => [
      ...previous,
      {
        questionId: currentQuestion.id,
        selectedIndex: optionIndex,
        isCorrect: optionIndex === currentQuestion.correctIndex,
      },
    ]);
  };

  const saveScoreToServer = async (finalAnswers: AnswerRecord[]) => {
    setSaveStatus("saving");
    setErrorMessage("");
    const score = finalAnswers.filter((answer) => answer.isCorrect).length;

    try {
      await submitAttempt({
        learnerId,
        waterUsedLiters,
        waterSavedLiters,
        score,
        totalQuestions: QUIZ_QUESTIONS.length,
        answers: finalAnswers,
      });
      setSaveStatus("saved");
    } catch {
      setSaveStatus("error");
      setErrorMessage(
        "Could not save score right now. Check that the server is running."
      );
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((previous) => previous + 1);
      setSelectedOption(null);
    } else {
      setIsDone(true);
      void saveScoreToServer(answers);
    }
  };

  if (isDone) {
    const finalScore = answers.filter((answer) => answer.isCorrect).length;
    return (
      <section className="bg-white border border-slate-200 rounded-2xl p-6 text-center space-y-5">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
          <Award className="w-9 h-9" />
        </div>
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-slate-900">
            Well Done, {learnerId}!
          </h2>
          <p className="text-slate-600">
            You scored{" "}
            <strong className="text-slate-900">
              {finalScore} out of {QUIZ_QUESTIONS.length}
            </strong>{" "}
            and saved{" "}
            <strong className="text-emerald-700">
              {waterSavedLiters.toFixed(1)} L
            </strong>{" "}
            of water.
          </p>
        </div>

        {saveStatus === "saving" && (
          <div className="text-sm font-semibold text-sky-700 bg-sky-50 py-2.5 px-4 rounded-xl">
            Saving your score for your facilitator...
          </div>
        )}
        {saveStatus === "saved" && (
          <div className="text-sm font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 py-2.5 px-4 rounded-xl">
            Score saved! Your facilitator can now see your result.
          </div>
        )}
        {saveStatus === "error" && (
          <div className="space-y-2 bg-rose-50 border border-rose-200 p-4 rounded-xl">
            <p className="text-sm font-semibold text-rose-800">
              {errorMessage}
            </p>
            <button
              type="button"
              onClick={() => void saveScoreToServer(answers)}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold rounded-lg cursor-pointer"
            >
              Retry Saving Score
            </button>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="button"
            onClick={onRestart}
            className="flex-1 min-h-12 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Play Again
          </button>
          <button
            type="button"
            onClick={onGoToFacilitator}
            className="flex-1 min-h-12 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl cursor-pointer"
          >
            View Facilitator Dashboard
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex items-center justify-between text-sm font-semibold text-slate-500">
        <span>
          Question {currentIndex + 1} of {QUIZ_QUESTIONS.length}
        </span>
        <span className="font-mono text-slate-700">{learnerId}</span>
      </div>

      <h2 className="text-xl font-bold text-slate-900">
        {currentQuestion.question}
      </h2>

      <div className="space-y-3">
        {currentQuestion.options.map((option, index) => {
          let style =
            "bg-slate-50 border-slate-200 text-slate-900 hover:bg-sky-50 hover:border-sky-300";
          if (isAnswered) {
            if (index === currentQuestion.correctIndex) {
              style =
                "bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold";
            } else if (index === selectedOption) {
              style = "bg-rose-50 border-rose-500 text-rose-950";
            } else {
              style = "bg-slate-50 border-slate-200 text-slate-400";
            }
          }

          return (
            <button
              key={index}
              type="button"
              disabled={isAnswered}
              onClick={() => handleSelect(index)}
              className={`w-full min-h-14 text-left px-4 py-3 border-2 rounded-xl transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${style}`}
            >
              <span>{option}</span>
              {isAnswered && index === currentQuestion.correctIndex && (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              )}
              {isAnswered &&
                index === selectedOption &&
                index !== currentQuestion.correctIndex && (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                )}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div
          className={`p-4 rounded-xl text-sm font-medium ${
            isCorrect
              ? "bg-emerald-50 text-emerald-900 border border-emerald-200"
              : "bg-rose-50 text-rose-900 border border-rose-200"
          }`}
        >
          {isCorrect
            ? currentQuestion.feedbackCorrect
            : currentQuestion.feedbackIncorrect}
        </div>
      )}

      {isAnswered && (
        <button
          type="button"
          onClick={handleNext}
          className="w-full min-h-14 bg-sky-600 hover:bg-sky-700 text-white font-bold text-lg rounded-xl flex items-center justify-center gap-2 cursor-pointer"
        >
          {currentIndex + 1 < QUIZ_QUESTIONS.length
            ? "Next Question"
            : "Finish & Save Score"}
          <ArrowRight className="w-5 h-5" />
        </button>
      )}
    </section>
  );
}
