import type { Metadata } from "next";
import { cleanGymName, DEFAULT_GYM, withGym } from "./gym";
import { getDesign, type DesignSlug } from "./designs";

export type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export async function readGym(searchParams: SearchParams): Promise<string> {
  return cleanGymName((await searchParams).gym);
}

export async function designMetadata(slug: DesignSlug, searchParams: SearchParams): Promise<Metadata> {
  const gym = await readGym(searchParams);
  const design = getDesign(slug);
  const title = `${gym} | ${design?.name ?? ""} gym website demo`;
  const description = `${gym}. ${design?.description ?? ""}`;
  const image = { url: withGym(`/og/${slug}`, gym), width: 1200, height: 630, alt: `${gym}, ${design?.name ?? ""} design` };
  return {
    title,
    description,
    openGraph: { title: gym === DEFAULT_GYM ? title : gym, description, type: "website", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
