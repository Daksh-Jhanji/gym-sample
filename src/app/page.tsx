import type { Metadata } from "next";
import { Home } from "@/home/home";
import { home } from "@/home/fonts";
import { DEFAULT_GYM, withGym } from "@/lib/gym";
import { readGym, type SearchParams } from "@/lib/metadata";
import "@/home/home.css";

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const gym = await readGym(searchParams);
  const title = gym === DEFAULT_GYM ? "Gym website demos" : `${gym} | Website designs`;
  const description = `Five website designs for ${gym === DEFAULT_GYM ? "a new gym" : gym}. Open one and scroll.`;
  const image = { url: withGym("/og/home", gym), width: 1200, height: 630, alt: `${gym}, five website designs` };
  return { title, description, openGraph: { title, description, type: "website", images: [image] }, twitter: { card: "summary_large_image", title, description, images: [image.url] } };
}

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const gym = await readGym(searchParams);
  return (
    <div className={`hm ${home.variable}`}>
      <a className="skip" href="#main">Skip to content</a>
      <Home initial={gym} whatsapp={(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "")} />
    </div>
  );
}
