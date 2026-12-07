import { Headphones } from 'lucide-react';
import { DEMO_AUDIO_URL } from '../utils/demoMode';

interface DemoReadBannerProps {
  /** Loads "The Rain on 4th Street" into the manuscript so visitors can read along. */
  onShowScript: () => void;
  isScriptShown: boolean;
}

export function DemoReadBanner({ onShowScript, isScriptShown }: DemoReadBannerProps) {
  return (
    <section
      aria-label="Demo table read"
      className="mb-5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-4 sm:px-5"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <Headphones className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
          <div className="min-w-0 space-y-1 text-sm text-[#111318]">
            <p className="font-semibold">
              Portfolio preview: hear a real table read made with this app
            </p>
            <p className="text-[#4B5160]">
              <em>The Rain on 4th Street</em>, voiced by Gemini TTS with per-line emotional
              direction. Live voice generation is turned off here because it needs an API key.
            </p>
            {!isScriptShown && (
              <button
                type="button"
                onClick={onShowScript}
                className="text-blue-700 underline underline-offset-2 hover:text-blue-900"
              >
                Show the script to read along
              </button>
            )}
          </div>
        </div>
        <audio
          controls
          preload="metadata"
          src={DEMO_AUDIO_URL}
          className="w-full shrink-0 lg:w-[360px]"
        >
          Your browser does not support audio playback.
        </audio>
      </div>
    </section>
  );
}
