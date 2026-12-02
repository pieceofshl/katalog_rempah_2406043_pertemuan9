"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { rempah, type Rempah } from "@/data/rempah";

export function DaftarRempah() {
  const [aktif, setAktif] = useState<Rempah>(rempah[0]);
  const [terbuka, setTerbuka] = useState(false);
  const [sorot, setSorot] = useState<Rempah | null>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 28 });
  const y = useSpring(my, { stiffness: 260, damping: 28 });

  function buka(r: Rempah) {
    setAktif(r);
    setTerbuka(true);
  }

  return (
    <section
      id="daftar"
      className="grain relative bg-stone-950 px-6 py-24 text-stone-100 md:px-12 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_2fr]">
        <div className="md:sticky md:top-24 md:self-start">
          <p className="text-xs uppercase tracking-[0.3em] text-amber-400">Daftar</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight">Delapan rempah</h2>
          <p className="mt-4 text-stone-400">
            Arahkan kursor ke nama untuk melihat fotonya. Klik atau ketuk untuk membuka detail.
          </p>
        </div>

        <ol
          className="divide-y divide-stone-800 border-y border-stone-800"
          onMouseMove={(e) => {
            mx.set(e.clientX);
            my.set(e.clientY);
          }}
        >
          {rempah.map((r, i) => (
            <motion.li
              key={r.slug}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.05, duration: 0.45 }}
            >
              <button
                type="button"
                onClick={() => buka(r)}
                onMouseEnter={() => setSorot(r)}
                onMouseLeave={() => setSorot(null)}
                onFocus={() => setSorot(r)}
                onBlur={() => setSorot(null)}
                style={{ "--aksen": r.warna } as CSSProperties}
                className="group flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left"
              >
                <div className="min-w-0">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-stone-600">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-3xl font-semibold tracking-tight transition-all duration-300 group-hover:translate-x-2 group-hover:text-[color:var(--aksen)] md:text-5xl">
                      {r.nama}
                    </span>
                  </div>
                  <p className="overflow-hidden pl-10 text-sm text-stone-500 transition-all duration-300 md:max-h-0 md:opacity-0 md:group-hover:max-h-8 md:group-hover:pt-2 md:group-hover:opacity-100">
                    {r.bagianDipakai}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <Badge variant="outline" className="border-stone-700 text-stone-300">
                    {r.lokasi}
                  </Badge>
                  <ArrowUpRight className="size-5 text-stone-600 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[color:var(--aksen)]" />
                </div>
              </button>
            </motion.li>
          ))}
        </ol>
      </div>

      <motion.div
        aria-hidden
        style={{ x, y }}
        className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
      >
        <AnimatePresence>
          {sorot && (
            <motion.div
              key={sorot.slug}
              initial={{ opacity: 0, scale: 0.8, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 3 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.25 }}
              className="relative ml-12 -mt-36 h-72 w-60 overflow-hidden rounded-xl border border-stone-700 shadow-2xl shadow-black/60"
            >
              <Image src={sorot.foto} alt="" fill sizes="240px" className="object-cover" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <Dialog open={terbuka} onOpenChange={setTerbuka}>
        <DialogContent className="max-w-lg overflow-hidden bg-stone-900 p-0 text-stone-100 ring-stone-800 sm:max-w-lg">
          <div className="relative h-52 w-full">
            <Image
              src={aktif.foto}
              alt={aktif.nama}
              fill
              sizes="512px"
              className="object-cover object-[50%_30%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900 to-transparent" />
          </div>
          <div className="space-y-4 px-6 pb-6">
            <DialogHeader>
              <DialogTitle className="text-2xl">{aktif.nama}</DialogTitle>
              <DialogDescription className="text-stone-400">
                {aktif.namaLokal} · {aktif.asal}
              </DialogDescription>
            </DialogHeader>

            <p className="text-stone-300">{aktif.sejarah}</p>

            <div>
              <p
                className="text-xs uppercase tracking-[0.2em]"
                style={{ color: aktif.warna }}
              >
                Kegunaan
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-stone-300">
                {aktif.kegunaan.map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>
            </div>

            {aktif.tahunPenting && (
              <p className="border-t border-stone-800 pt-4 text-sm text-stone-400">
                <span className="font-mono" style={{ color: aktif.warna }}>
                  {aktif.tahunPenting.tahun}
                </span>{" "}
                {aktif.tahunPenting.peristiwa}
              </p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
