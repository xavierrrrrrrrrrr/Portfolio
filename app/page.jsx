"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "./context/LanguageContext";
import { getProjects } from "../data/projects";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CrtMonitor from "./components/CrtMonitor";

export default function Portfolio() {
  const { language, t } = useLanguage();
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);

  const projects = getProjects(language);
  const activeProject = projects[activeProjectIndex] || projects[0];
  const isFr = language === "fr";

  const capabilityColumns = [
    {
      index: "01",
      label: isFr ? "01 / Ingénierie" : "01 / Engineering",
      title: t.matrix.col1Title,
      subtitle: t.matrix.col1Sub,
      points: t.matrix.col1Points,
      accentText: "text-[#93c08a]",
      accentBg: "bg-[#93c08a]",
      hoverBorder: "hover:border-[#93c08a]/70",
      cardSurface: "bg-[#151a10]",
    },
    {
      index: "02",
      label: isFr ? "02 / Design" : "02 / Design",
      title: t.matrix.col2Title,
      subtitle: t.matrix.col2Sub,
      points: t.matrix.col2Points,
      accentText: "text-[#d69a4e]",
      accentBg: "bg-[#d69a4e]",
      hoverBorder: "hover:border-[#d69a4e]/70",
      cardSurface: "bg-[#181510]",
    },
    {
      index: "03",
      label: isFr ? "03 / Synthèse" : "03 / Synthesis",
      title: t.matrix.col3Title,
      subtitle: t.matrix.col3Sub,
      points: t.matrix.col3Points,
      accentText: "text-emerald-300",
      accentBg: "bg-emerald-300",
      hoverBorder: "hover:border-emerald-300/70",
      cardSurface: "bg-[#111810]",
    },
  ];

  const experimentCards = [
    {
      badge: t.experiments.exp1Badge,
      title: t.experiments.exp1Title,
      description: t.experiments.exp1Desc,
      status: t.experiments.exp1Status,
      metric: "★ 428 stars",
      span: "xl:col-span-7",
      accentText: "text-emerald-300",
      accentBg: "bg-emerald-300",
    },
    {
      badge: t.experiments.exp2Badge,
      title: t.experiments.exp2Title,
      description: t.experiments.exp2Desc,
      status: t.experiments.exp2Status,
      metric: "★ 890 stars",
      span: "xl:col-span-5",
      accentText: "text-[#d69a4e]",
      accentBg: "bg-[#d69a4e]",
    },
    {
      badge: t.experiments.exp3Badge,
      title: t.experiments.exp3Title,
      description: t.experiments.exp3Desc,
      status: t.experiments.exp3Status,
      metric: "★ 1.2k stars",
      span: "xl:col-span-5",
      accentText: "text-[#93c08a]",
      accentBg: "bg-[#93c08a]",
    },
    {
      badge: t.experiments.exp4Badge,
      title: t.experiments.exp4Title,
      description: t.experiments.exp4Desc,
      status: t.experiments.exp4Status,
      metric: isFr ? "8 min de lecture" : "8 min read",
      span: "xl:col-span-7",
      accentText: "text-stone-200",
      accentBg: "bg-stone-200",
    },
  ];

  return (
    <div className="bg-[#f5f1e8] text-[#1f2119] font-editorial-mono antialiased selection:bg-[#2f6b45] selection:text-white relative min-h-screen scroll-smooth flex flex-col justify-between">
      <Header />

      <main className="flex-1">
        {/* BEGIN: HeroSection */}
        <section className="relative pt-8 sm:pt-12 pb-16 sm:pb-24 border-b border-[#ddd4c0] overflow-hidden bg-[radial-gradient(ellipse_at_top_right,rgba(47,107,69,0.06),transparent_55%)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
            {/* Left Hero Text Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                <h1 className="font-editorial-pixel pixel-text text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#1f2119] select-none">
                  {t.hero.title}
                </h1>
                <p className="font-editorial-serif italic text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight tracking-normal text-[#1f2119]">
                  <span className="text-[#c0802c] font-normal">
                    {t.hero.reimagining}
                  </span>
                  {t.hero.theWeb}
                </p>
              </div>

              <p className="font-editorial-mono text-sm sm:text-base md:text-lg text-[#585a49] max-w-xl leading-relaxed mb-6 sm:mb-8">
                {t.hero.bio}
              </p>

              {/* Status & Highlights Badges */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] sm:text-xs font-editorial-mono text-[#585a49]">
                <div className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 border border-[#ddd4c0] rounded-lg bg-white text-[#1f2119] font-medium shadow-2xs">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span>{t.hero.badgeContracts}</span>
                </div>
                <div className="px-2.5 sm:px-3 py-1.5 border border-[#ddd4c0] rounded-lg bg-white/80">
                  <span>{t.hero.badgeStack}</span>
                </div>
                <div className="px-2.5 sm:px-3 py-1.5 border border-[#ddd4c0] rounded-lg bg-white/80">
                  <span>{t.hero.badgeLocation}</span>
                </div>
              </div>
            </div>

            {/* Right Retro Vintage CRT Monitor Showcase (Animated) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end mt-4 lg:mt-0">
              <CrtMonitor />
            </div>
          </div>
        </section>
        {/* END: HeroSection */}

        {/* BEGIN: WorkShowcaseSection */}
        <section
          className="relative overflow-hidden border-b border-[#ddd4c0] bg-[#f5f1e8] py-16 sm:py-24"
          id="work"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(47,107,69,0.10),transparent_45%),radial-gradient(ellipse_at_bottom_right,rgba(192,128,44,0.08),transparent_40%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 top-8 hidden select-none font-editorial-serif text-[11rem] font-bold leading-none text-[#1f2119]/[0.035] lg:block"
          >
            01
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            {/* Section Header */}
            <div className="mb-8 flex flex-col gap-5 sm:mb-12 md:flex-row md:items-end md:justify-between">
              <div className="max-w-3xl">
                <div className="mb-4 flex items-center gap-3 font-editorial-mono text-[10px] uppercase tracking-[0.28em] text-[#2f6b45] sm:text-xs">
                  <span className="h-px w-8 bg-[#2f6b45]" />
                  <span>{isFr ? "Index / Réalisations" : "Index / Selected Work"}</span>
                </div>
                <h2 className="font-editorial-serif text-3xl tracking-tight text-[#1f2119] sm:text-5xl md:text-6xl">
                  {t.work.titlePrefix}
                </h2>
                <p className="mt-2 font-editorial-serif text-2xl font-normal italic text-[#585a49] sm:text-4xl">
                  {t.work.titleSuffix}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-[#ddd4c0] bg-white/80 px-3 py-1.5 font-editorial-mono text-[10px] uppercase tracking-widest text-[#716d5e]">
                  {String(projects.length).padStart(2, "0")} {isFr ? "projets" : "projects"}
                </span>
                <Link
                  href="/work"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#1f2119] px-4 py-2.5 font-editorial-mono text-[11px] font-bold uppercase tracking-wider text-white transition-all hover:-translate-y-0.5 hover:bg-[#2f6b45] hover:shadow-lg"
                >
                  {t.work.viewArchive}
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </div>

            {/* Modern project selector deck */}
            <div className="mb-5 grid grid-cols-2 gap-2 sm:mb-7 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5">
              {projects.map((project, idx) => {
                const isActive = idx === activeProjectIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveProjectIndex(idx)}
                    className={`group relative overflow-hidden rounded-2xl border p-3 text-left transition-all duration-300 hover:-translate-y-1 sm:p-4 ${
                      isActive
                        ? "border-[#1f2119] bg-[#1f2119] text-white shadow-xl"
                        : "border-[#ddd4c0] bg-white/75 text-[#1f2119] hover:border-[#2f6b45]/60 hover:bg-white hover:shadow-lg"
                    }`}
                  >
                    <span
                      className={`absolute inset-x-0 top-0 h-1 transition-all duration-300 ${
                        isActive ? "bg-[#93c08a]" : "bg-transparent group-hover:bg-[#93c08a]/50"
                      }`}
                    />
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span
                        className={`rounded-md px-2 py-1 font-editorial-mono text-[10px] font-bold tracking-widest ${
                          isActive ? "bg-[#93c08a]/15 text-[#93c08a]" : "bg-[#ece7da] text-[#c0802c]"
                        }`}
                      >
                        {project.id}
                      </span>
                      <span
                        className={`font-editorial-mono text-[9px] uppercase tracking-wider ${
                          isActive ? "text-stone-300" : "text-[#716d5e]"
                        }`}
                      >
                        {project.year}
                      </span>
                    </div>
                    <p
                      className={`mb-1 line-clamp-2 font-editorial-mono text-[9px] uppercase leading-snug tracking-wider ${
                        isActive ? "text-stone-300" : "text-[#716d5e]"
                      }`}
                    >
                      {project.category}
                    </p>
                    <h3 className="line-clamp-2 min-h-[2.5rem] font-editorial-serif text-base font-bold leading-tight sm:text-lg">
                      {project.title}
                    </h3>
                    <span
                      className={`mt-3 block h-1 rounded-full transition-all duration-300 ${
                        isActive ? "w-12 bg-[#93c08a]" : "w-7 bg-current opacity-25 group-hover:w-10 group-hover:opacity-60"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Cinematic active project stage */}
            <div
              key={activeProject.id}
              className="animate-section-reveal group overflow-hidden rounded-[1.75rem] border border-[#22281a] bg-[#12160e] text-white shadow-2xl"
            >
              <div className="grid lg:grid-cols-12">
                {/* Visual stage */}
                <div className="relative min-h-[340px] overflow-hidden border-b border-white/10 sm:min-h-[430px] lg:col-span-7 lg:border-b-0 lg:border-r">
                  {activeProject.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={activeProject.image}
                      alt={activeProject.fullTitle}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(147,192,138,0.28),transparent_35%),radial-gradient(circle_at_20%_80%,rgba(192,128,44,0.22),transparent_38%),linear-gradient(135deg,#151a10,#0e120b_65%)]" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e120b] via-[#0e120b]/35 to-transparent" />
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,18,11,0.72),transparent_58%)]" />
                  <div className="absolute inset-0 bg-[radial-gradient(#93c08a_1px,transparent_1px)] [background-size:18px_18px] opacity-15" />
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-10 -right-6 select-none font-editorial-serif text-[11rem] font-bold leading-none text-white/[0.06]"
                  >
                    {activeProject.id}
                  </div>

                  <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-3 p-4 sm:p-6">
                    <div className="max-w-[72%] rounded-xl border border-white/10 bg-[#0e120b]/45 p-3 backdrop-blur-md sm:p-4">
                      <span className="font-editorial-mono text-[10px] uppercase tracking-[0.24em] text-[#93c08a]">
                        {activeProject.bannerSubtitle}
                      </span>
                      <p className="mt-1 line-clamp-2 font-editorial-serif text-sm italic leading-snug text-stone-100 sm:text-base">
                        {activeProject.bannerQuote}
                      </p>
                    </div>
                    {activeProject.link ? (
                      <a
                        href={activeProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 rounded-full bg-[#2f6b45] px-3 py-1.5 font-editorial-mono text-[10px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#93c08a] hover:text-[#0e120b]"
                      >
                        {activeProject.status} ↗
                      </a>
                    ) : (
                      <span className="shrink-0 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 font-editorial-mono text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                        {activeProject.status}
                      </span>
                    )}
                  </div>

                  <div className="absolute inset-x-0 bottom-0 z-20 p-4 sm:p-6">
                    <div className="max-w-3xl rounded-2xl border border-white/10 bg-[#0e120b]/60 p-4 backdrop-blur-md sm:p-5">
                      <p className="mb-2 font-editorial-mono text-[10px] uppercase tracking-[0.24em] text-stone-300">
                        {activeProject.category} · {activeProject.year}
                      </p>
                      <h3 className="font-editorial-serif text-3xl font-bold leading-[0.98] tracking-tight text-white sm:text-5xl lg:text-6xl">
                        {activeProject.title}
                      </h3>
                      <p className="mt-3 line-clamp-2 max-w-xl font-editorial-mono text-[11px] leading-relaxed text-stone-300 sm:text-xs">
                        {activeProject.techHeader}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Details panel */}
                <div className="flex min-h-full flex-col justify-between bg-[#151a10] p-5 sm:p-7 lg:col-span-5 lg:p-9">
                  <div>
                    <div className="mb-6 border-b border-white/10 pb-5">
                      <div className="flex flex-wrap gap-2">
                        <span className="rounded-full bg-[#c0802c]/15 px-2.5 py-1 font-editorial-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#d69a4e]">
                          {activeProject.spotlight}
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-editorial-mono text-[9px] uppercase tracking-[0.18em] text-stone-300">
                          {activeProject.clientType}
                        </span>
                      </div>
                      <p className="mt-3 font-editorial-mono text-[10px] uppercase tracking-[0.22em] text-stone-500">
                        {isFr ? "Étude de cas complète" : "Full case study"}
                      </p>
                    </div>

                    <h3 className="font-editorial-serif text-xl font-bold leading-snug text-white sm:text-2xl">
                      {activeProject.fullTitle}
                    </h3>
                    <p className="mt-4 font-editorial-serif text-base leading-8 text-stone-200 sm:text-lg">
                      {activeProject.description}
                    </p>

                    <div className="mt-6">
                      <p className="mb-3 font-editorial-mono text-[10px] font-bold uppercase tracking-[0.22em] text-stone-400">
                        {isFr ? "Stack & disciplines" : "Stack & disciplines"}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {activeProject.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-editorial-mono text-[10px] text-stone-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                      <p className="mb-2 font-editorial-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#93c08a]">
                        {isFr ? "Note de projet" : "Project note"}
                      </p>
                      <p className="font-editorial-serif text-base italic leading-relaxed text-stone-100 sm:text-lg">
                        {activeProject.quotePrefix}
                        <strong className="font-editorial-serif not-italic text-[#93c08a]">
                          {activeProject.quoteStrong}
                        </strong>
                        {activeProject.quoteMiddle}
                        <em className="text-[#d69a4e]">{activeProject.quoteEm}</em>
                        {activeProject.quoteSuffix}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-white/10 pt-5">
                    <p className="mb-2 font-editorial-mono text-[10px] font-bold uppercase tracking-[0.22em] text-stone-400">
                      {isFr ? "Déploiement" : "Deployment"}
                    </p>
                    <p className="break-words font-editorial-mono text-xs leading-relaxed text-stone-300">
                      {activeProject.deployLabel}
                    </p>
                    <a
                      href={activeProject.link || "/talk"}
                      target={activeProject.link ? "_blank" : undefined}
                      rel={activeProject.link ? "noopener noreferrer" : undefined}
                      className="group/cta mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2f6b45] px-4 py-3 text-center font-editorial-mono text-[10px] font-bold uppercase tracking-wider text-white transition-all hover:-translate-y-0.5 hover:bg-[#93c08a] hover:text-[#0e120b]"
                    >
                      {activeProject.ctaLabel}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* END: WorkShowcaseSection */}

        {/* BEGIN: CapabilitiesMatrixSection */}
        <section
          className="relative overflow-hidden border-b border-[#363d2b] bg-[#0d110a] py-16 text-white sm:py-24"
          id="matrix"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(147,192,138,0.16),transparent_34%),radial-gradient(circle_at_85%_100%,rgba(214,154,78,0.12),transparent_36%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:76px_76px] opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_78%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 top-10 hidden select-none font-editorial-serif text-[12rem] font-bold leading-none text-white/[0.035] lg:block"
          >
            X
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
            <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end lg:mb-14">
              <div className="lg:col-span-8">
                <div className="mb-4 flex items-center gap-3 font-editorial-mono text-[10px] uppercase tracking-[0.28em] text-[#93c08a] sm:text-xs">
                  <span className="h-px w-8 bg-[#93c08a]" />
                  <span>{t.matrix.badge}</span>
                </div>
                <h2 className="max-w-4xl font-editorial-serif text-3xl leading-[1.02] tracking-tight text-white sm:text-5xl md:text-6xl">
                  {t.matrix.title}
                </h2>
                <p className="mt-4 max-w-2xl font-editorial-mono text-xs leading-relaxed text-stone-400 sm:text-sm">
                  {t.matrix.subtitle}
                </p>
              </div>

              <div className="flex flex-col gap-4 lg:col-span-4 lg:items-end">
                <span className="w-fit rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-editorial-mono text-[10px] uppercase tracking-widest text-stone-300">
                  {isFr ? "03 disciplines synchronisées" : "03 synchronized disciplines"}
                </span>
                <Link
                  href="/capabilities"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 font-editorial-mono text-[11px] font-bold uppercase tracking-wider text-white transition-all hover:-translate-y-0.5 hover:border-[#93c08a]/60 hover:bg-[#93c08a]/10"
                >
                  {isFr ? "Explorer la matrice" : "Explore capabilities"}
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </div>

            {/* Staggered capability matrix */}
            <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
              {capabilityColumns.map((column, idx) => (
                <Link
                  key={column.index}
                  href="/capabilities"
                  className={`group relative flex min-h-[24rem] flex-col overflow-hidden rounded-[1.5rem] border border-white/10 p-5 transition-all duration-300 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93c08a] sm:p-7 ${column.cardSurface} ${column.hoverBorder} ${
                    idx === 1 ? "md:-mt-5" : idx === 2 ? "md:mt-7" : ""
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`absolute -right-5 -top-7 select-none font-editorial-serif text-[7rem] font-bold leading-none text-white/[0.045] transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-105 ${
                      idx === 1 ? "sm:text-[8rem]" : ""
                    }`}
                  >
                    {column.index}
                  </div>
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-current to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="relative flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <span className={`font-editorial-mono text-[10px] font-bold uppercase tracking-[0.22em] ${column.accentText}`}>
                        {column.label}
                      </span>
                      <span className={`mt-1 h-2 w-2 rounded-full ${column.accentBg} animate-pulse`} />
                    </div>

                    <h3 className="mt-7 font-editorial-serif text-2xl font-bold leading-tight text-white transition-colors sm:text-3xl">
                      {column.title}
                    </h3>
                    <p className="mt-3 font-editorial-mono text-[11px] leading-relaxed text-stone-400 sm:text-xs">
                      {column.subtitle}
                    </p>

                    <div className="mt-6 border-t border-white/10 pt-5">
                      <ul className="space-y-2.5 font-editorial-mono text-[10px] leading-relaxed text-stone-200 sm:text-[11px]">
                        {column.points.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${column.accentBg}`} />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                      <span className={`font-editorial-mono text-[10px] font-bold uppercase tracking-widest ${column.accentText}`}>
                        {isFr ? "Voir la discipline" : "View discipline"}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-stone-300 transition-all duration-300 group-hover:border-[#93c08a]/60 group-hover:bg-[#93c08a]/10 group-hover:text-[#93c08a]">
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        {/* END: CapabilitiesMatrixSection */}

        {/* BEGIN: ExperimentsLabSection */}
        <section
          className="relative overflow-hidden border-b border-[#363d2b] bg-[#0b0f08] py-16 sm:py-24"
          id="experiments"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(147,192,138,0.14),transparent_32%),radial-gradient(circle_at_88%_85%,rgba(47,107,69,0.16),transparent_36%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_72%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-8 bottom-0 hidden select-none font-editorial-mono text-[10rem] font-bold leading-none tracking-tighter text-white/[0.035] lg:block"
          >
            LAB
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
            {/* Header */}
            <div className="mb-8 grid gap-5 sm:mb-12 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <div className="mb-4 flex items-center gap-3 font-editorial-mono text-[10px] uppercase tracking-[0.28em] text-[#93c08a] sm:text-xs">
                  <span className="h-px w-8 bg-[#93c08a]" />
                  <span>{t.experiments.badge}</span>
                </div>
                <h2 className="max-w-3xl font-editorial-serif text-3xl leading-[1.02] tracking-tight text-white sm:text-5xl">
                  {t.experiments.title}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-editorial-mono text-[10px] uppercase tracking-widest text-stone-300">
                  {String(experimentCards.length).padStart(2, "0")} {isFr ? "expériences" : "experiments"}
                </span>
                <Link
                  href="/experiments"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#93c08a] px-4 py-2.5 font-editorial-mono text-[11px] font-bold uppercase tracking-wider text-[#0b0f08] transition-all hover:-translate-y-0.5 hover:bg-white"
                >
                  {t.experiments.viewAll}
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </div>

            {/* Asymmetric experiment mosaic */}
            <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-12">
              {experimentCards.map((experiment, idx) => (
                <Link
                  key={experiment.title}
                  href="/experiments"
                  className={`group relative flex min-h-[20rem] flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.045] p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20 hover:bg-white/[0.075] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93c08a] sm:p-7 ${experiment.span} ${
                    idx % 2 === 1 ? "md:translate-y-4 xl:translate-y-0" : ""
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-70"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-8 -right-5 select-none font-editorial-serif text-[8rem] font-bold leading-none text-white/[0.045] transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-105"
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </div>

                  <div className="relative flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full font-editorial-mono text-[10px] font-bold text-[#0b0f08] ${experiment.accentBg}`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className={`font-editorial-mono text-[10px] font-bold uppercase tracking-[0.18em] ${experiment.accentText}`}>
                        {experiment.badge}
                      </span>
                    </div>
                    <span className="rounded-full border border-white/10 bg-black/20 px-2.5 py-1 font-editorial-mono text-[9px] uppercase tracking-wider text-stone-300">
                      {experiment.status}
                    </span>
                  </div>

                  <div className="relative mt-auto pt-10">
                    <h3 className="max-w-md font-editorial-serif text-2xl font-bold leading-tight text-white transition-colors group-hover:text-[#93c08a] sm:text-3xl">
                      {experiment.title}
                    </h3>
                    <p className="mt-3 max-w-lg font-editorial-mono text-[11px] leading-relaxed text-stone-400 sm:text-xs">
                      {experiment.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <span className="font-editorial-mono text-[10px] uppercase tracking-wider text-stone-500">
                        {experiment.metric}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-stone-300 transition-all duration-300 group-hover:border-[#93c08a]/60 group-hover:bg-[#93c08a]/10 group-hover:text-[#93c08a]">
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-5 font-editorial-mono text-[10px] uppercase tracking-[0.22em] text-stone-500 sm:flex-row sm:items-center sm:justify-between">
              <span>{isFr ? "Laboratoire interactif · composants testés en production" : "Interactive lab · components tested in production"}</span>
              <span className="text-[#93c08a]">{isFr ? "● système en ligne" : "● system online"}</span>
            </div>
          </div>
        </section>
        {/* END: ExperimentsLabSection */}

        {/* BEGIN: CallToActionSection */}
        <section
          className="bg-[#f5f1e8] py-16 sm:py-24 border-b border-[#ddd4c0]"
          id="contact"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
            <h2 className="font-editorial-serif text-4xl sm:text-6xl lg:text-8xl text-[#1f2119] tracking-tight mb-3 sm:mb-4 font-normal">
              {t.contact.title}
            </h2>
            <p className="font-editorial-mono text-xs sm:text-sm uppercase tracking-widest text-[#716d5e] mb-6 sm:mb-8 max-w-xl mx-auto">
              {t.contact.badge}
            </p>
            <p className="font-editorial-serif italic text-xl sm:text-3xl text-[#585a49] max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed">
              {t.contact.lead}
            </p>

            {/* CTA Buttons Group */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto">
              <Link
                className="w-full sm:w-auto bg-[#2f6b45] hover:bg-[#27573a] text-white font-editorial-mono uppercase text-xs tracking-wider px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl font-bold transition-all shadow-sm active:scale-95 flex items-center justify-center gap-2"
                href="/talk"
              >
                <span>{t.contact.introBtn}</span>
                <span>→</span>
              </Link>
              <Link
                className="w-full sm:w-auto border-2 border-[#1f2119] hover:bg-[#1f2119] hover:text-white text-[#1f2119] font-editorial-mono uppercase text-xs tracking-wider px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl font-bold transition-all active:scale-95 text-center"
                href="/capabilities"
              >
                {t.contact.cvBtn}
              </Link>
            </div>

            <div className="mt-8 sm:mt-10 flex items-center justify-center gap-2 text-xs font-editorial-mono text-[#716d5e]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{t.contact.responseTime}</span>
            </div>
          </div>
        </section>
        {/* END: CallToActionSection */}
      </main>

      <Footer />
    </div>
  );
}
