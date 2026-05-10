import confetti from "canvas-confetti";

const CELEBRATION_COLORS = [
  "#FF8C42",
  "#FF3E3E",
  "#FF6B9D",
  "#10B981",
  "#FACC15",
];

export function fireCelebrationConfetti(): void {
  if (typeof window === "undefined") {
    return;
  }

  const defaults = {
    colors: CELEBRATION_COLORS,
    ticks: 220,
    scalar: 1.05,
    zIndex: 100,
  };

  confetti({
    ...defaults,
    particleCount: 110,
    spread: 75,
    startVelocity: 48,
    origin: { x: 0.5, y: 0.55 },
  });

  window.setTimeout(() => {
    confetti({
      ...defaults,
      particleCount: 70,
      angle: 60,
      spread: 60,
      startVelocity: 52,
      origin: { x: 0, y: 0.7 },
    });
    confetti({
      ...defaults,
      particleCount: 70,
      angle: 120,
      spread: 60,
      startVelocity: 52,
      origin: { x: 1, y: 0.7 },
    });
  }, 200);
}
