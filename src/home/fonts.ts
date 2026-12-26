import { Archivo, Bodoni_Moda, Bowlby_One, DM_Sans, Onest, Schibsted_Grotesk, Unbounded } from "next/font/google";

export const home = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-home" });

// Only used to write the typed name into the previews, so they load when needed and never block the page.
const onest = Onest({ subsets: ["latin"], variable: "--font-onest", preload: false });
const bodoni = Bodoni_Moda({ subsets: ["latin"], variable: "--font-bodoni", preload: false });
const bowlby = Bowlby_One({ subsets: ["latin"], weight: "400", variable: "--font-bowlby", preload: false });
const dm = DM_Sans({ subsets: ["latin"], variable: "--font-dm", preload: false });
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", preload: false });
const unbounded = Unbounded({ subsets: ["latin"], variable: "--font-unbounded", preload: false });

export const previewFonts = {
  glass: { vars: onest.variable, name: "--font-onest", lead: "--font-onest" },
  classy: { vars: bodoni.variable, name: "--font-bodoni", lead: "--font-bodoni" },
  bold: { vars: `${bowlby.variable} ${dm.variable}`, name: "--font-bowlby", lead: "--font-dm" },
  minimal: { vars: archivo.variable, name: "--font-archivo", lead: "--font-archivo" },
  cinematic: { vars: unbounded.variable, name: "--font-unbounded", lead: "--font-unbounded" },
} as const;
