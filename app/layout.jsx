import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";
import BootScreen from "./components/BootScreen";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#f5f1e8",
};

export const metadata = {
  title: "Xavier Boudreault — B2B Product Studio",
  description:
    "Digital products engineered to earn trust. Full-stack web platforms, automations, and interactive experiences from first prototype to production.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <body className="min-h-screen bg-[#f5f1e8] text-[#1f2119] antialiased overflow-x-hidden selection:bg-[#2f6b45] selection:text-white pb-[env(safe-area-inset-bottom)]">
        <LanguageProvider>
          <BootScreen />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
