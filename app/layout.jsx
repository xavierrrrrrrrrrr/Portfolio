import "./globals.css";
import { DM_Mono, Newsreader, Instrument_Serif, Silkscreen } from "next/font/google";
import { LanguageProvider } from "./context/LanguageContext";
import BootScreen from "./components/BootScreen";

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-dm-mono",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  variable: "--font-instrument-serif",
});

const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-silkscreen",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f1e8" },
    { media: "(prefers-color-scheme: dark)", color: "#141810" },
  ],
};

const SITE_URL = "https://xboudreault.dev";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Xavier Boudreault — B2B Product Studio",
    template: "%s — Xavier Boudreault",
  },
  description:
    "Digital products engineered to earn trust. Full-stack web platforms, automations, and interactive experiences from first prototype to production.",
  openGraph: {
    title: "Xavier Boudreault — B2B Product Studio",
    description:
      "Digital products engineered to earn trust. Full-stack web platforms, automations, and interactive experiences.",
    url: SITE_URL,
    siteName: "Xavier Boudreault",
    locale: "en_US",
    type: "website",
    images: [{ url: "/projects/amenagement-rp.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Xavier Boudreault — B2B Product Studio",
    description:
      "Digital products engineered to earn trust. Full-stack web platforms, automations, and interactive experiences.",
    images: ["/projects/amenagement-rp.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Xavier Boudreault",
  url: SITE_URL,
  email: "mailto:xavier@xboudreault.dev",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Montreal",
    addressRegion: "QC",
    addressCountry: "CA",
  },
  jobTitle: "Full-Stack Developer & Product Designer",
  sameAs: ["https://github.com/xavierrrrrrrrrrr"],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${dmMono.variable} ${newsreader.variable} ${instrumentSerif.variable} ${silkscreen.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased overflow-x-hidden selection:bg-[#2f6b45] selection:text-white pb-[env(safe-area-inset-bottom)]">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("xb-theme");if(t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}})()`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div
          aria-hidden="true"
          className="grain-overlay pointer-events-none fixed inset-0 z-[80] opacity-[0.05] mix-blend-multiply"
        />
        <LanguageProvider>
          <BootScreen />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
