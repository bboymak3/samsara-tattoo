import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { TrabajoCard } from "@/components/trabajo-card";
import { TRABAJOS, getTrabajoBySlug } from "@/lib/trabajos";
import { BUSINESS, buildWhatsAppUrl, getServiceBySlug } from "@/lib/business-data";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";

export const dynamicParams = false;

export async function generateStaticParams() {
  return TRABAJOS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const t = getTrabajoBySlug(slug);
  if (!t) return { title: "Trabajo no encontrado" };

  const title = t.metaTitle ?? `${t.title} | Samsara Tattoo Santiago`;
  const url = `${BUSINESS.url}/trabajos/${t.slug}`;
  const img = t.images[0];
  return {
    title,
    description: t.summary,
    keywords: t.keywords,
    alternates: { canonical: `/trabajos/${t.slug}` },
    openGraph: {
      title,
      description: t.summary,
      type: "article",
      locale: "es_CL",
      url,
      siteName: BUSINESS.name,
      images: [{ url: `${BUSINESS.url}${img.src}`, width: img.width, height: img.height, alt: img.alt }],
    },
    twitter: { card: "summary_large_image", title, description: t.summary, images: [`${BUSINESS.url}${img.src}`] },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  };
}

export default async function TrabajoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const t = getTrabajoBySlug(slug);
  if (!t) notFound();

  const url = `${BUSINESS.url}/trabajos/${t.slug}`;
  const service = t.serviceSlug ? getServiceBySlug(t.serviceSlug) : undefined;
  const related = TRABAJOS.filter((o) => o.slug !== t.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name: t.title,
        description: t.summary,
        url,
        image: t.images.map((i) => ({
          "@type": "ImageObject",
          contentUrl: `${BUSINESS.url}${i.src}`,
          width: i.width,
          height: i.height,
          caption: i.alt,
        })),
        creator: { "@type": "Person", name: BUSINESS.artist },
        publisher: { "@type": "TattooShop", name: BUSINESS.name, url: BUSINESS.url },
        keywords: t.keywords.join(", "),
        ...(t.date ? { dateCreated: t.date } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: BUSINESS.url },
          { "@type": "ListItem", position: 2, name: "Trabajos realizados", item: `${BUSINESS.url}/trabajos` },
          { "@type": "ListItem", position: 3, name: t.title, item: url },
        ],
      },
      ...(t.faq?.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: t.faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };

  const facts = [
    ["Estilo", t.style],
    ["Zona", t.zone],
    ["Tamaño", t.size],
    ["Sesiones", t.sessions],
    ["Duración", t.duration],
    ["Comuna", t.comuna],
  ].filter(([, v]) => v) as [string, string][];

  return (
    <>
      <SiteNavbar />
      <main className="flex-1">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <section className="border-b border-border bg-gradient-to-br from-zinc-950 via-zinc-950 to-zinc-900 py-12">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Button asChild variant="ghost" size="sm" className="mb-4 text-muted-foreground hover:text-primary">
              <Link href="/trabajos">
                <ArrowLeft className="mr-2 size-4" />
                Todos los trabajos
              </Link>
            </Button>
            <div className="grid gap-8 md:grid-cols-2 md:items-start">
              <div className="space-y-4">
                {t.images.map((img, i) => (
                  <div key={img.src} className="overflow-hidden rounded-2xl border border-border">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      loading={i === 0 ? "eager" : "lazy"}
                      className="h-auto w-full"
                    />
                  </div>
                ))}
              </div>
              <div>
                <Badge variant="outline" className="border-primary/30 text-primary">
                  {t.style}
                </Badge>
                <h1 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">{t.title}</h1>
                <p className="mt-4 text-muted-foreground">{t.summary}</p>
                <dl className="mt-6 grid grid-cols-2 gap-3">
                  {facts.map(([k, v]) => (
                    <div key={k} className="rounded-lg border border-border bg-card p-3">
                      <dt className="text-xs uppercase tracking-wide text-muted-foreground">{k}</dt>
                      <dd className="mt-0.5 text-sm font-semibold text-foreground">{v}</dd>
                    </div>
                  ))}
                </dl>
                <Button asChild size="lg" className="mt-6">
                  <a
                    href={buildWhatsAppUrl(`Hola Samsara, vi el trabajo "${t.title}" y quiero cotizar algo similar`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="mr-2 size-5" />
                    Quiero algo así
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14">
          <div className="container mx-auto max-w-3xl space-y-6 px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-foreground">Sobre este trabajo</h2>
            {t.paragraphs.map((p, i) => (
              <p key={i} className="leading-relaxed text-muted-foreground">{p}</p>
            ))}

            {t.process && t.process.length > 0 && (
              <>
                <h2 className="pt-4 text-2xl font-bold text-foreground">Cómo lo hicimos</h2>
                <ol className="list-decimal space-y-2 pl-5 text-muted-foreground">
                  {t.process.map((s, i) => <li key={i}>{s}</li>)}
                </ol>
              </>
            )}

            {t.aftercare && t.aftercare.length > 0 && (
              <>
                <h2 className="pt-4 text-2xl font-bold text-foreground">Cuidados posteriores</h2>
                <ul className="space-y-2">
                  {t.aftercare.map((s, i) => (
                    <li key={i} className="flex gap-2 text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                      {s}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {t.faq && t.faq.length > 0 && (
              <>
                <h2 className="pt-4 text-2xl font-bold text-foreground">Preguntas frecuentes</h2>
                <div className="space-y-4">
                  {t.faq.map((f, i) => (
                    <div key={i} className="rounded-xl border border-border bg-card p-4">
                      <h3 className="font-semibold text-foreground">{f.q}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{f.a}</p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {service && (
              <p className="pt-4">
                <Button asChild variant="outline">
                  <Link href={`/servicios/${service.slug}`}>
                    Más sobre {service.title}
                    <ArrowRight className="ml-2 size-4" />
                  </Link>
                </Button>
              </p>
            )}
          </div>
        </section>

        {related.length > 0 && (
          <section className="border-t border-border py-14">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 className="mb-6 text-2xl font-bold text-foreground">Otros trabajos realizados</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((o) => <TrabajoCard key={o.slug} trabajo={o} />)}
              </div>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
