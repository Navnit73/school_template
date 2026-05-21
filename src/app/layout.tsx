import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { AnnouncementTicker } from "@/components/layout/AnnouncementTicker";
import { schoolData, generateThemeVars } from "@/lib/school";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: schoolData.schoolName,
  description: `${schoolData.schoolName} - ${schoolData.tagline}`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `:root { ${generateThemeVars(schoolData.primaryColor, schoolData.secondaryColor)} }`,
          }}
        />
      </head>
      <body className={`${inter.variable} ${outfit.variable} min-h-full flex flex-col antialiased`}>
        <ThemeProvider>
          <Navbar />
          <AnnouncementTicker />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
        </ThemeProvider>
      </body>
    </html>
  );
}