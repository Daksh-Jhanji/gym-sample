import type { Metadata } from "next";
import { designMetadata, readGym, type SearchParams } from "@/lib/metadata";
import { ClassySite } from "@/designs/classy/site";

export const generateMetadata = ({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> => designMetadata("classy", searchParams);

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  return <ClassySite gym={await readGym(searchParams)} />;
}
