import { notFound } from "next/navigation";
import { CatalogView } from "@/components/catalog-view";
import { copy } from "@/lib/copy";
import { isLanguage, pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return pageMetadata(lang, "/catalog", copy[lang].catalog, copy[lang].intro);
}

export default async function Catalogue({ params }: Props) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return <CatalogView lang={lang} />;
}
