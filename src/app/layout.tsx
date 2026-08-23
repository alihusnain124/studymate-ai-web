import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { StoreProvider } from "@/store/provider";
import { AppToaster } from "@/components/app-toaster";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import "./globals.css";

// One family for the whole product — display sizes are a weight and tracking
// treatment of the same face, never a second typeface.
const fontSans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  axes: ["opsz"],
});

const fontMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StudyMate AI — Your study-abroad application, handled",
  description:
    "Track every document, get AI answers on visas and deadlines, and stay in sync with your consultant — one workspace from first choice to final submission.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`dark ${fontSans.variable} ${fontMono.variable} h-full antialiased`}
    >
      <head>
        {/* Applies the saved theme before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <StoreProvider>{children}</StoreProvider>
        <AppToaster />
      </body>
    </html>
  );
}
