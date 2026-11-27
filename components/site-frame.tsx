import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Language } from "@/lib/catalog";
import { copy } from "@/lib/copy";
import { site } from "@/lib/site";

function BrandLink({ lang }: { lang: Language }) {
  return (
    <Link href={`/${lang}`} className="inline-block">
      <Image src={site.logo} alt={site.name} width={88} height={88} className="mix-blend-multiply" />
    </Link>
  );
}

export function SiteFrame({ lang, path, children }: {
  lang: Language;
  path: string;
  children: ReactNode;
}) {
  const t = copy[lang];
  const otherLanguage = lang === "tr" ? "en" : "tr";

  return (
    <>
      <header className="border-b border-border">
        <div className="shell flex min-h-20 flex-wrap items-center justify-between gap-x-5 gap-y-0 py-2">
          <BrandLink lang={lang} />
          <nav aria-label={t.navigation} className="flex items-center gap-4 text-sm sm:gap-8">
            <Link className="hidden py-3 hover:underline sm:inline-block" href={`/${lang}`} aria-current={path === "" ? "page" : undefined}>{t.home}</Link>
            <Link className="py-3 hover:underline" href={`/${lang}/catalog`} aria-current={path === "/catalog" ? "page" : undefined}>{t.catalog}</Link>
            <Link className="my-2 border-l border-border py-1 pl-4 font-semibold hover:underline sm:pl-8" href={`/${otherLanguage}${path}`} hrefLang={otherLanguage} lang={otherLanguage}>{t.language}</Link>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="border-t border-border bg-muted">
        <div className="shell flex flex-wrap items-center justify-between gap-4 py-8">
          <div>
            <BrandLink lang={lang} />
            <p className="mt-1 text-sm text-muted-foreground">{t.wholesale}</p>
          </div>
          {site.sampleCatalog && <p className="text-sm text-muted-foreground">{t.sample}</p>}
        </div>
      </footer>
    </>
  );
}
