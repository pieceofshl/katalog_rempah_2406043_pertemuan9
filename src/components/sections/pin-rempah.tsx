"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { rempah } from "@/data/rempah";

export function PinRempah() {
  const ref = useRef<HTMLDivElement>(null);
  const [aktif, setAktif] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setAktif(Math.min(rempah.length - 1, Math.floor(p * rempah.length)));
  });

  const r = rempah[aktif];
  const nomor = String(aktif + 1).padStart(2, "0");

  return (
    <section
      ref={ref}
      style={{ height: `${rempah.length * 50}svh` }}
      className="relative bg-stone-950 text-stone-100"
    >
      <div className="grain sticky top-0 flex h-svh flex-col justify-center overflow-hidden px-6 md:px-12">
        <AnimatePresence initial={false}>
          <motion.div
            key={r.slug}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <motion.div
              initial={{ scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.6, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image
                src={r.foto}
                alt=""
                fill
                sizes="100vw"
                className="object-cover opacity-45"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/75 to-stone-950/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.span
            key={r.slug + "-nomor"}
            aria-hidden
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.5 }}
            className="pointer-events-none absolute -bottom-[4vw] right-4 select-none text-[34vw] font-bold leading-none md:right-12"
            style={{ color: "transparent", WebkitTextStroke: `1px ${r.warna}66` }}
          >
            {nomor}
          </motion.span>
        </AnimatePresence>

        <div className="relative mx-auto w-full max-w-6xl">
          <p className="font-mono text-sm text-stone-400">
            {nomor} / {String(rempah.length).padStart(2, "0")}
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={r.slug}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="mt-6 text-6xl font-semibold tracking-tight md:text-8xl">
                {r.nama}
              </h2>
              <p className="mt-4 text-xl" style={{ color: r.warna }}>
                {r.namaLokal}
              </p>
              <p className="mt-6 max-w-xl text-lg text-stone-300">{r.asal}</p>
              <ul className="mt-8 flex max-w-xl flex-wrap gap-2">
                {r.kegunaan.map((k) => (
                  <li
                    key={k}
                    className="rounded-full border px-3 py-1 text-sm text-stone-200 backdrop-blur-sm"
                    style={{ borderColor: `${r.warna}66` }}
                  >
                    {k}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="absolute bottom-0 left-0 h-px w-full bg-stone-800">
          <motion.div
            style={{ scaleX: scrollYProgress, backgroundColor: r.warna }}
            className="h-px w-full origin-left"
          />
        </div>
      </div>
    </section>
  );
}
