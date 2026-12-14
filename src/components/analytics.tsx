"use client";

import Script from "next/script";
import { useEffect } from "react";

// Google Analytics 4. Se activa solo si NEXT_PUBLIC_GA_ID está definido
// (ej. G-XXXXXXXXXX) en las variables de entorno del build.
// Mide los clics en WhatsApp, teléfono, Instagram y perfil de Google.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

type Gtag = (...args: unknown[]) => void;

function classify(href: string): string | null {
  if (href.includes("wa.me") || href.includes("whatsapp.com")) return "whatsapp_click";
  if (href.startsWith("tel:")) return "phone_click";
  if (href.includes("instagram.com")) return "instagram_click";
  if (href.includes("maps.app.goo.gl") || href.includes("google.com/maps")) return "google_profile_click";
  return null;
}

export function Analytics() {
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      const href = a?.getAttribute("href");
      if (!a || !href) return;
      const event = classify(href);
      const gtag = (window as unknown as { gtag?: Gtag }).gtag;
      if (!event || !gtag) return;
      const params = {
        link_text: (a.textContent || a.getAttribute("aria-label") || "").trim().slice(0, 80),
        page_path: window.location.pathname,
      };
      gtag("event", event, params);
      if (event === "whatsapp_click") gtag("event", "generate_lead", params);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
