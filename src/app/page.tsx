import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Vision } from "@/components/sections/vision";
import { Works } from "@/components/sections/works";
import { Tools } from "@/components/sections/tools";
import { Journey } from "@/components/sections/journey";
import { OpenSource } from "@/components/sections/opensource";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Vision />
        <Works />
        <Tools />
        <Journey />
        <OpenSource />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
