// True in the GitHub Pages build, where there is no server holding a Gemini key.
export const IS_STATIC_DEMO = import.meta.env.VITE_STATIC_DEMO === 'true';

export const DEMO_AUDIO_URL = `${import.meta.env.BASE_URL}demo/the-rain-on-4th-street.mp3`;
export const DEMO_SAMPLE_ID = 'noir-diner';

export const DEMO_NOTICE =
  'Live voice generation needs a Gemini API key, so it is turned off in this portfolio preview. ' +
  'Press play on the demo table read at the top of the page to hear real output from the app.';

/** Throws a friendly notice instead of calling a server that does not exist on GitHub Pages. */
export function assertLiveApiAvailable(): void {
  if (IS_STATIC_DEMO) throw new Error(DEMO_NOTICE);
}
