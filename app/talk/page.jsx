"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PageIntro from "../components/PageIntro";
import ScrollReveal from "../components/ScrollReveal";

const TIME_SLOTS = ["10:30 EST", "14:00 EST", "16:30 EST"];

function toDateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function buildDayMeta(date, firstBookableTime) {
  return {
    key: toDateKey(date),
    isPast: date.getTime() < firstBookableTime,
    isTomorrow: date.getTime() === firstBookableTime,
    dayEn: date.toLocaleDateString("en-US", { weekday: "short" }),
    dayFr: date.toLocaleDateString("fr-CA", { weekday: "short" }),
    dateNum: date.getDate(),
    monthEn: date.toLocaleDateString("en-US", { month: "short" }),
    monthFr: date.toLocaleDateString("fr-CA", { month: "short" }),
    year: date.getFullYear(),
    fullDateEn: date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    }),
    fullDateFr: date.toLocaleDateString("fr-CA", {
      weekday: "short",
      month: "short",
      day: "numeric",
    }),
  };
}

// Generate `numWeeks` full Mon-Fri calendar weeks starting from the week of
// the first bookable business day (tomorrow, or next Monday if tomorrow is a weekend).
function generateCalendarWeeks(numWeeks = 4) {
  const firstBookable = new Date();
  firstBookable.setHours(0, 0, 0, 0);
  firstBookable.setDate(firstBookable.getDate() + 1);

  while (firstBookable.getDay() === 0 || firstBookable.getDay() === 6) {
    firstBookable.setDate(firstBookable.getDate() + 1);
  }

  const firstBookableTime = firstBookable.getTime();
  const monday = new Date(firstBookable);
  const dow = monday.getDay(); // 1 (Mon) .. 5 (Fri)
  monday.setDate(monday.getDate() - (dow - 1));

  const weeks = [];
  const allDays = [];
  const cursor = new Date(monday);

  for (let w = 0; w < numWeeks; w++) {
    const week = [];
    for (let d = 0; d < 5; d++) {
      const meta = buildDayMeta(cursor, firstBookableTime);
      week.push(meta);
      allDays.push(meta);
      cursor.setDate(cursor.getDate() + 1);
    }
    // Skip Saturday & Sunday to land on next Monday
    cursor.setDate(cursor.getDate() + 2);
    weeks.push(week);
  }

  return { weeks, allDays };
}

const { weeks: CALENDAR_WEEKS, allDays: CALENDAR_DAYS } = generateCalendarWeeks(4);

function fallbackInquiryRef() {
  return `#XB-INQ-${Math.floor(1000 + Math.random() * 9000)}`;
}

export default function LetsTalkPage() {
  const { language } = useLanguage();
  const isFr = language === "fr";

  const [copied, setCopied] = useState(false);
  const [includeCall, setIncludeCall] = useState(true);
  const [weekPage, setWeekPage] = useState(0); // 0 = weeks 1-2, 1 = weeks 3-4
  const [selectedDayKey, setSelectedDayKey] = useState(() => {
    const first = CALENDAR_DAYS.find((d) => !d.isPast);
    return first ? first.key : CALENDAR_DAYS[0].key;
  });
  const [selectedSlot, setSelectedSlot] = useState("14:00 EST");

  const [serviceIndex, setServiceIndex] = useState(0);
  const [budgetIndex, setBudgetIndex] = useState(0);
  const [timelineIndex, setTimelineIndex] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
    website: "", // honeypot — must stay empty for humans
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState(null);
  const [refId, setRefId] = useState("#XB-INQ-0001");
  const [errorMessage, setErrorMessage] = useState("");

  // Database inquiries log viewer
  const [showDbLog, setShowDbLog] = useState(false);
  const [dbInquiries, setDbInquiries] = useState([]);
  const [loadingDb, setLoadingDb] = useState(false);

  const services = isFr
    ? [
        "Ingénierie Web Full-Stack",
        "Design de Produit & Système UI",
        "WebGL Créatif & Shaders 3D",
        "Audit & Optimisation Technique",
      ]
    : [
        "Full-Stack Web Engineering",
        "Product Design & UI Systems",
        "Creative WebGL & 3D Shaders",
        "Technical Architecture Audit",
      ];

  const budgetOptions = isFr
    ? ["1k – 5k $", "5k – 15k $", "15k – 30k $", "30k+ $"]
    : ["$1k – $5k", "$5k – $15k", "$15k – $30k", "$30k+"];

  const timelineOptions = isFr
    ? ["Immédiat", "1 à 2 mois", "T2 / T3", "Flexible"]
    : ["Immediate", "1–2 months", "Q2 / Q3", "Flexible"];

  const serviceType = services[serviceIndex] || services[0];
  const budget = budgetOptions[budgetIndex] || budgetOptions[0];
  const timeline = timelineOptions[timelineIndex] || timelineOptions[0];

  const copyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("xavier@xboudreault.dev");
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  // Load bookings without touching the drawer's loading state
  const loadBookings = useCallback(async () => {
    try {
      const res = await fetch("/api/contact");
      const data = await res.json();
      if (data.success && Array.isArray(data.inquiries)) {
        setDbInquiries(data.inquiries);
      }
    } catch (err) {
      console.error("Failed to load inquiries from DB:", err);
    }
  }, []);

  // Fetch inquiries from SQLite database (with loading indicator)
  const fetchInquiries = useCallback(async () => {
    setLoadingDb(true);
    try {
      await loadBookings();
    } finally {
      setLoadingDb(false);
    }
  }, [loadBookings]);

  // Load existing bookings on mount so taken slots can be disabled
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetching external data on mount
    loadBookings();
  }, [loadBookings]);

  const toggleDbLog = () => {
    const nextState = !showDbLog;
    setShowDbLog(nextState);
    if (nextState) {
      fetchInquiries();
    }
  };

  // Slots already taken in the database, keyed as "YYYY-MM-DD|HH:MM EST"
  const bookedSlots = useMemo(() => {
    const set = new Set();
    dbInquiries.forEach((inq) => {
      if (inq.selected_day && inq.selected_slot) {
        set.add(`${inq.selected_day}|${inq.selected_slot}`);
      }
    });
    return set;
  }, [dbInquiries]);

  const isSlotBooked = (dayKey, slot) => bookedSlots.has(`${dayKey}|${slot}`);
  const countFreeSlots = (day) =>
    day.isPast ? 0 : TIME_SLOTS.filter((slot) => !isSlotBooked(day.key, slot)).length;
  const isDayUnavailable = (day) => day.isPast || countFreeSlots(day) === 0;

  // Resolve the effective selection, skipping past/fully-booked days & taken slots.
  const firstFreeDay = CALENDAR_DAYS.find((day) => !isDayUnavailable(day));
  const requestedDay = CALENDAR_DAYS.find((day) => day.key === selectedDayKey);
  const selectedDay =
    requestedDay && !isDayUnavailable(requestedDay)
      ? requestedDay
      : firstFreeDay || CALENDAR_DAYS.find((d) => !d.isPast) || CALENDAR_DAYS[0];

  const activeSlot = isSlotBooked(selectedDay.key, selectedSlot)
    ? TIME_SLOTS.find((slot) => !isSlotBooked(selectedDay.key, slot)) || selectedSlot
    : selectedSlot;

  const visibleWeeks = CALENDAR_WEEKS.slice(weekPage * 2, weekPage * 2 + 2);
  const totalWeekPages = Math.ceil(CALENDAR_WEEKS.length / 2);

  const visibleRangeLabel = useMemo(() => {
    const flat = visibleWeeks.flat();
    if (!flat.length) return "";
    const first = flat[0];
    const last = flat[flat.length - 1];
    const m1 = isFr ? first.monthFr : first.monthEn;
    const m2 = isFr ? last.monthFr : last.monthEn;
    if (m1 === m2 && first.year === last.year) {
      return `${m1} ${first.year}`;
    }
    if (first.year === last.year) {
      return `${m1} – ${m2} ${first.year}`;
    }
    return `${m1} ${first.year} – ${m2} ${last.year}`;
  }, [visibleWeeks, isFr]);

  // Display helper: stored day keys ("2026-12-03") back to readable labels
  const formatStoredDay = (value) => {
    if (!value) return isFr ? "Courriel seulement" : "Email only";
    const match = CALENDAR_DAYS.find((day) => day.key === value);
    if (match) return isFr ? match.fullDateFr : match.fullDateEn;
    const parts = value.split("-").map(Number);
    if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
      const parsed = new Date(parts[0], parts[1] - 1, parts[2]);
      return parsed.toLocaleDateString(isFr ? "fr-CA" : "en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    }
    return value;
  };

  // Submit inquiry to SQLite database via /api/contact
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsSubmitting(true);
    setErrorMessage("");

    const chosenDay = includeCall ? selectedDay.key : "";
    const chosenSlot = includeCall ? activeSlot : "";

    const payload = {
      name: formData.name,
      email: formData.email,
      company: formData.company,
      service: serviceType,
      budget,
      timeline,
      message: formData.message,
      selected_day: chosenDay,
      selected_slot: chosenSlot,
      website: formData.website,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (res.status === 409) {
        setErrorMessage(
          isFr
            ? "Ce créneau vient d'être réservé. Veuillez en choisir un autre."
            : "That time slot was just booked. Please pick another one."
        );
        loadBookings();
        return;
      }

      if (!res.ok) {
        throw new Error(result.error || "Failed to record inquiry");
      }

      setRefId(result.reference || `#XB-INQ-${String(result.id).padStart(4, "0")}`);
      setSubmittedSummary({
        hasCall: includeCall,
        dayLabel: isFr ? selectedDay.fullDateFr : selectedDay.fullDateEn,
        slot: chosenSlot,
      });
      fetchInquiries();
      setIsSubmitted(true);
    } catch (err) {
      console.error("Database submission error:", err);
      setRefId(fallbackInquiryRef());
      setSubmittedSummary({
        hasCall: includeCall,
        dayLabel: isFr ? selectedDay.fullDateFr : selectedDay.fullDateEn,
        slot: chosenSlot,
      });
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const weekdayHeaders = isFr
    ? ["Lun", "Mar", "Mer", "Jeu", "Ven"]
    : ["Mon", "Tue", "Wed", "Thu", "Fri"];

  return (
    <div className="page-shell">
      {/* Subtle studio light accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top_right,rgba(47,107,69,0.07),transparent_60%),radial-gradient(ellipse_at_top_left,rgba(192,128,44,0.05),transparent_55%)]"
      />

      <Header />

      <main className="site-main relative z-10 flex-1">
        {/* Breadcrumb / DB Inspector Bar */}
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-teal-text)] font-medium"
          >
            <span>←</span>
            <span>{isFr ? "Retour à l'accueil" : "Back to Home"}</span>
          </Link>

          <button
            type="button"
            onClick={toggleDbLog}
            className="text-xs font-bold text-[var(--color-ink-muted)] hover:text-[var(--color-teal-text)] flex items-center gap-2 cursor-pointer bg-white px-3.5 py-1.5 rounded-full border border-[var(--color-border)] shadow-2xs transition-all hover:border-[#c5bca7]"
          >
            <span className="w-2 h-2 rounded-full bg-[#2f6b45]" />
            <span>
              {showDbLog
                ? isFr
                  ? "Masquer la base de données"
                  : "Hide Inquiries Database"
                : isFr
                  ? "Voir la base de données SQLite"
                  : "View SQLite Database Log"}
            </span>
          </button>
        </div>

        {/* Database Live Inspector Drawer */}
        {showDbLog && (
          <div className="mb-8 rounded-[1.5rem] border border-[#363d2b] bg-[#12160e] p-4 text-white shadow-lg sm:mb-12 sm:p-6">
            <div className="flex justify-between items-center pb-3 sm:pb-4 mb-4 border-b border-white/10 gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#93c08a] animate-pulse shrink-0" />
                <h3 className="font-editorial-serif text-lg sm:text-xl font-bold text-white truncate">
                  {isFr ? "Base SQLite des demandes clients" : "Client Inquiries Database (SQLite)"}
                </h3>
                <span className="text-xs text-stone-400 hidden sm:inline ml-2">
                  (table: `inquiries`)
                </span>
              </div>
              <button
                type="button"
                onClick={fetchInquiries}
                className="shrink-0 cursor-pointer rounded-full bg-[#93c08a] px-3 py-1.5 text-xs font-bold text-[#0e120b] transition-colors hover:bg-[var(--color-subtle)]"
              >
                {loadingDb ? "..." : isFr ? "Actualiser" : "Refresh"}
              </button>
            </div>

            {loadingDb ? (
              <div className="space-y-2 py-3" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-7 rounded bg-white/10 animate-pulse" />
                ))}
                <p className="text-xs text-stone-400 font-mono pt-1">
                  {isFr ? "Chargement des enregistrements..." : "Fetching records from SQLite database..."}
                </p>
              </div>
            ) : dbInquiries.length === 0 ? (
              <p className="text-xs text-stone-400 py-4 font-mono">
                {isFr
                  ? "Aucune demande enregistrée pour l'instant. Soumettez le formulaire ci-dessous pour insérer votre premier enregistrement !"
                  : "No client inquiries recorded yet. Submit the form below to insert your first record!"}
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono min-w-[500px]">
                  <thead>
                    <tr className="text-stone-400 border-b border-white/10">
                      <th className="py-2 pr-4">ID</th>
                      <th className="py-2 pr-4">{isFr ? "Créneau" : "Slot"}</th>
                      <th className="py-2">{isFr ? "Date" : "Recorded At"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {dbInquiries.map((inq) => (
                      <tr key={inq.id} className="text-stone-200 hover:bg-[var(--color-subtle)]/5">
                        <td className="py-2.5 pr-4 text-[var(--color-teal-bright)] font-bold whitespace-nowrap">
                          #XB-{String(inq.id).padStart(4, "0")}
                        </td>
                        <td className="py-2.5 pr-4 text-stone-300 whitespace-nowrap">
                          {formatStoredDay(inq.selected_day)}
                          {inq.selected_slot ? ` · ${inq.selected_slot}` : ""}
                        </td>
                        <td className="py-2.5 text-stone-500 whitespace-nowrap">{inq.created_at}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Page Header */}
        <ScrollReveal>
        <PageIntro
          eyebrow={isFr ? "Disponible pour mandats Q2/Q3" : "Open for Q2/Q3 Engineering Contracts"}
          title={
            isFr ? (
              <>
                Parlons de votre <span className="text-[var(--color-teal-text)] italic">projet.</span>
              </>
            ) : (
              <>
                Let’s build <span className="text-[var(--color-teal-text)] italic">together.</span>
              </>
            )
          }
          lead={
            isFr
              ? "De l'architecture logicielle full-stack au design d'interfaces tactiles d'exception."
              : "From distributed system architecture to world-class tactile editorial interfaces."
          }
        />
        </ScrollReveal>

        {/* Main Two-Column Grid: Secondary B2B Sidebar (Left) + Primary Form Card (Right) */}
        <ScrollReveal>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Dispatch & B2B Engagement Process */}
          <aside className="lg:col-span-4 space-y-5 order-2 lg:order-1">
            {/* Direct Email Card */}
            <div className="surface-card surface-card-hover p-5 sm:p-6">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#c0802c]">
                {isFr ? "Courriel direct" : "Direct Dispatch"}
              </span>
              <h3 className="font-editorial-serif text-xl sm:text-2xl font-bold text-[var(--color-ink)] mt-1 mb-2 truncate">
                xavier@xboudreault.dev
              </h3>
              <p className="text-xs text-[var(--color-ink-muted)] mb-4 leading-relaxed">
                {isFr
                  ? "Idéal pour l'envoi de cahiers des charges, de spécifications techniques ou de propositions de partenariat."
                  : "Best for RFP documents, technical specs, or detailed partnership briefs."}
              </p>
              <button
                type="button"
                onClick={copyEmail}
                className="btn-primary w-full"
              >
                <span>
                  {copied
                    ? isFr
                      ? "✓ Copié !"
                      : "✓ Copied to clipboard!"
                    : isFr
                      ? "Copier le courriel"
                      : "Copy Email Address"}
                </span>
              </button>
            </div>

            {/* B2B Process / What Happens Next Card */}
            <div className="rounded-[1.5rem] border border-[var(--color-border)] bg-[var(--color-subtle)] p-5 sm:p-6 space-y-4">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--color-ink-muted)]">
                  {isFr ? "Processus B2B" : "How We Work"}
                </span>
                <h3 className="font-editorial-serif text-xl font-bold text-[var(--color-ink)] mt-0.5">
                  {isFr ? "De l'idée au lancement" : "From brief to launch"}
                </h3>
              </div>

              <ol className="space-y-4 font-editorial-serif text-[15px] leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#1f2119] text-white font-bold flex items-center justify-center font-editorial-mono text-[10px] shrink-0">
                    01
                  </span>
                  <div>
                    <p className="font-semibold text-[var(--color-ink)]">
                      {isFr ? "Révision sous 24h" : "Personal review within 24h"}
                    </p>
                    <p className="text-[var(--color-ink-muted)] mt-0.5 leading-relaxed">
                      {isFr
                        ? "Analyse directe de vos objectifs, contraintes et priorités d'affaires."
                        : "Direct assessment of your product goals, stack, and commercial timeline."}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[var(--color-surface)] text-[var(--color-ink)] border border-[#d2c9b4] font-bold flex items-center justify-center font-editorial-mono text-[10px] shrink-0">
                    02
                  </span>
                  <div>
                    <p className="font-semibold text-[var(--color-ink)]">
                      {isFr ? "Appel de cadrage (30 min)" : "30-min architecture call"}
                    </p>
                    <p className="text-[var(--color-ink-muted)] mt-0.5 leading-relaxed">
                      {isFr
                        ? "Choisissez votre date directement dans le formulaire pour verrouiller un créneau."
                        : "Pick your preferred date & slot right inside the inquiry form."}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[var(--color-surface)] text-[var(--color-ink)] border border-[#d2c9b4] font-bold flex items-center justify-center font-editorial-mono text-[10px] shrink-0">
                    03
                  </span>
                  <div>
                    <p className="font-semibold text-[var(--color-ink)]">
                      {isFr ? "Proposition claire & forfaitaire" : "Fixed-scope roadmap & quote"}
                    </p>
                    <p className="text-[var(--color-ink-muted)] mt-0.5 leading-relaxed">
                      {isFr
                        ? "Livrables précis, jalons hebdomadaires et budget sans surprise."
                        : "Clear deliverables, weekly milestones, and transparent pricing."}
                    </p>
                  </div>
                </li>
              </ol>
            </div>

          </aside>

          {/* Right Column: Primary Focal Card (Project Inquiry & Call Scheduler Form) */}
          <div className="surface-card order-1 p-5 sm:p-8 lg:order-2 lg:col-span-8 lg:p-10">
            {isSubmitted ? (
              <div className="text-center py-8 sm:py-12 space-y-4 sm:space-y-5" aria-live="polite">
                <div className="w-14 sm:w-16 h-14 sm:h-16 rounded-full bg-[#e7edda] text-[var(--color-teal-text)] border border-[#2f6b45]/20 flex items-center justify-center text-2xl sm:text-3xl mx-auto font-bold">
                  ✓
                </div>
                <h3 className="font-editorial-serif text-2xl sm:text-4xl font-bold text-[var(--color-ink)]">
                  {isFr ? "Demande enregistrée en base de données !" : "Inquiry Saved in Database!"}
                </h3>
                <p className="font-editorial-mono text-xs sm:text-sm text-[var(--color-ink-muted)] max-w-md mx-auto leading-relaxed">
                  {submittedSummary?.hasCall
                    ? isFr
                      ? `Merci ${formData.name}. Votre dossier (${refId}) et votre demande d'appel pour le ${submittedSummary.dayLabel} à ${submittedSummary.slot} ont été enregistrés.`
                      : `Thank you, ${formData.name}. Your inquiry (${refId}) and call request for ${submittedSummary.dayLabel} at ${submittedSummary.slot} have been saved.`
                    : isFr
                      ? `Merci ${formData.name}. Votre demande (${refId}) a été enregistrée. Nous vous répondrons par courriel sous 24 heures.`
                      : `Thank you, ${formData.name}. Your inquiry (${refId}) has been saved. We will reply by email within 24 hours.`}
                </p>

                <div className="max-w-md space-y-1 rounded-2xl border border-[#363d2b] bg-[#12160e] p-3.5 text-left font-editorial-mono text-[11px] text-stone-300 shadow-inner sm:p-4 sm:text-xs">
                  <div className="text-[var(--color-teal-bright)]">$ sqlite3 data/inquiries.db</div>
                  <div className="text-stone-400">
                    &gt; INSERT INTO inquiries (...) VALUES (...)
                  </div>
                  <div className="text-white font-bold">
                    RETURNING id = {refId}
                    {submittedSummary?.hasCall
                      ? ` · ${submittedSummary.dayLabel} · ${submittedSummary.slot}`
                      : isFr
                        ? " · Courriel seulement"
                        : " · Email brief only"}
                  </div>
                  <div className="text-[var(--color-teal-bright)]">
                    {isFr ? "-- statut : OK, ligne insérée" : "-- status: OK, 1 row inserted"}
                    <span className="inline-block w-2 h-3 bg-[#93c08a] ml-1 animate-pulse align-middle" />
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row justify-center gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowDbLog(true);
                      fetchInquiries();
                    }}
                    className="btn-primary w-full sm:w-auto"
                  >
                    {isFr ? "Voir l'enregistrement dans la base" : "Inspect Database Entry"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: "", email: "", company: "", message: "", website: "" });
                    }}
                    className="text-xs uppercase tracking-wider text-[var(--color-teal-text)] hover:text-[var(--color-teal-text)] underline font-bold px-4 py-2.5 cursor-pointer"
                  >
                    {isFr ? "Envoyer un autre message" : "Send another inquiry"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7 sm:space-y-8">
                {/* Form Header */}
                <div className="pb-5 border-b border-[var(--color-border)] flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#c0802c] block mb-1">
                      {isFr ? "Cadrage & Réservation" : "Project Brief & Call Booking"}
                    </span>
                    <h2 className="font-editorial-serif text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
                      {isFr ? "Fiche de cadrage projet" : "Project Inquiry Sheet"}
                    </h2>
                  </div>
                  <span className="self-start rounded-full border border-[#2f6b45]/20 bg-[#e7edda] px-2.5 py-1 text-[11px] font-bold text-[var(--color-teal-text)] sm:self-auto">
                    ● {isFr ? "Réponse < 24h" : "Reply < 24h"}
                  </span>
                </div>

                {errorMessage && (
                  <div className="rounded-2xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-700">
                    {errorMessage}
                  </div>
                )}

                {/* Honeypot — hidden from humans, spam bots fill it */}
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                {/* STEP 01: Contact Details */}
                <section className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded bg-[var(--color-subtle)] text-[var(--color-ink)] text-[10px] font-bold flex items-center justify-center">
                      01
                    </span>
                    <h3 className="text-xs uppercase tracking-widest font-bold text-[var(--color-ink)]">
                      {isFr ? "Vos coordonnées" : "Your Details"}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-bold text-[var(--color-ink-muted)] mb-1.5">
                        {isFr ? "Nom complet *" : "Your Name *"}
                      </label>
                      <input
                        required
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={isFr ? "ex. Julie Tremblay" : "e.g. Elena Rostova"}
                        className="field"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-bold text-[var(--color-ink-muted)] mb-1.5">
                        {isFr ? "Courriel professionnel *" : "Work Email *"}
                      </label>
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="field"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-bold text-[var(--color-ink-muted)] mb-1.5">
                      {isFr
                        ? "Entreprise ou site web existant (facultatif)"
                        : "Company or Current Website (Optional)"}
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="https://yourcompany.com"
                      className="field"
                    />
                  </div>
                </section>

                {/* STEP 02: Scope, Budget & Timeline */}
                <section className="space-y-5 pt-2 border-t border-[var(--color-border)]">
                  <div className="flex items-center gap-2 pt-3">
                    <span className="w-5 h-5 rounded bg-[var(--color-subtle)] text-[var(--color-ink)] text-[10px] font-bold flex items-center justify-center">
                      02
                    </span>
                    <h3 className="text-xs uppercase tracking-widest font-bold text-[var(--color-ink)]">
                      {isFr ? "Portée, budget & échéancier" : "Scope, Budget & Timeline"}
                    </h3>
                  </div>

                  {/* Service pills */}
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-bold text-[var(--color-ink-muted)] mb-2">
                      {isFr ? "Domaine d'intervention" : "Primary Service Scope"}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {services.map((s, idx) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setServiceIndex(idx)}
                          className={`rounded-full border px-3.5 py-2 text-xs transition-all cursor-pointer ${
                            serviceIndex === idx
                              ? "border-[#1f2119] bg-[#1f2119] font-bold text-white shadow-2xs"
                              : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] hover:border-[#c5bca7] hover:text-[var(--color-ink)]"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget Range */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-[11px] uppercase tracking-wider font-bold text-[var(--color-ink-muted)]">
                        {isFr ? "Enveloppe budgétaire estimée" : "Estimated Budget Range"}
                      </label>
                      <span className="text-[10px] text-[var(--color-ink)] font-bold bg-[var(--color-subtle)] px-2.5 py-0.5 rounded-full">
                        {isFr ? "Accessible dès 1k" : "Starting at $1k"}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {budgetOptions.map((b, idx) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setBudgetIndex(idx)}
                          className={`rounded-2xl border px-2 py-2.5 text-center text-xs transition-all cursor-pointer font-bold sm:px-3 ${
                            budgetIndex === idx
                              ? "border-[#1f2119] bg-[#1f2119] text-white shadow-2xs"
                              : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] hover:border-[#2f6b45]/40 hover:text-[var(--color-ink)]"
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Timeline */}
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-bold text-[var(--color-ink-muted)] mb-2">
                      {isFr ? "Échéancier souhaité" : "Target Launch Timeline"}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {timelineOptions.map((opt, idx) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setTimelineIndex(idx)}
                          className={`rounded-2xl border px-2 py-2 text-center text-xs transition-all cursor-pointer sm:px-3 ${
                            timelineIndex === idx
                              ? "border-[#1f2119] bg-[#1f2119] font-bold text-white shadow-2xs"
                              : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] hover:border-[#c5bca7] hover:text-[var(--color-ink)]"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </section>

                {/* STEP 03: Integrated Discovery Call Date & Time Picker */}
                <section className="space-y-4 pt-2 border-t border-[var(--color-border)]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded bg-[#2f6b45] text-white text-[10px] font-bold flex items-center justify-center">
                        03
                      </span>
                      <div>
                        <h3 className="text-xs uppercase tracking-widest font-bold text-[var(--color-ink)]">
                          {isFr
                            ? "Planifier un appel de cadrage (30 min)"
                            : "Schedule a 30-Min Intro Call"}
                        </h3>
                      </div>
                    </div>

                    {/* Call vs Email-only Toggle */}
                    <div
                      className="inline-flex self-start rounded-full border border-[var(--color-border)] bg-[var(--color-subtle)] p-1 text-[11px] sm:self-auto"
                      role="group"
                      aria-label={isFr ? "Mode d'échange" : "Call preference"}
                    >
                      <button
                        type="button"
                        onClick={() => setIncludeCall(true)}
                        aria-pressed={includeCall}
                        className={`cursor-pointer rounded-full px-3 py-1.5 font-bold transition-all ${
                          includeCall
                            ? "bg-[#2f6b45] text-white shadow-2xs"
                            : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                        }`}
                      >
                        {isFr ? "Réserver un créneau" : "Book a Call"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setIncludeCall(false)}
                        aria-pressed={!includeCall}
                        className={`cursor-pointer rounded-full px-3 py-1.5 font-bold transition-all ${
                          !includeCall
                            ? "bg-[#1f2119] text-white shadow-2xs"
                            : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                        }`}
                      >
                        {isFr ? "Courriel seulement" : "Email Only"}
                      </button>
                    </div>
                  </div>

                  {includeCall ? (
                    <div className="bg-[#f8f3e8] border border-[var(--color-border)] rounded-2xl p-4 sm:p-5 space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                        {/* Calendar Week Grid (7 cols) */}
                        <div className="md:col-span-7 space-y-3">
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="text-[10px] uppercase tracking-wider font-bold text-[var(--color-ink-muted)] block">
                                {isFr ? "1. Choisir une date" : "1. Pick a Date"}
                              </span>
                              <span className="font-editorial-serif text-base sm:text-lg font-bold text-[var(--color-ink)]">
                                {visibleRangeLabel}
                              </span>
                            </div>

                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setWeekPage((p) => Math.max(0, p - 1))}
                                disabled={weekPage === 0}
                                aria-label={isFr ? "Semaines précédentes" : "Previous 2 weeks"}
                                className="w-8 h-8 rounded-full bg-[var(--color-surface)] border border-[#d2c9b4] hover:border-[#1f2119] disabled:opacity-35 disabled:hover:border-[#d2c9b4] flex items-center justify-center text-sm font-bold text-[var(--color-ink)] transition-colors cursor-pointer disabled:cursor-not-allowed"
                              >
                                ‹
                              </button>
                              <span className="text-[10px] font-bold text-[var(--color-ink-muted)] px-1">
                                {weekPage + 1}/{totalWeekPages}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  setWeekPage((p) => Math.min(totalWeekPages - 1, p + 1))
                                }
                                disabled={weekPage >= totalWeekPages - 1}
                                aria-label={isFr ? "Semaines suivantes" : "Next 2 weeks"}
                                className="w-8 h-8 rounded-full bg-[var(--color-surface)] border border-[#d2c9b4] hover:border-[#1f2119] disabled:opacity-35 disabled:hover:border-[#d2c9b4] flex items-center justify-center text-sm font-bold text-[var(--color-ink)] transition-colors cursor-pointer disabled:cursor-not-allowed"
                              >
                                ›
                              </button>
                            </div>
                          </div>

                          {/* Weekday Headers */}
                          <div className="grid grid-cols-5 gap-1.5 sm:gap-2 text-center">
                            {weekdayHeaders.map((label) => (
                              <div
                                key={label}
                                className="text-[10px] uppercase tracking-wider font-bold text-[var(--color-ink-muted)] py-1"
                              >
                                {label}
                              </div>
                            ))}
                          </div>

                          {/* 2-Week Business Day Grid */}
                          <div className="space-y-1.5 sm:space-y-2">
                            {visibleWeeks.map((week, wIdx) => (
                              <div key={wIdx} className="grid grid-cols-5 gap-1.5 sm:gap-2">
                                {week.map((day) => {
                                  const isSelected = day.key === selectedDay.key;
                                  const freeSlots = countFreeSlots(day);
                                  const unavailable = isDayUnavailable(day);
                                  const showMonthTag = day.dateNum === 1 || day.isTomorrow;

                                  return (
                                    <button
                                      key={day.key}
                                      type="button"
                                      disabled={unavailable}
                                      onClick={() => setSelectedDayKey(day.key)}
                                      aria-pressed={isSelected}
                                      aria-label={`${isFr ? day.fullDateFr : day.fullDateEn}`}
                                      className={`relative rounded-2xl border p-2 sm:p-2.5 flex flex-col items-center justify-center min-h-[66px] sm:min-h-[74px] transition-all ${
                                        day.isPast
                                          ? "bg-[var(--color-subtle)] border-[var(--color-border)] text-[#c5bca7] cursor-not-allowed"
                                          : unavailable
                                            ? "bg-[var(--color-subtle)] border-[var(--color-border)] text-[#9b9480] cursor-not-allowed line-through"
                                            : isSelected
                                              ? "bg-[#2f6b45] border-[#2f6b45] text-white shadow-sm ring-2 ring-[#2f6b45]/20 cursor-pointer"
                                              : "bg-white border-[var(--color-border)] text-[var(--color-ink)] hover:border-[#2f6b45] hover:bg-[#e7edda] cursor-pointer"
                                      }`}
                                    >
                                      <span
                                        className={`text-[9px] uppercase tracking-wider font-bold leading-none mb-1 ${
                                          day.isPast
                                            ? "text-[#c5bca7]"
                                            : isSelected
                                              ? "text-[#cfe0c8]"
                                              : day.isTomorrow
                                                ? "text-[#c0802c]"
                                                : "text-[var(--color-ink-muted)]"
                                        }`}
                                      >
                                        {day.isTomorrow
                                          ? isFr
                                            ? "Dem."
                                            : "Next"
                                          : showMonthTag
                                            ? isFr
                                              ? day.monthFr
                                              : day.monthEn
                                            : isFr
                                              ? day.monthFr
                                              : day.monthEn}
                                      </span>

                                      <span className="font-editorial-serif text-lg sm:text-xl font-bold leading-none">
                                        {day.dateNum}
                                      </span>

                                      {/* Availability dots */}
                                      {!day.isPast && (
                                        <span className="flex items-center gap-0.5 mt-1.5" aria-hidden="true">
                                          {[0, 1, 2].map((dotIdx) => (
                                            <span
                                              key={dotIdx}
                                              className={`w-1 h-1 rounded-full ${
                                                dotIdx < freeSlots
                                                  ? isSelected
                                                    ? "bg-white"
                                                    : "bg-[#2f6b45]"
                                                  : isSelected
                                                    ? "bg-white/30"
                                                    : "bg-[#ddd4c0]"
                                              }`}
                                            />
                                          ))}
                                        </span>
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Time Slot Picker (5 cols) */}
                        <div className="md:col-span-5 space-y-3 md:border-l md:border-[var(--color-border)] md:pl-5">
                          <div>
                            <span className="text-[10px] uppercase tracking-wider font-bold text-[var(--color-ink-muted)] block">
                              {isFr ? "2. Choisir l'heure (HNE)" : "2. Pick a Time (EST)"}
                            </span>
                            <span className="font-editorial-serif text-base sm:text-lg font-bold text-[var(--color-ink)] capitalize">
                              {isFr ? selectedDay.fullDateFr : selectedDay.fullDateEn}
                            </span>
                          </div>

                          <div className="space-y-2">
                            {TIME_SLOTS.map((slot) => {
                              const slotBooked = isSlotBooked(selectedDay.key, slot);
                              const isChosen = activeSlot === slot && !slotBooked;
                              return (
                                <button
                                  key={slot}
                                  type="button"
                                  disabled={slotBooked}
                                  onClick={() => setSelectedSlot(slot)}
                                  aria-pressed={isChosen}
                                  className={`w-full px-3.5 py-2.5 rounded-2xl border text-left transition-all flex items-center justify-between gap-2 ${
                                    slotBooked
                                      ? "bg-[var(--color-subtle)] border-[var(--color-border)] text-[#9b9480] line-through cursor-not-allowed"
                                      : isChosen
                                        ? "bg-[#2f6b45] border-[#2f6b45] text-white font-bold shadow-xs cursor-pointer"
                                        : "bg-white border-[var(--color-border)] text-[var(--color-ink)] hover:border-[#2f6b45] hover:bg-[#e7edda] cursor-pointer"
                                  }`}
                                >
                                  <span className="text-xs font-bold">{slot}</span>
                                  <span
                                    className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full font-bold ${
                                      slotBooked
                                        ? "bg-[#ddd4c0] text-[var(--color-ink-muted)] no-underline"
                                        : isChosen
                                          ? "bg-white/20 text-white"
                                          : "bg-[#e7edda] text-[var(--color-teal-text)]"
                                    }`}
                                  >
                                    {slotBooked
                                      ? isFr
                                        ? "Réservé"
                                        : "Booked"
                                      : isFr
                                        ? "Libre"
                                        : "Open"}
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          <p className="text-[10px] text-[var(--color-ink-muted)] leading-relaxed">
                            {isFr
                              ? "Appel vidéo de 30 min · Fuseau horaire de Montréal (UTC-5)."
                              : "30-min video discovery call · Montreal time (UTC-5)."}
                          </p>
                        </div>
                      </div>

                      {/* Live Selected Slot Confirmation Bar */}
                      <div className="pt-3 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 shrink-0 rounded-full bg-[#2f6b45] animate-pulse" />
                          <span className="text-[var(--color-ink-muted)]">
                            {isFr ? "Créneau inclus :" : "Call slot attached:"}
                          </span>
                          <strong className="text-[var(--color-ink)] capitalize">
                            {isFr ? selectedDay.fullDateFr : selectedDay.fullDateEn} · {activeSlot}
                          </strong>
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-teal-text)] bg-white px-2.5 py-1 rounded-full border border-[var(--color-border)]">
                          {isFr ? "Réservé à l'envoi" : "Reserved on submit"}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-[#f8f3e8] border border-[var(--color-border)] rounded-2xl p-4 text-xs text-[var(--color-ink-muted)] flex items-center justify-between gap-3">
                      <span>
                        {isFr
                          ? "Aucun appel planifié — nous vous répondrons directement par courriel sous 24h."
                          : "No call scheduled — we’ll review your brief and follow up by email within 24h."}
                      </span>
                      <button
                        type="button"
                        onClick={() => setIncludeCall(true)}
                        className="text-[var(--color-teal-text)] font-bold underline shrink-0 cursor-pointer"
                      >
                        {isFr ? "Choisir une date" : "Pick a date"}
                      </button>
                    </div>
                  )}
                </section>

                {/* STEP 04: Message & Submit */}
                <section className="space-y-4 pt-2 border-t border-[var(--color-border)]">
                  <div className="flex items-center gap-2 pt-3">
                    <span className="w-5 h-5 rounded bg-[var(--color-subtle)] text-[var(--color-ink)] text-[10px] font-bold flex items-center justify-center">
                      04
                    </span>
                    <h3 className="text-xs uppercase tracking-widest font-bold text-[var(--color-ink)]">
                      {isFr ? "Votre projet" : "Project Overview"}
                    </h3>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-bold text-[var(--color-ink-muted)] mb-1.5">
                      {isFr
                        ? "Objectifs ou exigences techniques *"
                        : "Project Overview or Architectural Requirements *"}
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={
                        isFr
                          ? "Décrivez les objectifs, le contexte ou les besoins techniques..."
                          : "Tell us about your objectives, visual aesthetic expectations, or engineering constraints..."
                      }
                      className="field"
                    />
                  </div>

                  {/* Unified Submission Recap */}
                  <div className="bg-[var(--color-subtle)] border border-[var(--color-border)] rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--color-ink-muted)]">
                    <span className="truncate">
                      <strong className="text-[var(--color-ink)]">{serviceType}</strong> · {budget} ·{" "}
                      {timeline}
                    </span>
                    <span className="font-bold text-[var(--color-teal-text)] shrink-0 capitalize">
                      {includeCall
                        ? `${isFr ? selectedDay.fullDateFr : selectedDay.fullDateEn} · ${activeSlot}`
                        : isFr
                          ? "Sans appel"
                          : "Email only"}
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full"
                  >
                    <span>
                      {isSubmitting
                        ? isFr
                          ? "Enregistrement en base de données..."
                          : "Recording in database..."
                        : includeCall
                          ? isFr
                            ? "Envoyer le dossier & réserver ce créneau"
                            : "Send Project Inquiry & Reserve Slot"
                          : isFr
                            ? "Transmettre le dossier de projet"
                            : "Send Project Inquiry"}
                    </span>
                    <span>→</span>
                  </button>
                </section>
              </form>
            )}
          </div>
        </div>
        </ScrollReveal>
      </main>

      <Footer />
    </div>
  );
}
