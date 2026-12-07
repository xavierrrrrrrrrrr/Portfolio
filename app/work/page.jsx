"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";
import { getProjects } from "../../data/projects";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { WaveLine } from "../components/WaveShape";
import ScrollReveal from "../components/ScrollReveal";

export default function WorkPage() {
  const { language, t } = useLanguage();
  const isFr = language === "fr";
  const [filter, setFilter] = useState("all");

  const projects = getProjects(language);

  const categories = [
    { key: "all", label: isFr ? "Tous les projets" : "All Projects" },
    { key: "production", label: isFr ? "En Production" : "Production" },
    { key: "creative", label: isFr ? "WebGL & 3D" : "Creative WebGL" },
    { key: "system", label: isFr ? "Systèmes de Design" : "Design Systems" },
  ];

  const filteredProjects = projects.filter((p) => {
    if (filter === "all") return true;
    if (filter === "production")
      return p.status.toLowerCase().includes("production") || p.status.toLowerCase().includes("live");
    if (filter === "creative")
      return p.tags.some((tag) => tag.toLowerCase().includes("three") || tag.toLowerCase().includes("glsl") || tag.toLowerCase().includes("webgl"));
    if (filter === "system")
      return p.tags.some((tag) => tag.toLowerCase().includes("design token") || tag.toLowerCase().includes("jetons"));
    return true;
  });

  return (
    <div className="page-shell">
      <Header />

      <main className="site-main flex-1">
        {/* Breadcrumb */}
        <div className="mb-6 sm:mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-teal-text)]"
          >
            <span>←</span>
            <span>{isFr ? "Retour à l'accueil" : "Back to Home"}</span>
          </Link>
        </div>

        {/* Page Header */}
        <WaveLine stroke="#2f6b45" opacity={0.26} className="mb-6 h-9 w-full sm:h-11" />
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-6">
          <div className="max-w-3xl">
            <div className="site-eyebrow mb-5">
              {isFr ? "Catalogue & Réalisations" : "Archive & Case Studies"}
            </div>
            <h1 className="site-title">
              {isFr ? "Projets sélectionnés." : "Selected Work."}
            </h1>
            <p className="site-lede">
              {isFr
                ? "Plateformes d'ingénierie complètes, médias interactifs et systèmes de design éditoriaux."
                : "Full-scale engineering platforms, interactive media, and tactile editorial design systems."}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setFilter(c.key)}
                className={`text-xs px-3.5 sm:px-4 py-2 rounded-full border transition-all cursor-pointer font-bold ${
                  filter === c.key
                    ? "bg-[#1f2119] text-white border-[#1f2119] shadow-2xs"
                    : "border-[var(--color-border)] bg-[var(--color-surface)]/80 text-[var(--color-ink-muted)] hover:border-[#c5bca7] hover:text-[var(--color-ink)]"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="space-y-8 sm:space-y-12">
          {filteredProjects.map((project, idx) => (
            <ScrollReveal
              key={project.id}
              delay={idx * 90}
              className="surface-card surface-card-hover p-5 sm:p-8 lg:p-10"
            >
              {/* Card Top Metadata */}
              <div className="flex flex-wrap justify-between items-center pb-4 sm:pb-6 mb-4 sm:mb-6 border-b border-[var(--color-border)] text-xs font-editorial-mono gap-3">
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="w-7 sm:w-8 h-7 sm:h-8 rounded-lg bg-[#1f2119] text-white flex items-center justify-center font-bold text-xs">
                    {project.id}
                  </span>
                  <span className="text-[#c0802c] font-bold uppercase tracking-wider text-[11px] sm:text-xs">
                    {project.category}
                  </span>
                  {project.clientType && (
                    <>
                      <span className="text-[#d2c9b4] hidden sm:inline">/</span>
                      <span className="text-[var(--color-ink-muted)] hidden sm:inline">
                        {project.clientType}
                      </span>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-[#2f6b45] px-3 py-1 font-editorial-mono text-[10px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#93c08a] hover:text-[#0e120b] sm:text-[11px]"
                    >
                      <span>{project.status}</span>
                      <span>↗</span>
                    </a>
                  ) : (
                    <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-subtle)] px-3 py-1 font-editorial-mono text-[10px] font-bold uppercase tracking-wider text-[var(--color-ink)] sm:text-[11px]">
                      {project.status}
                    </span>
                  )}
                  {project.year && (
                    <span className="rounded-full border border-[var(--color-border)] px-2.5 py-1 font-editorial-mono text-[10px] text-[var(--color-ink-muted)] sm:text-[11px]">
                      {project.year}
                    </span>
                  )}
                </div>
              </div>

              {/* Project image */}
              {project.image && (
                <div className="relative mb-4 aspect-[16/9] max-h-[320px] w-full overflow-hidden rounded-2xl border border-[var(--color-border)] sm:mb-6">
                  <Image
                    src={project.image}
                    alt={project.fullTitle}
                    fill
                    sizes="(min-width: 1024px) 70vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}

              {/* Main Info */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
                <div className="lg:col-span-8 space-y-4">
                  <h2 className="font-editorial-serif text-2xl sm:text-4xl font-bold text-[var(--color-ink)]">
                    {project.fullTitle}
                  </h2>
                  <p className="font-editorial-mono text-xs sm:text-sm text-[var(--color-ink-muted)] leading-relaxed max-w-2xl">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="pt-2 flex flex-wrap gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-editorial-mono">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--color-border)] bg-[var(--color-subtle)]/70 px-3 py-1 font-editorial-mono text-[11px] text-[var(--color-ink)] transition-colors hover:border-[#2f6b45]/50 hover:text-[var(--color-teal-text)] sm:text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Specs & Action */}
                <div className="space-y-3 rounded-2xl border border-[var(--color-border)] bg-[#f8f3e8] p-4 sm:space-y-4 sm:p-5 lg:col-span-4">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[var(--color-ink-muted)] block mb-1">
                      {isFr ? "Pile technique" : "Tech Stack"}
                    </span>
                    <p className="text-xs text-[var(--color-ink-muted)]">
                      {project.techHeader}
                    </p>
                  </div>
                  <div className="pt-3 sm:pt-4 border-t border-[var(--color-border)]">
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary w-full"
                      >
                        <span>{project.ctaLabel}</span>
                        <span>↗</span>
                      </a>
                    ) : (
                      <Link
                        href="/talk"
                        className="btn-secondary w-full"
                      >
                        {isFr ? "Discuter de ce type de projet" : "Inquire Similar Architecture"}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom CTA Card */}
        <div className="mt-12 rounded-[1.5rem] border border-[#363d2b] bg-[#12160e] p-6 text-center text-white sm:mt-16 sm:p-12 space-y-4">
          <h3 className="font-editorial-serif text-2xl sm:text-4xl md:text-5xl font-bold">
            {isFr ? "Prêt à lancer votre prochain produit ?" : "Ready to launch your next flagship?"}
          </h3>
          <p className="font-editorial-mono text-xs sm:text-sm text-stone-400 max-w-xl mx-auto">
            {isFr
              ? "Disponible pour des mandats de direction technique, d'architecture full-stack ou de prototypes créatifs."
              : "Available for principal engineering contracts, full-stack MVP architecture, or high-impact creative prototypes."}
          </p>
          <div className="pt-2 sm:pt-4">
            <Link
              href="/talk"
              className="btn-accent"
            >
              <span>{isFr ? "Démarrer une collaboration" : "Start a Conversation"}</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
