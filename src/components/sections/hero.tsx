"use client";

import Image from "next/image";
import {
  MotionConfig,
  motion,
  useMotionTemplate,
  useMotionValue,
} from "motion/react";
import { Leaf } from "lucide-react";
import { Marquee } from "@/components/ui/marquee";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { rempah } from "@/data/rempah";

export function Hero() {
  const gx = useMotionValue(-500);
  const gy = useMotionValue(-500);
  const glow = useMotionTemplate`radial-gradient(520px circle at ${gx}px ${gy}px, rgba(251,191,36,0.13), transparent 65%)`;

  return (
    <MotionConfig reducedMotion="user">
      <section
        onMouseMove={(e) => {
          const b = e.currentTarget.getBoundingClientRect();
          gx.set(e.clientX - b.left);
          gy.set(e.clientY - b.top);
        }}
        className="dark grain relative flex min-h-svh flex-col overflow-hidden bg-stone-950 text-stone-100"
      >
        <motion.div
          aria-hidden
          style={{ background: glow }}
          className="pointer-events-none absolute inset-0 z-[5]"
        />
        <header className="relative z-10 flex items-center justify-between px-6 py-5 md:px-12">
          <div className="flex items-center gap-2 text-sm font-medium tracking-wide">
            <Leaf className="size-4 text-amber-400" />
            Katalog Rempah
          </div>
          <nav className="flex gap-6 text-sm text-stone-400">
            <a href="#daftar" className="transition-colors hover:text-stone-100">
              Daftar
            </a>
            <a href="#sejarah" className="transition-colors hover:text-stone-100">
              Sejarah
            </a>
          </nav>
        </header>

        <div className="absolute inset-0 md:left-auto md:w-[45%]">
          <Image
            src="/rempah/cengkeh.jpg"
            alt="Pohon cengkeh"
            fill
            priority
            sizes="45vw"
            className="object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-stone-950/75 md:hidden" />
          <div className="absolute inset-0 hidden bg-gradient-to-r from-stone-950 via-stone-950/40 to-transparent md:block" />
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-center px-6 md:px-12">
          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-amber-400">
            Katalog Nusantara
          </p>
          <h1 className="sr-only">Katalog Rempah Nusantara</h1>
          <TextGenerateEffect
            words="Dari Banda sampai Kerinci, rempah pernah menarik pelaut dari seluruh dunia."
            duration={0.5}
            className="max-w-4xl font-semibold tracking-tight [&_.text-2xl]:text-4xl md:[&_.text-2xl]:text-6xl"
          />
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.9, duration: 0.6 }}
            className="mt-8 max-w-xl text-lg text-stone-400"
          >
            Delapan rempah, daerah asalnya, dan jejak sejarahnya. Gulir ke bawah untuk menjelajah.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.2, duration: 0.6 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <a
              href="#daftar"
              className="inline-flex h-10 items-center rounded-md bg-amber-400 px-5 text-sm font-semibold text-stone-950 transition-colors hover:bg-amber-300"
            >
              Jelajahi rempah
            </a>
            <a
              href="#sejarah"
              className="inline-flex h-10 items-center rounded-md border border-stone-700 px-5 text-sm font-medium text-stone-200 transition-colors hover:bg-stone-900"
            >
              Lihat garis waktu
            </a>
          </motion.div>
        </div>

        <div className="relative z-10 border-y border-stone-800 py-4">
          <Marquee pauseOnHover className="[--duration:30s] [--gap:2.5rem]">
            {rempah.map((r) => (
              <span
                key={r.slug}
                className="whitespace-nowrap text-sm uppercase tracking-[0.25em] text-stone-500"
              >
                {r.nama}
              </span>
            ))}
          </Marquee>
        </div>
      </section>
    </MotionConfig>
  );
}
