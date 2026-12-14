// src/lib/gallery-images.ts
// Galería principal: fotos reales de tatuajes realizados por Wilfren Jiménez.
// Cada nombre de archivo son palabras clave de lo que muestra la foto, separadas por guiones.

export interface GalleryImage {
  src: string;
  alt: string;
  category: "tatuaje" | "pintura" | "aerografia";
  comuna?: string;
}

export const GALLERY_IMAGES: GalleryImage[] = [
  { src: "/images/retrato-mujer-flores-realismo-brazo-samsara-tattoo.jpeg", alt: "Retrato de mujer con flores en realismo sobre el brazo - Samsara Tattoo Studio", category: "tatuaje" },
  { src: "/images/guacamayo-rojo-azul-realismo-color-antebrazo-samsara-tattoo.jpeg", alt: "Guacamayo rojo y azul en realismo a color - Samsara Tattoo Studio", category: "tatuaje" },
  { src: "/images/gato-cheshire-ojos-azules-cuello-realismo-color-samsara-tattoo.jpeg", alt: "Gato Cheshire de ojos azules tatuado en el cuello - Samsara Tattoo Studio", category: "tatuaje" },
  { src: "/images/mascara-oni-demonio-hombro-realismo-rojo-samsara-tattoo.jpeg", alt: "Máscara oni con detalles rojos en el hombro - Samsara Tattoo Studio", category: "tatuaje" },
  { src: "/images/samurai-guerrero-mascara-hombro-realismo-blanco-negro-samsara-tattoo.jpeg", alt: "Samurai con máscara en realismo blanco y negro sobre el hombro - Samsara Tattoo Studio", category: "tatuaje" },
  { src: "/images/faro-olas-rayos-antebrazo-realismo-blanco-negro-samsara-tattoo.jpeg", alt: "Faro entre olas con rayos de luz en el antebrazo - Samsara Tattoo Studio", category: "tatuaje" },
  { src: "/images/mascara-carita-sonriente-lettering-antebrazo-realismo-samsara-tattoo.jpeg", alt: "Máscara con carita sonriente y lettering en el antebrazo - Samsara Tattoo Studio", category: "tatuaje" },
  { src: "/images/frase-letra-fina-minimalista-espalda-escritura-samsara-tattoo.jpeg", alt: "Frase en letra fina minimalista en la espalda - Samsara Tattoo Studio", category: "tatuaje" },
  { src: "/images/leon-rosas-hombro-realismo-blanco-negro-samsara-tattoo.jpeg", alt: "León con rosas en realismo blanco y negro sobre el hombro - Samsara Tattoo Studio", category: "tatuaje" },
  { src: "/images/leon-rombo-linea-fina-lettering-brazo-samsara-tattoo.jpeg", alt: "León dentro de un rombo en línea fina con lettering - Samsara Tattoo Studio", category: "tatuaje" },
  { src: "/images/carta-tarot-la-luna-antebrazo-linea-fina-samsara-tattoo.jpeg", alt: "Carta de tarot La Luna en línea fina sobre el antebrazo - Samsara Tattoo Studio", category: "tatuaje" },
  { src: "/images/lobo-brujula-hombro-realismo-blanco-negro-samsara-tattoo.jpeg", alt: "Lobo con brújula en realismo blanco y negro sobre el hombro - Samsara Tattoo Studio", category: "tatuaje" },
  { src: "/images/personajes-comic-pierna-realismo-color-samsara-tattoo.jpeg", alt: "Personajes de cómic en realismo a color sobre la pierna - Samsara Tattoo Studio", category: "tatuaje" },
  { src: "/images/estrella-brillo-minimalista-linea-fina-muneca-samsara-tattoo.jpeg", alt: "Estrella minimalista en línea fina en la muñeca - Samsara Tattoo Studio", category: "tatuaje" },
  { src: "/images/abeja-microrealismo-color-brazo-samsara-tattoo.jpeg", alt: "Abeja en microrealismo a color sobre el brazo - Samsara Tattoo Studio", category: "tatuaje" },
  { src: "/images/flor-loto-ornamental-columna-linea-fina-espalda-samsara-tattoo.jpeg", alt: "Flor de loto ornamental en línea fina sobre la columna - Samsara Tattoo Studio", category: "tatuaje" },
  { src: "/images/mujer-mascara-oni-manga-antebrazo-realismo-blanco-negro-samsara-tattoo.jpeg", alt: "Mujer con máscara oni en realismo blanco y negro sobre el antebrazo - Samsara Tattoo Studio", category: "tatuaje" },
  { src: "/images/abeja-microrealismo-color-pierna-samsara-tattoo.jpeg", alt: "Abeja en microrealismo a color sobre la pierna - Samsara Tattoo Studio", category: "tatuaje" },
  { src: "/images/girasol-geometrico-linea-fina-espalda-samsara-tattoo.jpeg", alt: "Girasol con geometría en línea fina sobre la espalda - Samsara Tattoo Studio", category: "tatuaje" },
];

export const GALLERY_CATEGORIES = [
  { value: "todas", label: "Todas" },
  { value: "tatuaje", label: "Tatuajes" },
  { value: "pintura", label: "Pinturas" },
  { value: "aerografia", label: "Aerografía" },
] as const;
