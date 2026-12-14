import { Star, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GoogleIcon } from "@/components/google-icon";
import { BUSINESS } from "@/lib/business-data";
import resenas from "@/data/resenas.json";

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${n} de 5 estrellas`}>
      {Array.from({ length: n }).map((_, i) => (
        <Star key={i} className="size-4 fill-yellow-400 text-yellow-400" />
      ))}
    </span>
  );
}

// Reseñas reales de Google. Los textos viven en src/data/resenas.json.
export function GoogleReviews() {
  return (
    <section id="opiniones" className="border-b border-border bg-background py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            <GoogleIcon className="size-3.5" />
            Opiniones en Google
          </Badge>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            Lo que dicen nuestros clientes
          </h2>
          <a
            href={BUSINESS.googleProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-2 text-sm text-foreground backdrop-blur transition-colors hover:bg-card"
          >
            <span className="text-lg font-bold">{BUSINESS.googleRating.value}</span>
            <Stars n={5} />
            <span className="text-muted-foreground">
              · {BUSINESS.googleRating.count} opiniones
            </span>
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {resenas.map((r) => (
            <figure
              key={r.nombre}
              className="flex flex-col rounded-3xl border border-border/70 bg-card/70 p-6 shadow-lg shadow-black/20 backdrop-blur"
            >
              <Stars n={r.estrellas} />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
                &ldquo;{r.texto}&rdquo;
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
                <GoogleIcon className="size-4" />
                <span className="font-medium text-foreground">{r.nombre}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button asChild variant="outline">
            <a href={BUSINESS.googleProfileUrl} target="_blank" rel="noopener noreferrer">
              Ver todas las opiniones en Google
              <ArrowRight className="ml-2 size-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
