"use client";

import React from "react";

export default function Error({ reset }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[var(--color-canvas)] px-6 text-center text-[var(--color-ink)]">
      <p className="font-editorial-mono text-xs uppercase tracking-[0.3em] text-[var(--color-teal-text)]">
        Something went wrong
      </p>
      <h1 className="font-editorial-serif text-4xl font-bold sm:text-5xl">
        This page hit a snag.
      </h1>
      <button
        type="button"
        onClick={reset}
        className="rounded-full bg-[var(--color-ink)] px-6 py-3 font-editorial-mono text-xs font-bold uppercase tracking-wider text-[var(--color-canvas)] transition-colors hover:bg-[var(--color-teal-text)]"
      >
        Try again
      </button>
    </div>
  );
}
