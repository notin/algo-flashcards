"use client";

export function GradeBar({
  flipped,
  onFlip,
  onGrade,
}: {
  flipped: boolean;
  onFlip: () => void;
  onGrade: (ok: boolean) => void;
}) {
  if (!flipped) {
    return (
      <button
        type="button"
        onClick={onFlip}
        className="h-14 w-full rounded-xl bg-accent text-base font-semibold text-white active:bg-accent-hover"
      >
        Show answer
      </button>
    );
  }

  return (
    <div className="flex gap-3">
      <button
        type="button"
        onClick={() => onGrade(false)}
        className="h-14 flex-1 rounded-xl bg-negative/15 text-base font-semibold text-negative ring-1 ring-inset ring-negative/40 active:bg-negative/25"
      >
        Again
      </button>
      <button
        type="button"
        onClick={() => onGrade(true)}
        className="h-14 flex-1 rounded-xl bg-positive/15 text-base font-semibold text-positive ring-1 ring-inset ring-positive/40 active:bg-positive/25"
      >
        Got it
      </button>
    </div>
  );
}
