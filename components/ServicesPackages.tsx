"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import ModalShell from "@/components/ModalShell";

export type ServicePackage = {
  id: "start" | "growth" | "custom";
  name: string;
  eyebrow: string;
  price: string;
  description: string;
  benefits: string[];
  perfectFor: string;
  included: string[];
  timeline: string;
  extras: string[];
  cta: string;
  featured?: boolean;
};

type ServicesPackagesProps = {
  lang: "ro" | "en";
  packages: ServicePackage[];
  copy: {
    badge: string;
    title: string;
    text: string;
    startingFrom: string;
    mostPopular: string;
    viewDetails: string;
    perfectFor: string;
    included: string;
    timeline: string;
    extras: string;
    startProject: string;
    close: string;
    note: string;
    customPricing: string;
  };
};

export default function ServicesPackages({
  lang,
  packages,
  copy,
}: ServicesPackagesProps) {
  const [selectedPackage, setSelectedPackage] = useState<ServicePackage | null>(
    null,
  );

  function openPackage(pack: ServicePackage) {
    setSelectedPackage(pack);
  }

  const closePackage = useCallback(() => {
    setSelectedPackage(null);
  }, []);

  return (
    <section className="mt-16">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-400">
            {copy.badge}
          </p>

          <h2 className="mt-4 max-w-4xl text-3xl font-bold tracking-tight text-white md:text-5xl">
            {copy.title}
          </h2>
        </div>

        <p className="max-w-xl leading-7 text-zinc-400">{copy.text}</p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {packages.map((pack) => (
          <button
            key={pack.id}
            data-package-trigger={pack.id}
            type="button"
            onClick={() => openPackage(pack)}
            className={`group relative flex min-w-0 flex-col overflow-hidden rounded-xl border p-5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/65 sm:p-7 ${
              pack.featured
                ? "border-[#5bb397] bg-[#102c2f] hover:border-emerald-300"
                : "border-[#345650] bg-[#0b1c25] hover:border-emerald-400/70"
            }`}
          >
            <span className="pointer-events-none absolute inset-x-7 top-0 h-px bg-emerald-300/50" />

            <span className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.24em] text-zinc-300">
                {pack.eyebrow}
              </span>

              {pack.featured && (
                <span className="rounded-full bg-emerald-400 px-4 py-1.5 text-xs font-black uppercase tracking-[0.2em] text-black">
                  {copy.mostPopular}
                </span>
              )}
            </span>

            <span className="relative z-10 mt-8 block">
              <span className="text-3xl font-bold tracking-tight text-white">
                {pack.name}
              </span>

              <span className="mt-5 block text-sm uppercase tracking-[0.25em] text-zinc-400">
                {pack.id === "custom" ? copy.customPricing : copy.startingFrom}
              </span>

              <span className="mt-1 block text-4xl font-black tracking-tight text-white">
                {pack.price}
              </span>

              <span className="mt-6 block min-h-21 leading-7 text-zinc-400">
                {pack.description}
              </span>
            </span>

            <span className="relative z-10 mt-7 grid gap-3">
              {pack.benefits.map((benefit) => (
                <span
                  key={benefit}
                  className="flex gap-3 text-sm text-zinc-300"
                >
                  <span className="mt-0.5 text-emerald-400">✓</span>
                  <span>{benefit}</span>
                </span>
              ))}
            </span>

            <span className="relative z-10 mt-auto pt-8">
              <span
                className={`block rounded-full px-6 py-3 text-center font-semibold transition ${
                  pack.featured
                    ? "bg-emerald-400 text-black group-hover:bg-emerald-300"
                    : "border border-white/10 bg-white/4 text-white group-hover:border-emerald-400/22 group-hover:bg-white/8"
                }`}
              >
                {copy.viewDetails}
              </span>
            </span>
          </button>
        ))}
      </div>

      <p className="mt-5 text-sm leading-6 text-zinc-400">{copy.note}</p>

      <ModalShell
        isOpen={Boolean(selectedPackage)}
        onClose={closePackage}
        labelledBy="service-package-modal-title"
        className="max-w-2xl border border-emerald-400/18 bg-[#071824]/95 p-5 sm:p-8"
      >
        {selectedPackage && (
          <>

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-400">
                      {selectedPackage.eyebrow}
                    </p>

                    <h3
                      id="service-package-modal-title"
                      className="mt-3 text-3xl font-bold tracking-tight text-white md:text-5xl"
                    >
                      {selectedPackage.name}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedPackage(null)}
                    aria-label={copy.close}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/4 text-xl text-white transition hover:border-emerald-400/22 hover:bg-white/8"
                  >
                    ×
                  </button>
                </div>

                <div className="mt-8 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
                  <div className="rounded-3xl border border-emerald-400/12 bg-emerald-400/5 p-5">
                    <p className="text-sm font-semibold text-emerald-400">
                      {copy.perfectFor}
                    </p>
                    <p className="mt-3 leading-7 text-zinc-300">
                      {selectedPackage.perfectFor}
                    </p>

                    <div className="mt-6 rounded-2xl border border-white/10 bg-white/4 p-5">
                      <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">
                        {copy.timeline}
                      </p>
                      <p className="mt-2 text-2xl font-bold text-white">
                        {selectedPackage.timeline}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-3xl border border-cyan-300/12 bg-cyan-300/5 p-5">
                    <p className="text-sm font-semibold text-emerald-400">
                      {copy.included}
                    </p>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {selectedPackage.included.map((item) => (
                        <p
                          key={item}
                          className="flex gap-3 text-sm text-zinc-300"
                        >
                          <span className="text-emerald-400">✓</span>
                          <span>{item}</span>
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-5 rounded-3xl border border-white/10 bg-white/4 p-5">
                  <p className="text-sm font-semibold text-emerald-400">
                    {copy.extras}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {selectedPackage.extras.map((extra) => (
                      <span
                        key={extra}
                        className="rounded-full border border-white/10 bg-black/25 px-4 py-2 text-sm text-zinc-300"
                      >
                        {extra}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href={`/${lang}/contact?package=${selectedPackage.id}&source=services`}
                    className="rounded-full bg-emerald-400 px-7 py-3 text-center font-semibold text-black transition hover:bg-emerald-300"
                  >
                    {copy.startProject}
                  </Link>

                  <button
                    type="button"
                    onClick={() => setSelectedPackage(null)}
                    className="rounded-full border border-white/10 bg-white/4 px-7 py-3 font-semibold text-white transition hover:border-emerald-400/22 hover:bg-white/8"
                  >
                    {copy.close}
                  </button>
                </div>
              </div>
          </>
        )}
      </ModalShell>
    </section>
  );
}
