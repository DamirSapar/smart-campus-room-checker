import { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, Sparkles, Loader2 } from 'lucide-react';
import type { CheckResult } from '@/types';
import {
  explainAvailability,
  ExplanationUnavailableError,
} from '@/features/availability/explanationAdapter';

interface Props {
  result: CheckResult;
  roomLabel: string;
}

export default function ResultBanner({ result, roomLabel }: Props) {
  const isAvailable = result.decision === 'available';
  const [explanation, setExplanation] = useState<string | null>(null);
  const [fallbackText, setFallbackText] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [simulateError, setSimulateError] = useState(false);

  // A new check supersedes any explanation shown for the previous result.
  useEffect(() => {
    setExplanation(null);
    setFallbackText(null);
  }, [result]);

  const handleExplain = async () => {
    setIsLoading(true);
    try {
      const { explanation } = await explainAvailability({
        roomLabel,
        startTime: result.startTime,
        endTime: result.endTime,
        isAvailable,
        reason: result.reason,
        simulateError,
      });
      setExplanation(explanation);
      setFallbackText(null);
    } catch (err) {
      setExplanation(null);
      setFallbackText(
        err instanceof ExplanationUnavailableError
          ? err.fallbackText
          : 'Explanation is temporarily unavailable, but the booking status above is confirmed.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className={`flex items-start gap-4 rounded-2xl border p-5 shadow-sm transition-all duration-300 ${
        isAvailable
          ? 'border-emerald-200 bg-emerald-50'
          : 'border-rose-200 bg-rose-50'
      }`}
      role="status"
      aria-live="polite"
    >
      <div
        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
          isAvailable ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'
        }`}
      >
        {isAvailable ? <CheckCircle2 size={22} /> : <XCircle size={22} />}
      </div>
      <div className="min-w-0">
        <p
          className={`text-lg font-semibold ${
            isAvailable ? 'text-emerald-800' : 'text-rose-800'
          }`}
        >
          {isAvailable ? 'Available' : 'Unavailable'}
        </p>
        <p
          className={`mt-0.5 text-sm leading-relaxed ${
            isAvailable ? 'text-emerald-700' : 'text-rose-700'
          }`}
        >
          {result.reason}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          <button
            type="button"
            onClick={handleExplain}
            disabled={isLoading}
            className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors disabled:opacity-60 ${
              isAvailable
                ? 'border-emerald-300 text-emerald-700 hover:bg-emerald-100'
                : 'border-rose-300 text-rose-700 hover:bg-rose-100'
            }`}
          >
            {isLoading ? (
              <Loader2 size={13} className="animate-spin" />
            ) : (
              <Sparkles size={13} />
            )}
            {isLoading ? 'Explaining…' : 'Explain availability'}
          </button>
          <label
            className="flex cursor-pointer items-center gap-1.5 text-xs text-slate-500"
            title="Makes the explanation request fail so you can see the fallback message"
          >
            <input
              type="checkbox"
              checked={simulateError}
              onChange={(e) => setSimulateError(e.target.checked)}
              className="h-3.5 w-3.5 accent-rose-500"
            />
            Simulate API failure
          </label>
        </div>

        {fallbackText && (
          <p className="mt-2 rounded-lg bg-amber-100/70 px-3 py-2 text-sm leading-relaxed text-amber-800">
            {fallbackText}
          </p>
        )}

        {explanation && (
          <p
            className={`mt-2 rounded-lg px-3 py-2 text-sm leading-relaxed ${
              isAvailable
                ? 'bg-emerald-100/70 text-emerald-800'
                : 'bg-rose-100/70 text-rose-800'
            }`}
          >
            {explanation}
          </p>
        )}
      </div>
    </div>
  );
}
