---
name: samsara-trabajos
description: Publica un lote de fotos de tatuajes de Samsara Tattoo. Usar cuando el usuario envía fotos junto con un texto descriptivo del trabajo (estilo, sesiones, zona). Renombra las fotos con palabras clave separadas por guiones sacadas de ese texto, descarta duplicadas, las agrega a la galería, crea la landing del trabajo en /trabajos/[slug] y actualiza index y sitemap.
---

# Skill: samsara-trabajos

El usuario siempre envía **fotos + un texto descriptivo**. Ese texto es la fuente de verdad:
de él salen las palabras clave de los nombres de archivo y los datos de la landing.
El objetivo es SEO: que Google indexe cada tipo de trabajo y el estudio aparezca cuando alguien lo busque.

## Reglas

1. **No inventar datos.** Estilo, zona, tamaño, número de sesiones, comuna, significado: solo si el texto del usuario lo dice. Si falta, omitir el campo (la página lo oculta). Nunca poner una comuna que el usuario no confirmó.
2. **Mirar cada foto** (Read) para verificar qué muestra. Palabras clave = términos del texto del usuario + elementos claramente visibles (ej. faro, barco, brújula). Si la foto contradice el texto, preguntar antes de publicar. (Las fotos antiguas del sitio tenían nombres que no coincidían con su contenido: no repetir ese error.)
3. **Nombres de archivo:** minúsculas, sin tildes ni ñ, palabras separadas por guiones, máximo 12 palabras; el script agrega `samsara-tattoo` al final. Ej.: `manga-completa-realismo-grises-barco-kraken-samsara-tattoo`. Cada foto del mismo trabajo lleva una palabra distinta que la describa (sujeto/zona).
4. **Duplicados:** el script compara por hash perceptual contra TODO `public/images/` y dentro del lote. Siempre correr `check` primero y avisar al usuario cuáles se omitieron.
5. **Texto único por landing** (≥ ~250 palabras en total entre summary + paragraphs + process + faq). Páginas casi iguales entre sí no se indexan. Redactar con lo que el usuario contó y lo visible; sin relleno genérico ni repetir la misma frase en varias landings.
6. Una landing = una búsqueda objetivo (ej. "tatuaje manga completa realismo grises Santiago").

## Flujo

1. Leer el texto, ver las fotos, decidir slug y palabras clave por foto.
2. Escribir el spec JSON en el scratchpad (ver formato abajo). `file` = ruta de la foto subida.
3. `python3 .claude/skills/samsara-trabajos/scripts/publish.py check spec.json` → revisar duplicados.
4. `python3 .claude/skills/samsara-trabajos/scripts/publish.py publish spec.json`
   - convierte a WebP (máx. 1600 px), sin EXIF/GPS, en `public/images/trabajos/`
   - agrega las fotos **al inicio** de `src/lib/gallery-images-v2.ts` (el index muestra las 12 más recientes)
   - crea el trabajo al inicio de `src/data/trabajos.json` (el index muestra los 6 más recientes)
   - el sitemap, `/trabajos`, el index y los contadores se actualizan solos.
   - Solo galería (sin landing): omitir `slug` en el spec.
5. `npm run build` (o `npx next build`) para verificar; revisar `/trabajos/<slug>`.
6. Commit en la rama de desarrollo y push. Recordar al usuario: enviar el sitemap en Google Search Console y pedir indexación de la URL nueva.

## Formato del spec

```json
{
  "slug": "tatuaje-manga-completa-realismo-grises-santiago",
  "title": "…",                      // H1
  "metaTitle": "… | Samsara Santiago",// opcional, ≤ 60 caracteres
  "style": "Realismo en grises",
  "serviceSlug": "tatuaje-realismo", // ver SERVICES en src/lib/business-data.ts
  "zone": "Brazo completo", "size": "…", "sessions": "7 sesiones", "duration": "20 horas en total", // opcionales
  "comuna": "…",                     // solo si es real
  "date": "2026-12",
  "keywords": ["tatuaje manga completa", "…"],
  "summary": "1-2 frases (meta description, ≤ 160 caracteres)",
  "paragraphs": ["…"], "process": ["…"], "aftercare": ["…"],
  "faq": [{"q": "…", "a": "…"}],
  "images": [
    {"file": "/ruta/foto.jpg", "keywords": "manga-completa-realismo-grises-barco-kraken", "alt": "descripción real de la foto"}
  ]
}
```

La primera imagen es la portada del trabajo (usar la mejor vista general).
Fotos de proceso o "antes" que no deben ir a la galería: agregar `"gallery": false` a esa imagen (queda solo en la landing).

## Otros comandos

- Renombrar una foto antigua mal nombrada y actualizar referencias:
  `python3 .claude/skills/samsara-trabajos/scripts/publish.py rename public/images/<ruta>.jpeg <nuevas-palabras-clave>`
- Requiere Pillow (`python3 -m pip install pillow`).
