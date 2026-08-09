import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from "lucide-react";
import { Toaster } from "sonner";
import { StoreProvider } from "@/store/provider";
import "./globals.css";

const fontDisplay = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const fontSans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const fontMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StudyMate AI — Your AI-Powered Guide to Studying Abroad",
  description:
    "Know exactly what you need, prepare your documents, and stay application-ready — an AI-powered study-abroad application workspace.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <StoreProvider>{children}</StoreProvider>
        <Toaster
          theme="dark"
          position="top-right"
          icons={{
            success: <CheckCircle2 className="size-4" />,
            error: <AlertCircle className="size-4" />,
            warning: <AlertTriangle className="size-4" />,
            info: <Info className="size-4" />,
          }}
          toastOptions={{
            unstyled: false,
            classNames: {
              toast:
                "!rounded-xl !border !border-border !bg-card !text-card-foreground !shadow-lg !font-sans",
              title: "!text-sm !font-medium",
              description: "!text-muted-foreground",
              actionButton: "!rounded-md !bg-accent !text-accent-foreground",
              cancelButton:
                "!rounded-md !bg-secondary !text-secondary-foreground",
              closeButton:
                "!border-border !bg-secondary !text-muted-foreground",
              success: "!border-success/30 !bg-success/10 !text-success",
              error:
                "!border-destructive/30 !bg-destructive/10 !text-destructive",
              warning: "!border-warning/30 !bg-warning/10 !text-warning",
              info: "!border-accent/30 !bg-accent/10 !text-accent",
            },
          }}
        />
      </body>
    </html>
  );
}
