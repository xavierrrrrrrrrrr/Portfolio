import React from "react";
import { WaveLine } from "./WaveShape";

export default function PageIntro({ eyebrow, title, lead, children, className = "" }) {
  return (
    <div className={`mb-10 sm:mb-14 ${className}`}>
      <WaveLine stroke="#2f6b45" opacity={0.26} className="mb-7 h-9 w-full sm:h-11" />
      <div className="site-eyebrow">{eyebrow}</div>
      <h1 className="site-title mt-5">{title}</h1>
      {lead ? <p className="site-lede">{lead}</p> : null}
      {children ? <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">{children}</div> : null}
    </div>
  );
}
