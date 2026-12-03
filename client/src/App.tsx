import { useState } from "react";
import { BookOpen, LayoutDashboard } from "lucide-react";
import { FacilitatorDashboard } from "./components/FacilitatorDashboard";
import { LessonStep } from "./components/LessonStep";
import { QuizStep } from "./components/QuizStep";
import { WaterActivityStep } from "./components/WaterActivityStep";

function generateLearnerId(): string {
  const num = Math.floor(100 + Math.random() * 900);
  return `LEARNER-${num}`;
}

export default function App() {
  const [view, setView] = useState<"student" | "facilitator">("student");
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [learnerId, setLearnerId] = useState<string>(generateLearnerId);
  const [waterUsed, setWaterUsed] = useState(0);
  const [waterSaved, setWaterSaved] = useState(0);

  const handleRestart = () => {
    setStep(1);
    setWaterUsed(0);
    setWaterSaved(0);
    setLearnerId(generateLearnerId());
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-2xl mx-auto px-4 h-16 flex items-center justify-between gap-2">
          <div className="font-bold text-lg text-sky-700">
            <span>TerraLearn</span>
          </div>

          <nav className="flex bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setView("student")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold cursor-pointer ${
                view === "student"
                  ? "bg-white text-sky-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Student
            </button>
            <button
              type="button"
              onClick={() => setView("facilitator")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold cursor-pointer ${
                view === "facilitator"
                  ? "bg-white text-sky-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Facilitator
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-6 space-y-6">
        {view === "student" ? (
          <>
            <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
              {[
                { num: 1, label: "1. Watch" },
                { num: 2, label: "2. Save Water" },
                { num: 3, label: "3. Quiz" },
              ].map((item) => (
                <div
                  key={item.num}
                  className={`py-2 rounded-xl border ${
                    step === item.num
                      ? "bg-sky-600 text-white border-sky-600"
                      : step > item.num
                        ? "bg-emerald-100 text-emerald-800 border-emerald-200"
                        : "bg-white text-slate-400 border-slate-200"
                  }`}
                >
                  {item.label}
                </div>
              ))}
            </div>

            {step === 1 && (
              <LessonStep
                learnerId={learnerId}
                onChangeLearnerId={setLearnerId}
                onGenerateId={() => setLearnerId(generateLearnerId())}
                onNext={() => setStep(2)}
              />
            )}

            {step === 2 && (
              <WaterActivityStep
                onComplete={(used, saved) => {
                  setWaterUsed(used);
                  setWaterSaved(saved);
                  setStep(3);
                }}
              />
            )}

            {step === 3 && (
              <QuizStep
                learnerId={learnerId}
                waterUsedLiters={waterUsed}
                waterSavedLiters={waterSaved}
                onRestart={handleRestart}
                onGoToFacilitator={() => setView("facilitator")}
              />
            )}
          </>
        ) : (
          <FacilitatorDashboard />
        )}
      </main>

    </div>
  );
}
