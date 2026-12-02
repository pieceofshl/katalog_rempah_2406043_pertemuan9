"use client";

import { motion } from "motion/react";
import { NumberTicker } from "@/components/ui/number-ticker";
import { rempah } from "@/data/rempah";

const totalKegunaan = rempah.reduce((n, r) => n + r.kegunaan.length, 0);
const tahunTertua = Math.min(
  ...rempah.flatMap((r) => (r.tahunPenting ? [r.tahunPenting.tahun] : []))
);

const angka = [
  { nilai: rempah.length, label: "Rempah dalam katalog", ticker: true },
  { nilai: totalKegunaan, label: "Cara pakai tercatat", ticker: true },
  { nilai: tahunTertua, label: "Tahun tertua dalam katalog", ticker: false },
];

export function Penutup() {
  return (
    <section
      id="penutup"
      className="grain relative bg-stone-950 px-6 py-24 text-stone-100 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl"
        >
          Rempah dari Nusantara pernah mengubah jalur dagang dunia.
        </motion.h2>

        <div className="mt-20 grid gap-10 border-t border-stone-800 pt-12 md:grid-cols-3">
          {angka.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <p className="font-mono text-6xl font-semibold text-amber-400 md:text-7xl">
                {a.ticker ? (
                  <NumberTicker value={a.nilai} className="text-amber-400" />
                ) : (
                  a.nilai
                )}
              </p>
              <p className="mt-3 text-sm uppercase tracking-[0.2em] text-stone-500">
                {a.label}
              </p>
            </motion.div>
          ))}
        </div>

        <footer className="mt-24 flex flex-col gap-2 border-t border-stone-800 pt-6 text-sm text-stone-500 md:flex-row md:justify-between">
          <p>Katalog Rempah Nusantara</p>
          <p>Modul 9, Praktikum Pemrograman Web</p>
        </footer>
      </div>
    </section>
  );
}
