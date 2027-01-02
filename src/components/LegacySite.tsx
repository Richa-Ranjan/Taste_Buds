"use client";

import { useEffect, useRef } from "react";
import homeMarkup from "@/legacy/home-markup";
import initSite from "@/legacy/site-runtime";

export default function LegacySite() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    // Skip if already mounted, so event listeners are only attached once.
    if (!host || host.firstChild) return;
    host.innerHTML = homeMarkup;
    initSite();
  }, []);

  return <div ref={hostRef} />;
}
