export const languages = ["tr", "en"] as const;
export type Language = (typeof languages)[number];
type Localized = Record<Language, string>;

export const categories = {
  "cushion-covers": { tr: "Kırlent kılıfları", en: "Cushion covers", image: "/images/cushion.jpg" },
  "chair-covers": { tr: "Sandalye kılıfları", en: "Chair covers", image: "/images/chair.jpg" },
  "sofa-throws": { tr: "Koltuk örtüleri", en: "Sofa throws", image: "/images/throw.jpg" },
} satisfies Record<string, Localized & { image: string }>;

export type Category = keyof typeof categories;
export const categoryIds = Object.keys(categories) as Category[];

export type Product = {
  slug: string;
  category: Category;
  name: Localized;
  description: Localized;
  images: readonly [string, ...string[]];
  specifications?: readonly { label: Localized; value: Localized }[];
};

export const products: readonly Product[] = [
  {
    slug: "terra", category: "cushion-covers",
    name: { tr: "Terra kırlent kılıfı", en: "Terra cushion cover" },
    description: { tr: "Toprak tonlarını ve doğal dokuları bir araya getiren örnek kırlent kılıfı.", en: "A sample cushion cover pairing earthy tones with natural-looking texture." },
    images: [categories["cushion-covers"].image],
  },
  {
    slug: "sade", category: "chair-covers",
    name: { tr: "Sade sandalye kılıfı", en: "Sade chair cover" },
    description: { tr: "Yemek alanları için açık renkli, yalın görünümlü örnek sandalye kılıfı.", en: "A light-toned sample chair cover with a simple silhouette for dining spaces." },
    images: [categories["chair-covers"].image],
  },
  {
    slug: "doku", category: "sofa-throws",
    name: { tr: "Doku koltuk örtüsü", en: "Doku sofa throw" },
    description: { tr: "Kabartılı dokusu ve saçaklı kenarlarıyla örnek koltuk örtüsü.", en: "A sample sofa throw with a raised weave and fringed edges." },
    images: [categories["sofa-throws"].image],
  },
];
