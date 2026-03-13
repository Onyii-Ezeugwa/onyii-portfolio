import { Github, Cloud, Code } from "lucide-react";

export function OpenSource() {
  return (
    <section className="py-20 lg:py-28 bg-secondary/50">
      <div className="mx-auto max-w-5xl px-6 lg:px-12">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-border/50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-deep-purple mb-4">
                Open Source Pulse
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                From AI-powered platforms to security tools, my projects live on GitHub.
                I&apos;m AWS Cloud Security Foundations certified, with ongoing research
                in AI and education.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://github.com/Onyii-Ezeugwa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-muted-purple hover:text-wisteria transition-colors"
                >
                  <Github size={16} />
                  View GitHub Profile
                </a>
                <a
                  href="https://www.credly.com/badges/23417fef-3f4b-4319-89b5-df15be5a7dc7/public_url"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-muted-purple hover:text-wisteria transition-colors"
                >
                  <Cloud size={16} />
                  AWS Badge
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-alabaster-2/50">
                <Code size={20} className="text-muted-purple mb-2" />
                <span className="text-2xl md:text-3xl font-bold text-deep-purple">5+</span>
                <span className="text-xs text-muted-foreground mt-1">Repositories</span>
              </div>
              <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-alabaster-2/50">
                <Cloud size={20} className="text-muted-purple mb-2" />
                <span className="text-lg md:text-xl font-bold text-deep-purple">AWS</span>
                <span className="text-xs text-muted-foreground mt-1 leading-tight">
                  Cloud Security Foundations
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
