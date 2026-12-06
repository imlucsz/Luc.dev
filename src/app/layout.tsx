import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LoadingScreen } from "@/components/LoadingScreen";
import { PixelPet } from "@/components/PixelPet";
import { DesktopGoose } from "@/components/DesktopGoose";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://luc-dev-delta.vercel.app"),
  title: "Lucas Araujo de Souza | Backend & Full-Stack Developer",
  description:
    "Portfólio de Lucas Araujo, desenvolvedor backend e full-stack focado em APIs, automação, IA, dados e sistemas web.",
  openGraph: {
    title: "Lucas Araujo de Souza | Backend & Full-Stack Developer",
    description:
      "Projetos com Python, TypeScript, Next.js, APIs REST, automação e IA aplicada a problemas reais.",
    url: "https://luc-dev-delta.vercel.app",
    siteName: "Luc.dev",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="light"){document.documentElement.classList.remove("dark");document.documentElement.style.colorScheme="light"}else{document.documentElement.classList.add("dark");document.documentElement.style.colorScheme="dark"}}catch(e){console.warn("Não foi possível ler a preferência de tema.",e)}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          {children}
          <LoadingScreen />
          <DesktopGoose />
          <PixelPet />
        </ThemeProvider>
      </body>
    </html>
  );
}
