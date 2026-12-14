// src/lib/trabajos.ts
// Trabajos realizados: cada uno tiene su propia landing en /trabajos/[slug].
// Los datos viven en src/data/trabajos.json (los agrega la skill samsara-trabajos).

import data from "@/data/trabajos.json";

export interface TrabajoImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Trabajo {
  slug: string;
  title: string;
  metaTitle?: string;
  style: string;
  serviceSlug?: string;
  zone?: string;
  size?: string;
  sessions?: string;
  duration?: string;
  comuna?: string; // solo si es real
  date?: string; // YYYY-MM
  poc?: boolean;
  keywords: string[];
  summary: string;
  paragraphs: string[];
  process?: string[];
  aftercare?: string[];
  faq?: { q: string; a: string }[];
  images: TrabajoImage[];
}

export const TRABAJOS: Trabajo[] = data as Trabajo[];

export function getTrabajoBySlug(slug: string): Trabajo | undefined {
  return TRABAJOS.find((t) => t.slug === slug);
}
