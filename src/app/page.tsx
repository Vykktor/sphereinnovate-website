import Image from "next/image";
import Services from "@/components/Services";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-brand-navy text-white">
      {/* Decorative dotted sphere behind the hero */}
      <Image
        src="/brand/dots-cyan.png"
        alt=""
        aria-hidden="true"
        width={1000}
        height={632}
        priority
        className="pointer-events-none absolute -right-32 top-16 w-[640px] max-w-none animate-drift opacity-30 motion-reduce:animate-none md:opacity-60"
      />

      {/* Top bar */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Image
          src="/brand/logo-horizontal.png"
          alt="SphereInnovate"
          width={1200}
          height={307}
          priority
          className="h-10 w-auto"
        />
        <nav className="hidden gap-8 text-sm text-white/80 md:flex">
          <a href="#services" className="hover:text-brand-cyan">Services</a>
          <a href="#showcase" className="hover:text-brand-cyan">Showcase</a>
          <a href="#contact" className="hover:text-brand-cyan">Contact</a>
        </nav>
        <a
          href="#book"
          className="rounded-full bg-brand-mint px-5 py-2 text-sm font-semibold text-brand-navy transition hover:brightness-110"
        >
          Book a Consultation
        </a>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-24 pt-20 md:pt-32">
        <p className="mb-4 text-sm uppercase tracking-[0.25em] text-brand-cyan">
          Innovate. Transform. Thrive.
        </p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
          Web architecture and software built to grow your business.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-white/75">
          We design and build custom software, high-performance websites, and
          growth strategies, then show you a working preview before you commit.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#demo"
            className="rounded-full bg-brand-cyan px-7 py-3 font-semibold text-brand-navy transition hover:brightness-110"
          >
            Request Your Custom Demo
          </a>
          <a
            href="#services"
            className="rounded-full border border-white/30 px-7 py-3 font-semibold transition hover:border-brand-cyan hover:text-brand-cyan"
          >
            Explore Services
          </a>
        </div>
      </section>

      <div className="relative z-10">
        <Services />
      </div>
    </main>
  );
}