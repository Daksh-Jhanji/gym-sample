import type { Metadata } from "next";
import { designMetadata, readGym, type SearchParams } from "@/lib/metadata";
import { CinematicSite } from "@/designs/cinematic/site";

export const generateMetadata = ({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> => designMetadata("cinematic", searchParams);

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  return <CinematicSite gym={await readGym(searchParams)} />;
}
