export type AmbientPad = {
  start: () => void;
  stop: () => void;
  dispose: () => void;
};

const AUDIO_SRC = "/campaign-music.mp3";
const PEAK_VOLUME = 0.18;
const FADE_IN_MS = 1500;
const FADE_OUT_MS = 600;
const FADE_INTERVAL_MS = 40;

export function createAmbientPad(): AmbientPad | null {
  if (typeof window === "undefined" || typeof Audio === "undefined") {
    return null;
  }

  const audio = new Audio(AUDIO_SRC);
  audio.loop = true;
  audio.preload = "auto";
  audio.volume = 0;

  let fadeHandle: number | null = null;
  let isDisposed = false;
  let hasStartedPlayback = false;

  function clearFade(): void {
    if (fadeHandle !== null) {
      window.clearInterval(fadeHandle);
      fadeHandle = null;
    }
  }

  function tweenVolume(
    target: number,
    durationMs: number,
    onDone?: () => void,
  ): void {
    clearFade();
    const start = audio.volume;
    const delta = target - start;
    if (Math.abs(delta) < 0.001 || durationMs <= 0) {
      audio.volume = target;
      onDone?.();
      return;
    }

    const startedAt = performance.now();
    fadeHandle = window.setInterval(() => {
      const elapsed = performance.now() - startedAt;
      const progress = Math.min(elapsed / durationMs, 1);
      audio.volume = Math.max(0, Math.min(1, start + delta * progress));
      if (progress >= 1) {
        clearFade();
        onDone?.();
      }
    }, FADE_INTERVAL_MS);
  }

  function start(): void {
    if (isDisposed) return;

    if (!hasStartedPlayback) {
      hasStartedPlayback = true;
      const playPromise = audio.play();
      if (typeof playPromise?.catch === "function") {
        playPromise.catch(() => {
          // Autoplay rejected — likely no user gesture yet. Silent failure.
        });
      }
    } else if (audio.paused) {
      const playPromise = audio.play();
      if (typeof playPromise?.catch === "function") {
        playPromise.catch(() => {
          // ignore
        });
      }
    }

    tweenVolume(PEAK_VOLUME, FADE_IN_MS);
  }

  function stop(): void {
    if (isDisposed) return;
    tweenVolume(0, FADE_OUT_MS, () => {
      audio.pause();
    });
  }

  function dispose(): void {
    if (isDisposed) return;
    isDisposed = true;
    clearFade();
    audio.pause();
    audio.src = "";
    audio.removeAttribute("src");
    audio.load();
  }

  return { start, stop, dispose };
}
