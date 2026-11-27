import type { Metadata } from "next";
import { categories, languages, type Category, type Language, type Product } from "./catalog";

export const site = {
  name: "HEYTGAH",
  url: new URL(process.env.SITE_URL || "https://heytgah.com"),
  whatsapp: process.env.WHATSAPP_NUMBER?.trim().replace(/^\+/, "") ?? "",
  sampleCatalog: true,
  logo: "/images/heytgah-logo.jpeg",
};

export function isLanguage(value: string): value is Language {
  return languages.some((language) => language === value);
}

export function isCategory(value: string): value is Category {
  return Object.hasOwn(categories, value);
}

export function pageMetadata(lang: Language, path: string, title: string, description: string): Metadata {
  return {
    metadataBase: site.url,
    title: `${title} | ${site.name}`,
    description,
    alternates: { canonical: `/${lang}${path}`, languages: { tr: `/tr${path}`, en: `/en${path}` } },
  };
}

export function quoteUrl(lang: Language, product: Product) {
  if (!/^[1-9][0-9]{6,14}$/.test(site.whatsapp)) return null;

  const url = new URL(`/${lang}/product/${product.slug}`, site.url);
  const name = product.name[lang];
  const message = lang === "tr"
    ? `Merhaba, ${name} için toptan teklif almak istiyorum.\n${url}\nAdet: `
    : `Hello, I'd like a wholesale quote for ${name}.\n${url}\nQuantity: `;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
