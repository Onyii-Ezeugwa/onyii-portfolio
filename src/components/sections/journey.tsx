import { GraduationCap, FlaskConical, BookOpen, Shield } from "lucide-react";

const timeline = [
  {
    icon: GraduationCap,
    title: "Graduate Research Assistant",
    org: "Prairie View A&M University",
    date: "Jan 2025 - Present",
    description:
      "Researching the impact of LLMs on engineering education by evaluating ChatGPT, Claude, Perplexity AI, and GitHub Copilot. Conducted AI bias analysis using IBM AIF360, and developed student resource guides for AI-assisted learning.",
  },
  {
    icon: Shield,
    title: "Secure Center Research",
    org: "Prairie View A&M University",
    date: "Jun 2025 - Aug 2025",
    description:
      "Built Python-based encryption tools, a custom network packet analyzer, and a password complexity checker. Conducted vulnerability assessments using Wireshark, Nmap, Kali Linux, and PowerShell.",
  },
  {
    icon: FlaskConical,
    title: "M.S. Computer Information Systems",
    org: "Prairie View A&M University",
    date: "Expected Dec 2026",
    description:
      "Pursuing advanced coursework in C++, Data Communication, Cloud Application Security, Database Management Systems, and Data Structures & Algorithms. Maintaining a 4.0 GPA.",
  },
  {
    icon: BookOpen,
    title: "B.S. Applied Parasitology & Entomology",
    org: "Nnamdi Azikiwe University",
    date: "Dec 2023",
    description:
      "Completed a rigorous science program that built strong analytical, research, and problem-solving foundations before transitioning into computer science and technology.",
  },
];

export function Journey() {
  return (
    <section id="journey" className="py-20 lg:py-28 bg-deep-purple text-white">
      <div className="mx-auto max-w-5xl px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold italic mb-4">
            Journey &amp; Research
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-wisteria/30 md:-translate-x-px" />

          <div className="space-y-12">
            {timeline.map((item, index) => {
              const Icon = item.icon;
              const isLeft = index % 2 === 0;
              return (
                <div
                  key={item.title}
                  className={`relative flex items-start gap-6 md:gap-0 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div
                    className={`hidden md:block md:w-1/2 ${
                      isLeft ? "md:pr-12 md:text-right" : "md:pl-12 md:text-left"
                    }`}
                  >
                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-wisteria/40 transition-colors">
                      <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                      <p className="text-sm text-plum mb-1">{item.org}</p>
                      <p className="text-xs text-white/50 mb-3">{item.date}</p>
                      <p className="text-sm text-white/70 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 flex-shrink-0 w-12 h-12 rounded-full bg-wisteria/20 border-2 border-wisteria flex items-center justify-center md:absolute md:left-1/2 md:-translate-x-1/2">
                    <Icon size={18} className="text-wisteria" />
                  </div>

                  <div className="md:hidden flex-1">
                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                      <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                      <p className="text-sm text-plum mb-1">{item.org}</p>
                      <p className="text-xs text-white/50 mb-3">{item.date}</p>
                      <p className="text-sm text-white/70 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="hidden md:block md:w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
