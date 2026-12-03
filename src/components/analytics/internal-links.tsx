"use client";

import { useRouter } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

/**
 * Öffnet interne Links in fertigem HTML (Blog-Artikel) ohne Neuladen. Ein Neuladen
 * würde den festgehaltenen Einstieg verwerfen (HEC-224, `@/lib/attribution`).
 */
export function InternalLinks({ children }: { children: ReactNode }) {
  const router = useRouter();

  const onClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const link = (event.target as HTMLElement).closest("a");
    if (!link || !link.hasAttribute("href") || link.hasAttribute("download")) return;
    if (link.target && link.target !== "_self") return;

    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin) return;
    // Ein Pfad mit "//" am Anfang würde der Router als fremde Adresse auflösen
    if (url.pathname.startsWith("//")) return;
    // Dateien und Sprungmarken auf derselben Seite bleiben beim Browser
    if (/\.[a-z0-9]+$/i.test(url.pathname)) return;
    if (url.pathname === window.location.pathname && url.hash) return;

    event.preventDefault();
    router.push(url.pathname + url.search + url.hash);
  };

  return <div onClick={onClick}>{children}</div>;
}
