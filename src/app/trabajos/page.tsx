import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { TrabajoCard } from "@/components/trabajo-card";
import { TRABAJOS } from "@/lib/trabajos";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/business-data";
import { ArrowLeft, Brush, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Trabajos Realizados: Tatuajes en Santiago | Samsara Tattoo",
  description:
    "Trabajos de tatuaje realizados por Wilfren Jiménez en Santiago de Chile: realismo, línea fina, cover up, lettering y más. Cada trabajo con su proceso y detalles.",
  alternates: { canonical: "/trabajos" },
  openGraph: {
    title: "Trabajos Realizados: Tatuajes en Santiago | Samsara Tattoo",
    description:
      "Mira los tatuajes que hemos realizado: estilo, zona del cuerpo y proceso de cada trabajo.",
    type: "website",
    locale: "es_CL",
    url: `${BUSINESS.url}/trabajos`,
  },
};

export default function TrabajosPage() {
  return (
    <>
      <SiteNavbar />
      <main className="flex-1">
        <section className="border-b border-border bg-gradient-to-br from-zinc-950 via-zinc-950 to-zinc-900 py-16">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Button asChild variant="ghost" size="sm" className="mb-4 text-muted-foreground hover:text-primary">
              <Link href="/">
                <ArrowLeft className="mr-2 size-4" />
                Volver al inicio
              </Link>
            </Button>
            <Badge variant="outline" className="border-primary/30 text-primary">
              <Brush className="mr-1.5 size-3.5" />
              Trabajos realizados
            </Badge>
            <h1 className="mt-4 text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
              Tatuajes que hemos realizado en Santiago
            </h1>
            <p className="mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
              Cada trabajo tiene su propia página con el estilo, la zona del
              cuerpo y el proceso. Entra a cualquiera para ver los detalles.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {TRABAJOS.map((t) => (
                <TrabajoCard key={t.slug} trabajo={t} />
              ))}
            </div>
            <div className="mt-10 text-center">
              <Button asChild>
                <a
                  href={buildWhatsAppUrl("Hola Samsara, vi sus trabajos realizados y quiero cotizar un tatuaje")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 size-5" />
                  Cotizar mi tatuaje
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
