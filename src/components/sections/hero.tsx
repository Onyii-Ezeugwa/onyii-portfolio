"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-muted-purple mb-4">
                AI Research &bull; Systems &bull; Security
              </p>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.1] text-deep-purple">
                Modern{" "}
                <span className="italic text-wisteria">Systems</span> &amp;{" "}
                <br className="hidden sm:block" />
                AI.
              </h1>
            </div>
            <p className="text-base lg:text-lg text-muted-foreground max-w-lg leading-relaxed">
              I&apos;m Onyinyechi Ezeugwa, a Computer Information Systems graduate
              student at Prairie View A&amp;M University. I research AI across engineering disciplines,
              build intelligent tools, and design secure systems that bridge technology
              and real-world impact.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="bg-deep-purple hover:bg-deep-purple/90 text-white rounded-full px-8 gap-2"
                onClick={() => {
                  const link = document.createElement("a");
                  link.href = "/Ezeugwa_Onyinyechi_Resume.pdf";
                  link.download = "Ezeugwa_Onyinyechi_Resume.pdf";
                  link.click();
                }}
              >
                <Download size={16} />
                Download CV
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-8 gap-2 border-deep-purple/20 hover:bg-thistle/30"
                onClick={() => {
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Contact Me
                <ArrowRight size={16} />
              </Button>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-72 h-96 md:w-80 md:h-[28rem] lg:w-96 lg:h-[32rem]">
              <div className="absolute inset-0 bg-deep-purple rounded-3xl overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/portrait.png"
                  alt="Onyinyechi Ezeugwa"
                  className="w-full h-full object-cover object-[center_95%]"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-plum/40 rounded-2xl -z-10" />
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-wisteria/30 rounded-xl -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
