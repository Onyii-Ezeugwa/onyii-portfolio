import { Brain, Code, Database } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const skills = [
  {
    icon: Brain,
    title: "AI & Research",
    description:
      "Evaluating LLMs, analyzing AI bias with IBM AIF360, and researching how AI tools transform engineering education.",
  },
  {
    icon: Code,
    title: "Software Development",
    description:
      "Building full-stack applications with Python, C++, and web technologies — from AI-powered platforms to portfolio sites.",
  },
  {
    icon: Database,
    title: "Systems & Data",
    description:
      "Designing database-driven systems, managing IT infrastructure, and applying data analysis with Power BI and SQL.",
  },
];

export function Vision() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-secondary/50">
      <div className="mx-auto max-w-4xl px-6 lg:px-12 text-center">
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-deep-purple mb-6">
          The Vision
        </h2>
        <p className="text-muted-foreground text-base lg:text-lg leading-relaxed max-w-2xl mx-auto mb-4">
          I believe technology should solve real problems. Whether it&apos;s building an
          AI-powered resume analyzer, researching how LLMs can support students, or
          designing secure information systems — I work at the intersection of intelligent
          tools and meaningful impact.
        </p>
        <p className="text-sm text-muted-purple/80 italic max-w-xl mx-auto mb-12">
          &ldquo;Great systems aren&apos;t just technical achievements&mdash;they&apos;re
          design philosophies. They start with empathy, flow through structure, and end
          with trust.&rdquo;
        </p>

        <Separator className="mb-16 bg-border" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.title}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-14 h-14 rounded-2xl bg-thistle/40 flex items-center justify-center mb-4 transition-colors group-hover:bg-wisteria/25">
                  <Icon size={24} className="text-muted-purple" />
                </div>
                <h3 className="font-semibold text-deep-purple mb-2">
                  {skill.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {skill.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
