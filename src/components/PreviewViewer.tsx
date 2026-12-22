"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Preview } from "@/data/previews";

const devices = [
  { id: "desktop", label: "Desktop", width: "100%" },
  { id: "tablet", label: "Tablet", width: "768px" },
  { id: "mobile", label: "Mobile", width: "390px" },
] as const;

export default function PreviewViewer({
  preview,
}: {
  preview: Pick<Preview, "slug" | "clientName" | "summary">;
}) {
  const [device, setDevice] = useState<(typeof devices)[number]["id"]>("desktop");
  const [reloadKey, setReloadKey] = useState(0);
  const active = devices.find((d) => d.id === device)!;
  const demoSrc = `/demo/${preview.slug}`;


  return (
    <div className="flex min-h-screen flex-col bg-brand-navy text-white">
      {/* Top bar */}
      <header className="flex items-center justify-between px-6 py-4">
        <Link href="/">
          <Image
            src="/brand/logo-horizontal.png"
            alt="SphereInnovate home"
            width={1200}
            height={307}
            loading="eager"
            className="h-8 w-auto"
          />
        </Link>
        <p className="hidden text-sm text-white/70 sm:block">
          Preview for: <span className="font-semibold text-white">{preview.clientName}</span>
        </p>
        <Link
          href="/#book"
          className="rounded-full bg-brand-mint px-5 py-2 text-sm font-semibold text-brand-navy transition hover:brightness-110"
        >
          Book a call
        </Link>
      </header>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-center gap-3 border-y border-white/10 px-6 py-3">
        {devices.map((d) => (
          <button
            key={d.id}
            onClick={() => setDevice(d.id)}
            aria-pressed={d.id === device}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              d.id === device
                ? "bg-brand-cyan text-brand-navy"
                : "border border-white/25 text-white/80 hover:border-white/50"
            }`}
          >
            {d.label}
          </button>
        ))}
        <button
          onClick={() => setReloadKey((k) => k + 1)}
          className="rounded-full border border-white/25 px-4 py-1.5 text-sm text-white/80 transition hover:border-white/50"
        >
          Reload
        </button>
        <a
          href={preview.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-brand-cyan hover:underline"
        >
          Open full size
        </a>
      </div>

      {/* Frame */}
      <div className="flex flex-1 justify-center overflow-x-auto px-4 py-8">
        <iframe
          key={reloadKey}
          src={demoSrc}
          title={`${preview.clientName} website preview`}
          style={{ width: active.width }}
          className="h-[70vh] max-w-full rounded-xl border border-white/15 bg-white shadow-2xl transition-[width] duration-500"
        />
      </div>

      {/* Conversion row */}
      <footer className="flex flex-col items-center gap-4 border-t border-white/10 px-6 py-6 text-center">
        <p className="max-w-2xl text-white/75">{preview.summary}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/#contact"
            className="rounded-full border border-white/30 px-6 py-2.5 font-semibold transition hover:border-brand-cyan hover:text-brand-cyan"
          >
            Request changes
          </Link>
          <Link
            href="/#book"
            className="rounded-full bg-brand-cyan px-6 py-2.5 font-semibold text-brand-navy transition hover:brightness-110"
          >
            Approve &amp; get a quote
          </Link>
        </div>
      </footer>
    </div>
  );
}