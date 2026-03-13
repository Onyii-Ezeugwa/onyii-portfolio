import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "ResumeWithOnyii",
    description:
      "An AI-powered resume analysis platform that provides instant feedback, ATS compatibility scores, and targeted improvement suggestions for job seekers.",
    tags: ["AI", "Full-Stack", "NLP"],
    image: "/images/project-resume.svg",
    color: "bg-plum/15",
    href: "https://resumewithonyii.lovable.app/",
  },
  {
    title: "Network Packet Analyzer",
    description:
      "A custom Python-based tool that inspects IP addresses, protocols, and payload data for network traffic analysis and security monitoring.",
    tags: ["Python", "Networking", "Security"],
    image: "/images/project-network.svg",
    color: "bg-alabaster/60",
  },
  {
    title: "Information Resource Management System",
    description:
      "A database-driven system using MySQL with ER diagrams, class diagrams, and system architecture to manage organizational data efficiently.",
    tags: ["MySQL", "Database", "Systems Design"],
    image: "/images/project-database.svg",
    color: "bg-thistle/30",
  },
  {
    title: "AI Bias Analysis Research",
    description:
      "Applied fairness evaluation techniques and the IBM AIF360 toolkit to reduce unfair prediction outcomes by 25% in experimental AI models.",
    tags: ["AI", "Python", "Research"],
    image: "/images/project-ai.svg",
    color: "bg-wisteria/15",
  },
];

export function Works() {
  return (
    <section id="works" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-deep-purple">
            Selected Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => {
            const Wrapper = project.href ? "a" : "div";
            const wrapperProps = project.href
              ? { href: project.href, target: "_blank" as const, rel: "noopener noreferrer" }
              : {};

            return (
              <Wrapper
                key={project.title}
                className="group cursor-pointer block"
                {...wrapperProps}
              >
                <div
                  className={`relative aspect-[4/3] rounded-2xl overflow-hidden mb-4 ${project.color}`}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-3/4 h-3/4 rounded-xl overflow-hidden shadow-lg">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>
                  {project.href && (
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowUpRight size={18} className="text-deep-purple" />
                    </div>
                  )}
                </div>
                <h3 className="font-semibold text-lg text-deep-purple mb-1 group-hover:text-wisteria transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="text-xs font-medium bg-thistle/30 text-muted-purple hover:bg-plum/20"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </Wrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
