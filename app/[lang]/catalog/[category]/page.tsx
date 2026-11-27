import { notFound } from "next/navigation";
import { CatalogView } from "@/components/catalog-view";
import { categories, categoryIds } from "@/lib/catalog";
import { isCategory, isLanguage, pageMetadata } from "@/lib/site";

export const dynamicParams = false;

type Props = { params: Promise<{ lang: string; category: string }> };

export function generateStaticParams() {
  return categoryIds.map((category) => ({ category }));
}

export async function generateMetadata({ params }: Props) {
  const { lang, category } = await params;
  if (!isLanguage(lang) || !isCategory(category)) notFound();
  const name = categories[category][lang];
  const description = lang === "tr" ? `Toptan ${name.toLocaleLowerCase("tr")} koleksiyonunu inceleyin.` : `Explore our wholesale ${name.toLowerCase()} collection.`;
  return pageMetadata(lang, `/catalog/${category}`, name, description);
}

export default async function CategoryPage({ params }: Props) {
  const { lang, category } = await params;
  if (!isLanguage(lang) || !isCategory(category)) notFound();
  return <CatalogView lang={lang} category={category} />;
}
