import Image from "next/image";
import Link from "next/link";
import { SiteFrame } from "@/components/site-frame";
import { Button } from "@/components/ui/button";
import { categories, categoryIds, products, type Category, type Language } from "@/lib/catalog";
import { copy } from "@/lib/copy";

export function CatalogView({ lang, category }: { lang: Language; category?: Category }) {
  const t = copy[lang];
  const base = `/${lang}/catalog`;
  const visibleProducts = category ? products.filter((product) => product.category === category) : products;

  return (
    <SiteFrame lang={lang} path={category ? `/catalog/${category}` : "/catalog"}>
      <section className="shell section-space min-h-[65vh]">
        <h1 className="section-title">{category ? categories[category][lang] : t.catalog}</h1>
        <nav aria-label={t.collections} className="my-8 flex flex-wrap gap-2">
          <Button variant={category ? "outline" : "default"} asChild>
            <Link href={base} aria-current={category ? undefined : "page"}>{t.all}</Link>
          </Button>
          {categoryIds.map((id) => (
            <Button asChild key={id} variant={id === category ? "default" : "outline"}>
              <Link href={`${base}/${id}`} aria-current={id === category ? "page" : undefined}>{categories[id][lang]}</Link>
            </Button>
          ))}
        </nav>
        {visibleProducts.length === 0 && <p>{t.empty}</p>}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => (
            <Link className="group media-card" key={product.slug} href={`/${lang}/product/${product.slug}`}>
              <div className="relative aspect-[6/5] overflow-hidden rounded-t-lg bg-muted">
                <Image src={product.images[0]} alt="" fill sizes="(max-width: 639px) 92vw, (max-width: 1023px) 50vw, 33vw" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
              </div>
              <h2 className="card-title">{product.name[lang]}</h2>
            </Link>
          ))}
        </div>
      </section>
    </SiteFrame>
  );
}
