import type { Metadata } from "next";
import { designMetadata, readGym, type SearchParams } from "@/lib/metadata";
import { BoldSite } from "@/designs/bold/site";

export const generateMetadata = ({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> => designMetadata("bold", searchParams);

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  return <BoldSite gym={await readGym(searchParams)} />;
}
