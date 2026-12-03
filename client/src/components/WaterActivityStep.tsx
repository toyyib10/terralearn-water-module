import { useEffect, useState } from "react";
import { ArrowRight, Droplets, Play, RotateCcw } from "lucide-react";

interface WaterActivityStepProps {
  onComplete: (waterUsedLiters: number, waterSavedLiters: number) => void;
}

const TOTAL_BRUSH_SECONDS = 120;
const CONTINUOUS_LITERS = 12.0;

export function WaterActivityStep({ onComplete }: WaterActivityStepProps) {
  const [hasStarted, setHasStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [isTapOn, setIsTapOn] = useState(true);
  const [brushSeconds, setBrushSeconds] = useState(0);
  const [waterUsed, setWaterUsed] = useState(0);

  useEffect(() => {
    if (!hasStarted || isFinished) return;

    const timer = window.setInterval(() => {
      setBrushSeconds((previous) => {
        const next = previous + 1;
        if (next >= TOTAL_BRUSH_SECONDS) {
          setIsFinished(true);
          setIsTapOn(false);
          return TOTAL_BRUSH_SECONDS;
        }
        return next;
      });

      setWaterUsed((previous) =>
        isTapOn ? Number((previous + 0.1).toFixed(1)) : previous
      );
    }, 100);

    return () => window.clearInterval(timer);
  }, [hasStarted, isFinished, isTapOn]);

  const waterSaved = Number(
    Math.max(0, CONTINUOUS_LITERS - waterUsed).toFixed(1)
  );
  const cupsSaved = Math.round(waterSaved * 4);
  const fillPercent = Math.min(100, (waterUsed / CONTINUOUS_LITERS) * 100);

  const handleReset = () => {
    setHasStarted(false);
    setIsFinished(false);
    setIsTapOn(true);
    setBrushSeconds(0);
    setWaterUsed(0);
  };

  return (
    <section className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-2">
        <h2 className="text-2xl font-bold text-slate-900">
          Activity: Save the Water!
        </h2>
        <p className="text-slate-700 text-base">
          Brush for 2 minutes (fast-forwarded to 12 seconds). Turn the tap{" "}
          <strong>OFF</strong> while scrubbing to save water!
        </p>
        <p className="text-xs font-medium text-slate-500">
          Sample flow rate: 6 liters per minute (12.0 L if left running for 2
          minutes).
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center">
            <div className="text-xs font-semibold text-slate-500 uppercase">
              Brushing Time
            </div>
            <div className="text-2xl font-bold text-slate-900 font-mono">
              {brushSeconds}s{" "}
              <span className="text-sm text-slate-400">/ 120s</span>
            </div>
          </div>
          <div className="bg-sky-50 border border-sky-200 rounded-xl p-3 text-center">
            <div className="text-xs font-semibold text-sky-700 uppercase">
              Water Used
            </div>
            <div className="text-2xl font-bold text-sky-800 font-mono">
              {waterUsed.toFixed(1)} L
            </div>
          </div>
        </div>

        <div className="relative h-56 bg-slate-50 border border-slate-200 rounded-xl overflow-hidden flex flex-col items-center justify-between pt-4">
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-24 h-6 bg-slate-700 rounded-t-md rounded-br-md flex items-center justify-end pr-2">
              <div
                className={`w-3 h-3 rounded-full ${
                  hasStarted && isTapOn ? "bg-sky-400" : "bg-slate-400"
                }`}
              />
            </div>
            <div className="w-6 h-5 bg-slate-600 self-end mr-1 rounded-b-sm" />
          </div>

          {hasStarted && isTapOn && !isFinished && (
            <div className="absolute top-[60px] right-[calc(50%-44px)] w-3.5 bottom-0 animate-water-stream z-0" />
          )}

          <div
            className="w-full bg-sky-400/70 border-t-4 border-sky-500 transition-all duration-100 flex items-center justify-center"
            style={{ height: `${Math.max(8, fillPercent * 0.65)}%` }}
          >
            {waterUsed > 0 && (
              <span className="relative z-10 whitespace-nowrap text-xs font-bold text-sky-950 bg-white px-2 py-0.5 rounded-full">
                {waterUsed.toFixed(1)} L in sink
              </span>
            )}
          </div>
        </div>

        {!hasStarted ? (
          <button
            type="button"
            onClick={() => setHasStarted(true)}
            className="w-full min-h-14 bg-sky-600 hover:bg-sky-700 text-white font-bold text-lg rounded-xl flex items-center justify-center gap-2 cursor-pointer"
          >
            <Play className="w-5 h-5" />
            Start Brushing!
          </button>
        ) : !isFinished ? (
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => setIsTapOn((previous) => !previous)}
              className={`w-full min-h-16 font-bold text-lg rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                isTapOn
                  ? "bg-rose-600 hover:bg-rose-700 text-white"
                  : "bg-emerald-600 hover:bg-emerald-700 text-white"
              }`}
            >
              <Droplets className="w-6 h-6" />
              {isTapOn
                ? "TAP IS ON — PRESS TO TURN OFF"
                : "TAP IS OFF — PRESS TO TURN ON"}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsFinished(true);
                setIsTapOn(false);
              }}
              className="w-full py-2 text-sm font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              Finish Early &amp; See Results
            </button>
          </div>
        ) : null}
      </div>

      {isFinished && (
        <div className="bg-white border-2 border-emerald-500 rounded-2xl p-5 sm:p-6 space-y-5">
          <h3 className="text-xl font-bold text-slate-900">Your Water Report</h3>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm font-semibold text-slate-700 mb-1">
                <span>Tap Left Running (2 mins)</span>
                <span>{CONTINUOUS_LITERS.toFixed(1)} L</span>
              </div>
              <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-rose-500 w-full rounded-full" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold text-slate-700 mb-1">
                <span>Water You Used</span>
                <span>{waterUsed.toFixed(1)} L</span>
              </div>
              <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-sky-600 rounded-full transition-all"
                  style={{
                    width: `${(waterUsed / CONTINUOUS_LITERS) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-1">
            <div className="text-lg font-bold text-emerald-800">
              You saved {waterSaved.toFixed(1)} liters of water!
            </div>
            <p className="text-sm text-emerald-900">
              {waterSaved >= 6
                ? `Awesome job! That's about ${cupsSaved} cups of clean drinking water saved just by turning off the tap.`
                : waterSaved > 0
                  ? `Good start! You saved about ${cupsSaved} cups of water. Turning off the tap sooner saves even more!`
                  : "The tap stayed on the whole time! Try again and turn it off while scrubbing to save up to 12 liters."}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="sm:w-1/3 min-h-12 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Try Again
            </button>
            <button
              type="button"
              onClick={() => onComplete(waterUsed, waterSaved)}
              className="sm:flex-1 min-h-12 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer"
            >
              Take the 3-Question Quiz
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
