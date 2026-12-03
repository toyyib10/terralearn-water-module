import { ArrowRight, ExternalLink, RefreshCw } from "lucide-react";

interface LessonStepProps {
  learnerId: string;
  onChangeLearnerId: (id: string) => void;
  onGenerateId: () => void;
  onNext: () => void;
}

export function LessonStep({
  learnerId,
  onChangeLearnerId,
  onGenerateId,
  onNext,
}: LessonStepProps) {
  return (
    <section className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">
          Ayo &amp; Nini: Turn Off the Tap!
        </h2>
        <p className="text-slate-700 text-base leading-relaxed">
          Watch Ayo learn why leaving the tap running while brushing wastes
          clean water. Then try the tap activity and answer 3 quick questions!
        </p>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
          <label
            htmlFor="learner-id"
            className="block text-sm font-semibold text-slate-800"
          >
            Your Learner Code
          </label>
          <div className="flex gap-2">
            <input
              id="learner-id"
              type="text"
              value={learnerId}
              onChange={(event) =>
                onChangeLearnerId(event.target.value.toUpperCase())
              }
              maxLength={20}
              placeholder="e.g. AYO-104"
              className="flex-1 bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-slate-900 font-mono font-semibold focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <button
              type="button"
              onClick={onGenerateId}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold rounded-lg text-sm cursor-pointer"
              title="Generate new fictional ID"
            >
              <RefreshCw className="w-4 h-4" />
              New
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-3">
        <div className="w-full max-w-md mx-auto overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
          <iframe
            src="https://www.instagram.com/p/DZrz8jijBEO/embed"
            title="TerraLearn Water Conservation Episode"
            className="w-full h-[480px] border-0"
            allowFullScreen
          />
        </div>
        <div className="text-center">
          <a
            href="https://www.instagram.com/p/DZrz8jijBEO/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:underline"
          >
            Video not loading? Watch on Instagram
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      <button
        type="button"
        onClick={onNext}
        disabled={learnerId.trim().length < 2}
        className="w-full min-h-14 bg-sky-600 hover:bg-sky-700 disabled:bg-slate-300 text-white font-bold text-lg rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
      >
        Start Activity: Save the Water!
        <ArrowRight className="w-5 h-5" />
      </button>
    </section>
  );
}
