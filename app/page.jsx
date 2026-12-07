"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "./context/LanguageContext";
import { getProjects } from "../data/projects";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HeroScene from "./components/HeroScene";
import { WaveBackdrop } from "./components/WaveShape";
import ScrollReveal from "./components/ScrollReveal";

export default function Portfolio() {
  const { language, t } = useLanguage();
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);

  const projects = getProjects(language);
  const activeProject = projects[activeProjectIndex] || projects[0];
  const ProjectStage = activeProject.link ? "a" : "div";
  const isFr = language === "fr";

  const capabilityColumns = [
    {
      index: "01",
      label: isFr ? "01 / Ingénierie" : "01 / Engineering",
      title: t.matrix.col1Title,
      subtitle: t.matrix.col1Sub,
      points: t.matrix.col1Points,
      accentText: "text-[var(--color-teal-bright)]",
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
      accentText: "text-[var(--color-teal-bright)]",
      accentBg: "bg-[#93c08a]",
      hoverBorder: "hover:border-[#93c08a]/70",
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
      accentText: "text-[var(--color-teal-bright)]",
      accentBg: "bg-[#93c08a]",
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
      accentText: "text-[var(--color-teal-bright)]",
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
    <div className="page-shell">
      <Header />

      <main className="flex-1">
        {/* BEGIN: HeroSection */}
        <section className="relative min-h-screen overflow-hidden bg-[var(--color-canvas)]">
          <HeroScene />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(248,240,221,0.42),transparent_24%,transparent_72%,rgba(245,241,232,0.72))] dark:bg-[linear-gradient(to_bottom,rgba(12,17,11,0.5),transparent_24%,transparent_72%,rgba(20,24,16,0.7))]" />
          <div className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_75%_55%_at_50%_45%,rgba(10,14,9,0.6),transparent_70%)] dark:block" />

          <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-center px-4 pb-24 pt-28 text-center sm:px-6 lg:px-12">
            <div className="flex flex-col items-center">
              <div
                className="animate-section-reveal mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/65 px-4 py-2 font-editorial-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--color-teal-text)] shadow-sm backdrop-blur-sm sm:text-xs"
                style={{ animationDelay: "80ms" }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-teal-text)]" />
                {t.hero.eyebrow}
              </div>

              <h1
                className="animate-section-reveal hero-ink max-w-5xl font-editorial-serif text-5xl font-bold leading-[0.98] tracking-[0.015em] text-[var(--color-ink)] sm:text-7xl lg:text-8xl"
                style={{ animationDelay: "180ms" }}
              >
                {t.hero.headline}
              </h1>

              <p
                className="animate-section-reveal hero-ink mt-7 max-w-2xl font-editorial-mono text-base font-medium leading-7 text-[var(--color-ink)] sm:text-lg md:text-xl md:leading-8"
                style={{ animationDelay: "300ms" }}
              >
                {t.hero.support}
              </p>

              <div
                className="animate-section-reveal mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
                style={{ animationDelay: "420ms" }}
              >
                <Link
                  href="/talk"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1f2119] px-7 py-3.5 font-editorial-mono text-xs font-bold uppercase tracking-wider text-white transition-all hover:-translate-y-0.5 hover:bg-[#2f6b45] hover:shadow-xl dark:bg-[var(--color-ink)] dark:text-[var(--color-canvas)]"
                >
                  {t.hero.primaryCta}
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
                <Link
                  href="#work"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#1f2119]/20 bg-white/60 px-7 py-3.5 font-editorial-mono text-xs font-bold uppercase tracking-wider text-[var(--color-ink)] backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#2f6b45] hover:text-[var(--color-teal-text)] dark:border-[var(--color-border)] dark:bg-[var(--color-surface)]/60"
                >
                  {t.hero.secondaryCta}
                </Link>
              </div>

            </div>
          </div>

          <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[var(--color-ink)]">
            <span className="font-editorial-mono text-[9px] uppercase tracking-[0.3em]">
              {isFr ? "Défiler" : "Scroll"}
            </span>
            <span className="h-8 w-px overflow-hidden bg-[#1f2119]/20">
              <span className="block h-3 w-full animate-bounce bg-[#2f6b45]" />
            </span>
          </div>
        </section>
        {/* END: HeroSection */}

        {/* BEGIN: WorkShowcaseSection */}
        <ScrollReveal>
        <section
          className="relative overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-canvas)] py-20 sm:py-28 lg:py-36"
          id="work"
        >
          <WaveBackdrop fill="#2f6b45" opacity={0.055} />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(47,107,69,0.10),transparent_45%),radial-gradient(ellipse_at_bottom_right,rgba(192,128,44,0.08),transparent_40%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 top-8 hidden select-none font-editorial-serif text-[11rem] font-bold leading-none text-[var(--color-ink)]/[0.035] lg:block"
          >
            01
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            {/* Section Header */}
            <div className="mb-8 flex flex-col gap-5 sm:mb-12 md:flex-row md:items-end md:justify-between">
              <div className="max-w-3xl">
                <div className="mb-4 flex items-center gap-3 font-editorial-mono text-[10px] uppercase tracking-[0.28em] text-[var(--color-teal-text)] sm:text-xs">
                  <span className="h-px w-8 bg-[#2f6b45]" />
                  <span>{isFr ? "Index / Réalisations" : "Index / Selected Work"}</span>
                </div>
                <h2 className="font-editorial-serif text-3xl tracking-tight text-[var(--color-ink)] sm:text-5xl md:text-6xl">
                  {t.work.titlePrefix}
                </h2>
                <p className="mt-2 font-editorial-serif text-2xl font-normal italic text-[var(--color-ink-muted)] sm:text-4xl">
                  {t.work.titleSuffix}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/80 px-3 py-1.5 font-editorial-mono text-[10px] uppercase tracking-widest text-[var(--color-ink-muted)]">
                  {String(projects.length).padStart(2, "0")} {isFr ? "projets" : "projects"}
                </span>
                <Link
                  href="/work"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#1f2119] px-4 py-2.5 font-editorial-mono text-[11px] font-bold uppercase tracking-wider text-white transition-all hover:-translate-y-0.5 hover:bg-[#2f6b45] hover:shadow-lg dark:bg-[var(--color-ink)] dark:text-[var(--color-canvas)]"
                >
                  {t.work.viewArchive}
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </div>

            {/* Modern project selector deck */}
            {projects.length > 1 && (
            <div className="mb-5 grid grid-cols-1 gap-2 sm:mb-7 sm:grid-cols-3 sm:gap-3">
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
                        ? "border-[#1f2119] bg-[#1f2119] text-white shadow-xl dark:border-[var(--color-ink)] dark:bg-[var(--color-ink)] dark:text-[var(--color-canvas)]"
                        : "border-[var(--color-border)] bg-white/75 text-[var(--color-ink)] hover:border-[#2f6b45]/60 hover:bg-[var(--color-subtle)] hover:shadow-lg dark:bg-[var(--color-surface)]/75"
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
                          isActive ? "bg-[#93c08a]/15 text-[var(--color-teal-bright)]" : "bg-[var(--color-subtle)] text-[#c0802c]"
                        }`}
                      >
                        {project.id}
                      </span>
                      <span
                        className={`font-editorial-mono text-[9px] uppercase tracking-wider ${
                          isActive ? "text-stone-300" : "text-[var(--color-ink-muted)]"
                        }`}
                      >
                        {project.year}
                      </span>
                    </div>
                    <p
                      className={`mb-1 line-clamp-2 font-editorial-mono text-[9px] uppercase leading-snug tracking-wider ${
                        isActive ? "text-stone-300" : "text-[var(--color-ink-muted)]"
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
            )}

            {/* Cinematic active project stage */}
            <ProjectStage
              key={activeProject.id}
              {...(activeProject.link
                ? { href: activeProject.link, target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="animate-section-reveal group block overflow-hidden rounded-[1.75rem] border border-[#22281a] bg-[#0e120b]/75 text-white shadow-2xl backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="grid lg:grid-cols-12">
                {/* Visual stage */}
                <div className="relative min-h-[340px] overflow-hidden border-b border-white/10 bg-[#0e120b]/45 sm:min-h-[430px] lg:col-span-7 lg:border-b-0 lg:border-r">
                  <div className="absolute inset-0 bg-[radial-gradient(#93c08a_1px,transparent_1px)] [background-size:18px_18px] opacity-15" />
                  {activeProject.logo && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-contain bg-center bg-no-repeat opacity-80"
                      style={{ backgroundImage: `url(${activeProject.logo})` }}
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-10 -right-6 select-none font-editorial-serif text-[11rem] font-bold leading-none text-white/[0.06]"
                  >
                    {activeProject.id}
                  </div>

                  <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-end gap-3 p-4 sm:p-6">
                    <span className="shrink-0 rounded-full bg-[#2f6b45] px-3 py-1.5 font-editorial-mono text-[10px] font-bold uppercase tracking-wider text-white transition-colors group-hover:bg-[#93c08a] group-hover:text-[#0e120b]">
                      {activeProject.status} ↗
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 z-20 p-4 sm:p-6">
                    <div className="max-w-3xl rounded-2xl border border-white/10 bg-[#0e120b]/60 p-4 backdrop-blur-md sm:p-5">
                      <p className="mb-2 font-editorial-mono text-[10px] uppercase tracking-[0.24em] text-stone-300">
                        {activeProject.category} · {activeProject.year}
                      </p>
                      <h3 className="font-editorial-serif text-3xl font-bold leading-[0.98] tracking-tight text-white sm:text-5xl lg:text-6xl">
                        {activeProject.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Details panel */}
                <div className="flex min-h-full flex-col justify-between bg-[#151a10]/80 p-5 sm:p-7 lg:col-span-5 lg:p-9">
                  <div>
                    <h3 className="font-editorial-serif text-xl font-bold leading-snug text-white sm:text-2xl">
                      {activeProject.fullTitle}
                    </h3>
                    <p className="mt-4 font-editorial-serif text-base leading-8 text-stone-200 sm:text-lg">
                      {activeProject.description}
                    </p>

                  </div>

                  <div className="mt-7 border-t border-white/10 pt-5">
                    <p className="mb-2 font-editorial-mono text-[10px] font-bold uppercase tracking-[0.22em] text-stone-400">
                      {isFr ? "Déploiement" : "Deployment"}
                    </p>
                    <p className="break-words font-editorial-mono text-xs leading-relaxed text-stone-300">
                      {activeProject.deployLabel}
                    </p>
                    {activeProject.link ? (
                      <span className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2f6b45] px-4 py-3 text-center font-editorial-mono text-[10px] font-bold uppercase tracking-wider text-white transition-all group-hover:-translate-y-0.5 group-hover:bg-[#93c08a] group-hover:text-[#0e120b]">
                        {activeProject.ctaLabel}
                      </span>
                    ) : (
                      <Link
                        href="/talk"
                        className="group/cta mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2f6b45] px-4 py-3 text-center font-editorial-mono text-[10px] font-bold uppercase tracking-wider text-white transition-all hover:-translate-y-0.5 hover:bg-[#93c08a] hover:text-[#0e120b]"
                      >
                        {activeProject.ctaLabel}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </ProjectStage>

            {/* Become our next project CTA */}
            <div className="mt-8 flex justify-center">
              <Link
                href="/talk"
                className="btn-primary group"
              >
                {t.work.becomeNext}
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </section>
        </ScrollReveal>
        {/* END: WorkShowcaseSection */}

        {/* BEGIN: CapabilitiesMatrixSection */}
        <ScrollReveal>
        <section
          className="relative overflow-hidden border-b border-[#363d2b] bg-[#0d110a] py-20 text-white sm:py-28 lg:py-36"
          id="matrix"
        >
          <WaveBackdrop fill="#93c08a" opacity={0.07} />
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
            <div className="mb-12 grid gap-8 lg:grid-cols-12 lg:items-end lg:mb-20">
              <div className="lg:col-span-8">
                <div className="mb-4 flex items-center gap-3 font-editorial-mono text-[10px] uppercase tracking-[0.28em] text-[var(--color-teal-bright)] sm:text-xs">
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
            <div className="grid gap-5 sm:gap-7 md:grid-cols-3">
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

                    <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                      <span className={`font-editorial-mono text-[10px] font-bold uppercase tracking-widest ${column.accentText}`}>
                        {isFr ? "Voir la discipline" : "View discipline"}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-stone-300 transition-all duration-300 group-hover:border-[#93c08a]/60 group-hover:bg-[#93c08a]/10 group-hover:text-[var(--color-teal-bright)]">
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        </ScrollReveal>
        {/* END: CapabilitiesMatrixSection */}

        {/* BEGIN: ExperimentsLabSection */}
        <ScrollReveal>
        <section
          className="relative overflow-hidden border-b border-[#363d2b] bg-[#0b0f08] py-20 sm:py-28 lg:py-36"
          id="experiments"
        >
          <WaveBackdrop fill="#93c08a" opacity={0.05} />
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
            <div className="mb-10 grid gap-6 sm:mb-16 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <div className="mb-4 flex items-center gap-3 font-editorial-mono text-[10px] uppercase tracking-[0.28em] text-[var(--color-teal-bright)] sm:text-xs">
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
                  className="group inline-flex items-center gap-2 rounded-full bg-[#93c08a] px-4 py-2.5 font-editorial-mono text-[11px] font-bold uppercase tracking-wider text-[#0b0f08] transition-all hover:-translate-y-0.5 hover:bg-[var(--color-subtle)]"
                >
                  {t.experiments.viewAll}
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </div>

            {/* Asymmetric experiment mosaic */}
            <div className="grid grid-cols-1 gap-5 sm:gap-7 md:grid-cols-2 xl:grid-cols-12">
              {experimentCards.map((experiment, idx) => (
                <Link
                  key={experiment.title}
                  href="/experiments"
                  className={`group relative flex min-h-[20rem] flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.045] p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20 hover:bg-[var(--color-subtle)]/[0.075] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93c08a] sm:p-7 ${experiment.span} ${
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
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full font-editorial-mono text-[10px] font-bold text-[#0b0f08] ${experiment.accentBg}`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="relative mt-auto pt-10">
                    <h3 className="max-w-md font-editorial-serif text-2xl font-bold leading-tight text-white transition-colors group-hover:text-[var(--color-teal-bright)] sm:text-3xl">
                      {experiment.title}
                    </h3>
                    <p className="mt-3 max-w-lg font-editorial-mono text-[11px] leading-relaxed text-stone-400 sm:text-xs">
                      {experiment.description}
                    </p>

                    <div className="mt-6 flex items-center justify-end gap-3 border-t border-white/10 pt-4">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-stone-300 transition-all duration-300 group-hover:border-[#93c08a]/60 group-hover:bg-[#93c08a]/10 group-hover:text-[var(--color-teal-bright)]">
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-5 font-editorial-mono text-[10px] uppercase tracking-[0.22em] text-stone-500 sm:flex-row sm:items-center sm:justify-between">
              <span>{isFr ? "Laboratoire interactif · composants testés en production" : "Interactive lab · components tested in production"}</span>
              <span className="text-[var(--color-teal-bright)]">{isFr ? "● système en ligne" : "● system online"}</span>
            </div>
          </div>
        </section>
        </ScrollReveal>
        {/* END: ExperimentsLabSection */}

        {/* BEGIN: CallToActionSection */}
        <ScrollReveal>
        <section
          className="relative overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-canvas)] py-20 sm:py-28 lg:py-36"
          id="contact"
        >
          <WaveBackdrop fill="#2f6b45" opacity={0.055} />
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
            <h2 className="font-editorial-serif text-4xl sm:text-6xl lg:text-8xl text-[var(--color-ink)] tracking-tight mb-3 sm:mb-4 font-normal">
              {t.contact.title}
            </h2>
            <p className="font-editorial-mono text-xs sm:text-sm uppercase tracking-widest text-[var(--color-ink-muted)] mb-6 sm:mb-8 max-w-xl mx-auto">
              {t.contact.badge}
            </p>
            <p className="font-editorial-serif italic text-xl sm:text-3xl text-[var(--color-ink-muted)] max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed">
              {t.contact.lead}
            </p>

            {/* CTA Buttons Group */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto">
              <Link
                className="btn-primary w-full sm:w-auto"
                href="/talk"
              >
                <span>{t.contact.introBtn}</span>
                <span>→</span>
              </Link>
              <Link
                className="btn-secondary w-full sm:w-auto"
                href="/capabilities"
              >
                {t.contact.cvBtn}
              </Link>
            </div>

            <div className="mt-8 sm:mt-10 flex items-center justify-center gap-2 text-xs font-editorial-mono text-[var(--color-ink-muted)]">
              <span className="w-2 h-2 rounded-full bg-[#93c08a] animate-pulse" />
              <span>{t.contact.responseTime}</span>
            </div>
          </div>
        </section>
        </ScrollReveal>
        {/* END: CallToActionSection */}
      </main>

      <Footer />
    </div>
  );
}
