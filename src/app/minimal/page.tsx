import type { Metadata } from "next";
import { designMetadata, readGym, type SearchParams } from "@/lib/metadata";
import { MinimalSite } from "@/designs/minimal/site";

export const generateMetadata = ({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> => designMetadata("minimal", searchParams);

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  return <MinimalSite gym={await readGym(searchParams)} />;
}
