import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { languages } from "@/lib/catalog";
import { isLanguage } from "@/lib/site";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/fraunces";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export default async function Layout({ children, params }: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();

  return <html lang={lang}><body>{children}</body></html>;
}
