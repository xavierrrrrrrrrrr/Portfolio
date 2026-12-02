"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";
import { getProjects } from "../../data/projects";
import Header from "../components/Header";
import Footer from "../components/Footer";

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
    <div className="bg-[#f5f1e8] text-[#1f2119] font-editorial-mono antialiased selection:bg-[#2f6b45] selection:text-white min-h-screen flex flex-col justify-between">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 sm:py-16 w-full">
        {/* Breadcrumb */}
        <div className="mb-6 sm:mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#716d5e] hover:text-[#1f2119] transition-colors"
          >
            <span>←</span>
            <span>{isFr ? "Retour à l'accueil" : "Back to Home"}</span>
          </Link>
        </div>

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-6">
          <div>
            <span className="text-xs font-editorial-mono uppercase tracking-widest text-[#c0802c] font-bold block mb-2">
              {isFr ? "Catalogue & Réalisations" : "Archive & Case Studies"}
            </span>
            <h1 className="font-editorial-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#1f2119] mb-2 sm:mb-3">
              {isFr ? "Projets sélectionnés." : "Selected Work."}
            </h1>
            <p className="font-editorial-serif italic text-xl sm:text-2xl text-[#585a49] max-w-2xl leading-relaxed">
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
                    : "bg-white border-[#ddd4c0] text-[#585a49] hover:border-[#c5bca7] hover:text-[#1f2119]"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="space-y-8 sm:space-y-12">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white border border-[#ddd4c0] rounded-2xl p-5 sm:p-8 lg:p-10 shadow-2xs hover:border-[#c5bca7] transition-all"
            >
              {/* Card Top Metadata */}
              <div className="flex flex-wrap justify-between items-center pb-4 sm:pb-6 mb-4 sm:mb-6 border-b border-[#ddd4c0] text-xs font-editorial-mono gap-3">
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
                      <span className="text-[#716d5e] hidden sm:inline">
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
                      className="bg-[#2f6b45] hover:bg-[#27573a] text-white px-2.5 sm:px-3 py-1 rounded-md text-[10px] sm:text-[11px] font-bold uppercase flex items-center gap-1.5 transition-colors"
                    >
                      <span>{project.status}</span>
                      <span>↗</span>
                    </a>
                  ) : (
                    <span className="bg-[#ece7da] text-[#1f2119] border border-[#ddd4c0] px-2.5 sm:px-3 py-1 rounded-md text-[10px] sm:text-[11px] font-bold uppercase">
                      {project.status}
                    </span>
                  )}
                  {project.year && (
                    <span className="text-[#716d5e] border border-[#ddd4c0] px-2 py-0.5 sm:py-1 rounded-md text-[10px] sm:text-[11px]">
                      {project.year}
                    </span>
                  )}
                </div>
              </div>

              {/* Project image */}
              {project.image && (
                <div className="relative rounded-xl overflow-hidden border border-[#ddd4c0] mb-4 sm:mb-6 aspect-[16/9] max-h-[320px] w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={project.fullTitle}
                    className="absolute inset-0 w-full h-full object-cover blur-md scale-105"
                  />
                </div>
              )}

              {/* Main Info */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
                <div className="lg:col-span-8 space-y-4">
                  <h2 className="font-editorial-serif text-2xl sm:text-4xl font-bold text-[#1f2119]">
                    {project.fullTitle}
                  </h2>
                  <p className="font-editorial-mono text-xs sm:text-sm text-[#585a49] leading-relaxed max-w-2xl">
                    {project.description}
                  </p>

                  {/* Quote block */}
                  <div className="bg-[#f5f1e8] p-3.5 sm:p-4 rounded-xl border border-[#ddd4c0] flex items-start gap-2.5 sm:gap-3">
                    <span className="text-xl sm:text-2xl text-[#1f2119] font-editorial-serif leading-none">“</span>
                    <p className="font-editorial-serif italic text-sm sm:text-lg text-[#1f2119]">
                      {project.quotePrefix}
                      <strong className="text-[#2f6b45] font-editorial-serif not-italic">
                        {project.quoteStrong}
                      </strong>
                      {project.quoteMiddle}
                      <em className="text-[#c0802c]">{project.quoteEm}</em>
                      {project.quoteSuffix}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="pt-2 flex flex-wrap gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-editorial-mono">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-[#ece7da] border border-[#ddd4c0] px-2.5 sm:px-3 py-1 rounded-md text-[#1f2119]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Specs & Action */}
                <div className="lg:col-span-4 bg-[#f5f1e8] rounded-xl p-4 sm:p-5 border border-[#ddd4c0] space-y-3 sm:space-y-4">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#716d5e] block mb-1">
                      {isFr ? "Architecture & Rôle" : "Architecture & Role"}
                    </span>
                    <p className="font-bold text-xs text-[#1f2119]">
                      {project.bannerSubtitle}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#716d5e] block mb-1">
                      {isFr ? "Pile technique" : "Tech Stack"}
                    </span>
                    <p className="text-xs text-[#585a49]">
                      {project.techHeader}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#716d5e] block mb-1">
                      {isFr ? "Déploiement" : "Deployment"}
                    </span>
                    <p className="text-xs font-mono font-bold text-[#1f2119] truncate">
                      {project.deployLabel}
                    </p>
                  </div>

                  <div className="pt-3 sm:pt-4 border-t border-[#ddd4c0]">
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-[#2f6b45] hover:bg-[#27573a] text-white font-editorial-mono uppercase text-xs tracking-wider py-3 rounded-lg font-bold transition-all shadow-xs flex items-center justify-center gap-1.5"
                      >
                        <span>{project.ctaLabel}</span>
                        <span>↗</span>
                      </a>
                    ) : (
                      <Link
                        href="/talk"
                        className="w-full border-2 border-[#1f2119] hover:bg-[#1f2119] hover:text-white text-[#1f2119] font-editorial-mono uppercase text-xs tracking-wider py-2.5 rounded-lg font-bold transition-all flex items-center justify-center gap-1 text-center"
                      >
                        {isFr ? "Discuter de ce type de projet" : "Inquire Similar Architecture"}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Card */}
        <div className="mt-12 sm:mt-16 bg-[#12160e] border border-[#363d2b] text-white rounded-2xl p-6 sm:p-12 text-center space-y-4">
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
              className="inline-flex items-center gap-2 bg-[#2f6b45] hover:bg-[#27573a] text-white font-editorial-mono uppercase text-xs tracking-wider px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl font-bold transition-all shadow-sm active:scale-95"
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
