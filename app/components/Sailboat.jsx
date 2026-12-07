export default function Sailboat() {
  return (
    <svg
      viewBox="0 0 220 160"
      className="pointer-events-none absolute bottom-[24%] right-[0%] z-[6] h-[18vh] w-auto sm:bottom-[20%] sm:right-[6%] sm:h-[20vh] md:bottom-[16%] md:right-[10%] md:h-[20vh]"
      aria-hidden="true"
      preserveAspectRatio="xMaxYMax meet"
    >
      <style>{`
        .sb-boat{animation:sbBob 4.5s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
        @keyframes sbBob{0%,100%{transform:translateY(0) rotate(-1.2deg)}50%{transform:translateY(-5px) rotate(1.2deg)}}
        .sb-sail{transform-box:fill-box;transform-origin:left center;animation:sbSail 4.5s ease-in-out infinite}
        @keyframes sbSail{0%,100%{transform:skewY(0deg)}50%{transform:skewY(-2deg)}}
        .sb-shadow{fill:#315746;opacity:.35}
        .sb-ripple{stroke:#4d7a68}
        .dark .sb-shadow{fill:#081c11;opacity:.55}
        .dark .sb-ripple{stroke:#2c5a40}
        .dark .sb-ripple-2{stroke-opacity:.18}
      `}</style>

      {/* hull shadow on water */}
      <ellipse className="sb-shadow" cx="110" cy="138" rx="72" ry="7" />

      <g className="sb-boat">
        {/* mast */}
        <rect x="106" y="18" width="4" height="100" rx="2" fill="#5E2F1E" />
        {/* mainsail */}
        <path className="sb-sail" d="M112 26 L112 104 L168 104 Z" fill="#F4EDE0" />
        {/* jib */}
        <path d="M102 34 L102 100 L56 100 Z" fill="#E4D9C4" />
        {/* hull */}
        <path d="M34 108 L186 108 L168 138 L52 138 Z" fill="#8C4A32" />
        <path d="M34 108 L186 108 L182 116 L38 116 Z" fill="#A85C40" />
        {/* flag */}
        <path d="M110 18 L110 30 L128 24 Z" fill="#E06D53" />
      </g>

      {/* ripples */}
      <ellipse className="sb-ripple" cx="110" cy="146" rx="90" ry="4" fill="none" strokeWidth="1.5" opacity="0.4" />
      <ellipse className="sb-ripple sb-ripple-2" cx="110" cy="152" rx="110" ry="5" fill="none" strokeWidth="1.2" opacity="0.25" />
    </svg>
  );
}
