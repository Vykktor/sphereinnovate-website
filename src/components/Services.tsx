"use client";

import { useState } from "react";

const services = [
  {
    id: "software",
    title: "Custom Software",
    tagline: "Tools built around how your business actually works.",
    points: [
      "Web and mobile applications",
      "Workflow automation and internal tools",
      "API and third-party integrations",
    ],
  },
  {
    id: "web",
    title: "Web Design",
    tagline: "Fast, search-friendly websites that turn visitors into clients.",
    points: [
      "Modern, responsive design",
      "SEO and performance built in from day one",
      "Live preview before you commit",
    ],
  },
  {
    id: "growth",
    title: "Growth Strategy",
    tagline: "Technology and marketing decisions guided by clear goals.",
    points: [
      "Digital marketing planning",
      "Technology and security consulting",
      "Roadmaps for scaling your business",
    ],
  },
];

export default function Services() {
  const [activeId, setActiveId] = useState(services[0].id);
  const active = services.find((s) => s.id === activeId)!;

  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-24">
      <p className="mb-3 text-sm uppercase tracking-[0.25em] text-brand-cyan">
        What we do
      </p>
      <h2 className="max-w-2xl text-3xl font-bold md:text-4xl">
        Three ways we help you build and grow.
      </h2>

      <div className="mt-12 grid gap-8 md:grid-cols-[320px_1fr]">
        {/* Service selector */}
        <div role="tablist" aria-label="Services" className="flex flex-col gap-3">
          {services.map((s) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={s.id === activeId}
              onClick={() => setActiveId(s.id)}
              className={`rounded-xl border px-5 py-4 text-left text-lg font-semibold transition ${
                s.id === activeId
                  ? "border-brand-cyan bg-white/10 text-brand-cyan"
                  : "border-white/15 text-white/80 hover:border-white/40"
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>

        {/* Detail panel */}
        <div
          role="tabpanel"
          className="rounded-2xl border border-white/15 bg-white/5 p-8"
        >
          <h3 className="text-2xl font-bold">{active.title}</h3>
          <p className="mt-3 text-lg text-white/75">{active.tagline}</p>
          <ul className="mt-6 space-y-3">
            {active.points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-white/90">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-mint" />
                {p}
              </li>
            ))}
          </ul>
          <a
            href="#demo"
            className="mt-8 inline-block rounded-full bg-brand-mint px-6 py-3 font-semibold text-brand-navy transition hover:brightness-110"
          >
            Request Your Custom Demo
          </a>
        </div>
      </div>
    </section>
  );
} 