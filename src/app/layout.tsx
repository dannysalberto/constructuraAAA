import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CONSTRUCTORA AAA — Ingeniería y Construcción de Obra Civil, Industrial y Residencial",
  description:
    "Firma de ingeniería estructural y construcción de alta precisión. Obra civil e infraestructura, naves industriales, edificación residencial premium y ejecución BIM llave en mano.",
  keywords: [
    "Constructora AAA",
    "ingeniería civil",
    "construcción industrial",
    "arquitectura brutalista",
    "edificación residencial premium",
    "gestión BIM",
    "llave en mano",
  ],
  openGraph: {
    title: "CONSTRUCTORA AAA — Construimos Estructuras que Perduran",
    description:
      "Ingeniería de alta precisión en obra civil, infraestructura industrial y edificación residencial contemporánea.",
    type: "website",
    locale: "es_ES",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0C0E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-canvas text-ink antialiased selection:bg-signal selection:text-canvas">
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-signal focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-medium focus:uppercase focus:tracking-widest focus:text-canvas"
        >
          Saltar al contenido principal
        </a>
        {children}
      </body>
    </html>
  );
}
