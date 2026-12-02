import React from "react";

export function WaveLine({ className = "", stroke = "currentColor", opacity = 0.28 }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      fill="none"
    >
      <path
        d="M0 46 C120 20 240 66 360 46 C480 26 600 64 720 46 C840 28 960 62 1080 44 C1200 26 1320 60 1440 42"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity={opacity}
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M0 60 C160 42 320 72 480 58 C640 44 800 24 960 40 C1120 56 1320 70 1440 54"
        stroke={stroke}
        strokeWidth="1"
        strokeLinecap="round"
        opacity={opacity * 0.65}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function WaveBand({ className = "", fill = "currentColor", opacity = 0.08, flip = false }) {
  return (
    <svg
      aria-hidden="true"
      className={`${className} ${flip ? "rotate-180" : ""}`}
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
    >
      <path
        d="M0 66 C120 30 240 96 360 62 C480 28 600 100 720 68 C840 36 960 96 1080 60 C1200 28 1320 92 1440 58 V120 H0 Z"
        fill={fill}
        opacity={opacity}
      />
      <path
        d="M0 88 C180 72 320 108 480 92 C640 76 800 52 960 66 C1120 80 1320 104 1440 86 V120 H0 Z"
        fill={fill}
        opacity={opacity * 0.65}
      />
    </svg>
  );
}

export function WaveBackdrop({ className = "", fill = "currentColor", opacity = 0.07 }) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 1600 600"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M0 330 C180 270 360 430 540 360 C720 290 900 450 1080 380 C1260 310 1380 390 1600 350 V600 H0 Z"
        fill={fill}
        opacity={opacity}
      />
      <path
        d="M0 440 C220 400 440 540 680 490 C920 440 1160 560 1600 500 V600 H0 Z"
        fill={fill}
        opacity={opacity * 0.7}
      />
      <path
        d="M0 520 C260 490 520 570 780 530 C1040 490 1240 570 1600 530 V600 H0 Z"
        fill={fill}
        opacity={opacity * 0.45}
      />
    </svg>
  );
}
