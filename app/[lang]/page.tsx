import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/site-frame";
import { Button } from "@/components/ui/button";
import { categories, categoryIds } from "@/lib/catalog";
import { copy } from "@/lib/copy";
import { isLanguage, pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return pageMetadata(lang, "", copy[lang].wholesale, copy[lang].intro);
}

export default async function Home({ params }: Props) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  const t = copy[lang];

  return (
    <SiteFrame lang={lang} path="">
      <section className="hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{t.wholesale}</p>
            <h1 className="display max-w-[9ch]">{t.headline}</h1>
            <p className="max-w-[33ch] text-lg leading-relaxed text-muted-foreground">{t.intro}</p>
            <Button asChild className="w-fit"><Link href={`/${lang}/catalog`}>{t.browse}</Link></Button>
          </div>
          <div className="hero-image relative overflow-hidden bg-[#e4d9ca]">
            <Image src="/images/hero.jpg" alt={t.heroAlt} fill preload sizes="(max-width: 767px) 100vw, 65vw" className="object-cover object-[65%_center]" />
          </div>
        </div>
      </section>
      <section className="shell section-space" aria-labelledby="collections">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="section-title" id="collections">{t.collections}</h2>
          <Link className="text-sm font-semibold underline underline-offset-4" href={`/${lang}/catalog`}>{t.all}</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-3">
          {categoryIds.map((id) => (
            <Link className="group media-card" key={id} href={`/${lang}/catalog/${id}`}>
              <div className="relative aspect-[6/5] overflow-hidden rounded-t-lg bg-muted">
                <Image src={categories[id].image} alt="" fill sizes="(max-width: 639px) 92vw, 33vw" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
              </div>
              <h3 className="card-title">{categories[id][lang]}</h3>
            </Link>
          ))}
        </div>
      </section>
    </SiteFrame>
  );
}
