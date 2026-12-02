"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll } from "motion/react";
import { rempah } from "@/data/rempah";

export function Sejarah() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });

  return (
    <section
      id="sejarah"
      className="grain relative bg-stone-900 px-6 py-24 text-stone-100 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-xs uppercase tracking-[0.3em] text-amber-400">Sejarah</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">Jalur rempah</h2>
        <p className="mt-4 max-w-xl text-stone-400">
          Sejarah tiap rempah, dari Maluku sampai Sumatra. Garis di kiri terisi saat Anda menggulir.
        </p>

        <div ref={ref} className="relative mt-16 pl-8 md:pl-12">
          <div className="absolute left-0 top-0 h-full w-px bg-stone-800" />
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="absolute left-0 top-0 h-full w-px origin-top bg-amber-400"
          />

          <ol className="space-y-20">
            {rempah.map((r) => (
              <motion.li
                key={r.slug}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="relative grid items-center gap-8 md:grid-cols-[1fr_340px]"
              >
                <span
                  className="absolute -left-[37px] top-2 size-2.5 rounded-full md:-left-[53px]"
                  style={{ backgroundColor: r.warna }}
                />
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-stone-500">{r.nama}</p>
                  {r.tahunPenting && (
                    <>
                      <p
                        className="mt-3 font-mono text-5xl font-semibold md:text-7xl"
                        style={{ color: r.warna }}
                      >
                        {r.tahunPenting.tahun}
                      </p>
                      <p className="mt-2 text-xl text-stone-200">{r.tahunPenting.peristiwa}</p>
                    </>
                  )}
                  <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-400">
                    {r.sejarah}
                  </p>
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-stone-800">
                  <Image
                    src={r.foto}
                    alt={r.nama}
                    fill
                    sizes="(min-width: 768px) 340px, 100vw"
                    className="object-cover grayscale transition-all duration-500 hover:scale-105 hover:grayscale-0"
                  />
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
