"use client";

import { useEffect, useRef } from "react";
import homeMarkup from "@/legacy/home-markup";
import siteRuntime from "@/legacy/site-runtime";

export default function LegacySite() {
  const hostRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    host.innerHTML = homeMarkup;
    const script = document.createElement("script");
    script.text = siteRuntime;
    document.body.appendChild(script);
    return () => { script.remove(); };
  }, []);
  return <div ref={hostRef} />;
}
