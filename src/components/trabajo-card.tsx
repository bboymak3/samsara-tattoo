import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Trabajo } from "@/lib/trabajos";

export function TrabajoCard({ trabajo }: { trabajo: Trabajo }) {
  const img = trabajo.images[0];
  return (
    <Link
      href={`/trabajos/${trabajo.slug}`}
      className="group overflow-hidden rounded-xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={img.src}
          alt={img.alt}
          width={img.width}
          height={img.height}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <span className="rounded bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
          {trabajo.style}
        </span>
        <h3 className="mt-2 line-clamp-2 text-base font-bold text-foreground">
          {trabajo.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
          {trabajo.summary}
        </p>
        <span className="mt-3 inline-flex items-center text-sm font-medium text-primary">
          Ver trabajo
          <ArrowRight className="ml-1 size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
