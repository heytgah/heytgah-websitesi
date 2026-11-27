import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/product-gallery";
import { SiteFrame } from "@/components/site-frame";
import { Button } from "@/components/ui/button";
import { categories, products } from "@/lib/catalog";
import { copy } from "@/lib/copy";
import { isLanguage, pageMetadata, quoteUrl } from "@/lib/site";

export const dynamicParams = false;

type Props = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

async function getPage(params: Props["params"]) {
  const { lang, slug } = await params;
  const product = products.find((entry) => entry.slug === slug);
  if (!isLanguage(lang) || !product) notFound();
  return { lang, product, path: `/product/${slug}` };
}

export async function generateMetadata({ params }: Props) {
  const { lang, product, path } = await getPage(params);
  return pageMetadata(lang, path, product.name[lang], product.description[lang]);
}

export default async function ProductPage({ params }: Props) {
  const { lang, product, path } = await getPage(params);
  const t = copy[lang];
  const whatsapp = quoteUrl(lang, product);

  return (
    <SiteFrame lang={lang} path={path}>
      <div className="shell section-space">
        <Link className="mb-6 inline-block text-sm font-semibold underline underline-offset-4" href={`/${lang}/catalog/${product.category}`}>{t.back}</Link>
        <article className="grid gap-8 md:grid-cols-2 md:gap-14">
          <ProductGallery images={product.images} name={product.name[lang]} label={t.gallery} />
          <div className="flex flex-col items-start gap-5 md:pt-8">
            <p className="eyebrow">{categories[product.category][lang]}</p>
            <h1 className="section-title">{product.name[lang]}</h1>
            <p className="max-w-prose leading-relaxed text-muted-foreground">{product.description[lang]}</p>
            {product.specifications && product.specifications.length > 0 && (
              <dl aria-label={t.specs} className="w-full divide-y divide-border border-y border-border">
                {product.specifications.map(({ label, value }) => (
                  <div key={label.en} className="grid grid-cols-2 gap-3 py-3 text-sm">
                    <dt className="font-semibold">{label[lang]}</dt>
                    <dd>{value[lang]}</dd>
                  </div>
                ))}
              </dl>
            )}
            {whatsapp ? (
              <Button asChild><a href={whatsapp}>{t.quote}</a></Button>
            ) : (
              <div>
                <Button disabled aria-describedby="quote-unavailable">{t.quote}</Button>
                <p className="mt-2 text-sm text-muted-foreground" id="quote-unavailable">{t.unavailable}</p>
              </div>
            )}
          </div>
        </article>
      </div>
    </SiteFrame>
  );
}
