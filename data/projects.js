// Portfolio project catalog.
//
// Add a project here and it appears automatically on the home page
// showcase and the /work archive — no other file needs to change.
//
// IMPORTANT: keep `en` and `fr` arrays in the same order — index N in
// each array is the same project shown in each language.
//
// Required fields used by the UI:
//   id, category, title, bannerSubtitle, bannerQuote, techHeader,
//   status, spotlight, fullTitle, description, tags[],
//   quotePrefix, quoteStrong, quoteMiddle, quoteEm, quoteSuffix,
//   deployLabel, ctaLabel, clientType, year
// Optional: link (live URL — renders an external CTA when present)

export function getProjects(language) {
  return language === "fr" ? projectsFR : projectsEN;
}

export const projectsEN = [
  {
    id: "02",
    category: "Civil & Infrastructure",
    title: "Aménagement R.P.",
    bannerSubtitle: "Architecture & Interface by Xavier",
    bannerQuote:
      "“Heavy civil engineering precision meets high-performance web performance.”",
    techHeader: "Next.js App Router · JavaScript · Tailwind CSS · Vercel",
    status: "Live Production",
    spotlight: "PRODUCTION CLIENT · 2025",
    fullTitle:
      "Aménagement R.P. — Heavy Civil Engineering & Excavation Platform",
    description:
      "A flagship web platform engineered for an elite excavation and civil engineering leader in Outaouais and Petite-Nation. Features precision laser-grading showcases, bilingual localization, dynamic project portfolios, and high-conversion client inquiry pipelines.",
    tags: [
      "Next.js",
      "JavaScript",
      "Tailwind CSS",
      "Vercel Edge",
      "i18n Architecture",
      "SEO",
    ],
    quotePrefix: "Civil engineering demands absolute precision. ",
    quoteStrong: "Aménagement R.P.",
    quoteMiddle: " brings that same standard to the browser with ",
    quoteEm: "commanding industrial clarity",
    quoteSuffix: " and sub-millisecond execution.",
    deployLabel: "rocky-pouliot.vercel.app",
    ctaLabel: "Visit Live Platform ↗",
    link: "https://rocky-pouliot.vercel.app",
    logo: "/projects/rocky-pouliot-logo.png",
    image: "/projects/amenagement-rp.png",
    clientType: "Commercial Civil Engineering Firm",
    year: "2025",
  },
];

export const projectsFR = [
  {
    id: "02",
    category: "Génie civil & Travaux",
    title: "Aménagement R.P.",
    bannerSubtitle: "Architecture & Interface par Xavier",
    bannerQuote:
      "« La précision du génie civil lourd alliée à la performance web moderne. »",
    techHeader: "Next.js App Router · JavaScript · Tailwind CSS · Vercel",
    status: "Production en direct",
    spotlight: "CLIENT EN PRODUCTION · 2025",
    fullTitle:
      "Aménagement R.P. — Plateforme d'excavation & génie civil lourd",
    description:
      "Plateforme web de référence conçue pour un leader de l'excavation et du génie civil en Outaouais et Petite-Nation. Vitrine de nivellement laser haute précision, bilinguisme intégral, galeries de réalisations dynamiques et entonnoir d'acquisition direct.",
    tags: [
      "Next.js",
      "JavaScript",
      "Tailwind CSS",
      "Vercel Edge",
      "Architecture i18n",
      "SEO",
    ],
    quotePrefix: "Le génie civil exige une rigueur mathématique absolue. ",
    quoteStrong: "Aménagement R.P.",
    quoteMiddle: " transpose cette même exigence sur le web avec ",
    quoteEm: "une autorité industrielle indéniable",
    quoteSuffix: " et une vitesse instantanée.",
    deployLabel: "rocky-pouliot.vercel.app",
    ctaLabel: "Visiter le site en direct ↗",
    link: "https://rocky-pouliot.vercel.app",
    logo: "/projects/rocky-pouliot-logo.png",
    image: "/projects/amenagement-rp.png",
    clientType: "Entreprise commerciale de génie civil",
    year: "2025",
  },
];
