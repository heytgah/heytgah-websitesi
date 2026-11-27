"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/lib/catalog";

export function ProductGallery({ images, name, label }: {
  images: Product["images"]; name: string; label: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <section aria-label={label}>
      <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
        <Image src={images[active]} alt={name} fill sizes="(max-width: 767px) 92vw, 50vw" className="object-cover" />
      </div>
      {images.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-3">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              aria-label={`${label} ${index + 1}`}
              aria-pressed={active === index}
              className="relative size-18 overflow-hidden rounded-md border-2 border-transparent aria-pressed:border-primary"
              onClick={() => setActive(index)}
            >
              <Image src={image} alt="" fill sizes="72px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
