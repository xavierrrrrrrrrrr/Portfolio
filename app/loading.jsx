export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--color-canvas)]">
      <div className="flex flex-col items-center gap-4">
        <span className="h-2 w-2 animate-ping rounded-full bg-[var(--color-teal-text)]" />
        <span className="font-editorial-mono text-[10px] uppercase tracking-[0.3em] text-[var(--color-ink-muted)]">
          Loading
        </span>
      </div>
    </div>
  );
}
