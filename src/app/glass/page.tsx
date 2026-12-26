import type { Metadata } from "next";
import { designMetadata, readGym, type SearchParams } from "@/lib/metadata";
import { GlassSite } from "@/designs/glass/site";

export const generateMetadata = ({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> => designMetadata("glass", searchParams);

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  return <GlassSite gym={await readGym(searchParams)} />;
}
