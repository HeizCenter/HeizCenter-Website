"use client";

import { useEffect } from "react";
import { captureEntry } from "@/lib/attribution";

/** Hält den Einstieg (Pfad, Kampagnen-Parameter, Referrer) beim ersten Laden fest — HEC-224. */
export function AttributionCapture() {
  useEffect(() => {
    captureEntry();
  }, []);

  return null;
}
