import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, ArrowRight } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-deep-purple leading-tight mb-6">
              Let&apos;s build something{" "}
              <span className="italic text-wisteria">exceptional.</span>
            </h2>
            <div className="space-y-4">
              <a
                href="mailto:oezeugwa@pvamu.edu"
                className="flex items-center gap-3 text-muted-foreground hover:text-deep-purple transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-thistle/30 flex items-center justify-center group-hover:bg-wisteria/20 transition-colors">
                  <Mail size={16} className="text-muted-purple" />
                </div>
                <span className="text-sm">oezeugwa@pvamu.edu</span>
              </a>
              <a
                href="https://www.linkedin.com/in/onyinyechi-ezeugwa-27b195323/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-deep-purple transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-thistle/30 flex items-center justify-center group-hover:bg-wisteria/20 transition-colors">
                  <Linkedin size={16} className="text-muted-purple" />
                </div>
                <span className="text-sm">Onyinyechi Ezeugwa</span>
              </a>
              <a
                href="https://github.com/Onyii-Ezeugwa"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-deep-purple transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-thistle/30 flex items-center justify-center group-hover:bg-wisteria/20 transition-colors">
                  <Github size={16} className="text-muted-purple" />
                </div>
                <span className="text-sm">Onyii-Ezeugwa</span>
              </a>
            </div>
          </div>

          <div className="flex md:justify-end">
            <Button
              size="lg"
              className="bg-deep-purple hover:bg-deep-purple/90 text-white rounded-full px-10 py-6 text-base gap-2"
            >
              Get In Touch
              <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
