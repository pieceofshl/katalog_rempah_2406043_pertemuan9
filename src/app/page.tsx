import { Hero } from "@/components/sections/hero";
import { PinRempah } from "@/components/sections/pin-rempah";
import { DaftarRempah } from "@/components/sections/daftar-rempah";
import { Sejarah } from "@/components/sections/sejarah";
import { Penutup } from "@/components/sections/penutup";

export default function Home() {
  return (
    <main>
      <Hero />
      <PinRempah />
      <DaftarRempah />
      <Sejarah />
      <Penutup />
    </main>
  );
}
