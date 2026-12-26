import type { Metadata, Viewport } from "next";
import { SmoothScroll } from "@/shared/smooth-scroll";
import { PageTransition } from "@/shared/page-transition";
import "./base.css";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

// Turns on the scroll layouts only when scripts run, and turns them off again if one fails to load.
const boot = `(function(d){if(!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('motion');addEventListener('error',function(e){if(e.target&&e.target.tagName==='SCRIPT')d.classList.remove('motion')},true)})(document.documentElement)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        {children}
        <SmoothScroll />
        <PageTransition />
      </body>
    </html>
  );
}
