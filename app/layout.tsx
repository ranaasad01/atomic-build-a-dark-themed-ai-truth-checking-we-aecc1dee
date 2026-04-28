import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme-context";

export const metadata: Metadata = {
  title: "SovrenAI — AI Truth Checking",
  description: "Instantly know if a statement is fact or opinion. AI-powered truth classification with 93.9% accuracy.",
  keywords: ["fact checking", "AI", "truth", "misinformation", "claim verification"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

