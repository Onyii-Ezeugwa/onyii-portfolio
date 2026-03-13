import {
  Code,
  FileCode2,
  Coffee,
  Globe,
  Paintbrush,
  Database,
  Table,
  Terminal,
  Activity,
  Radar,
  Skull,
  ServerCrash,
  MonitorSmartphone,
  TerminalSquare,
  Bug,
  ShieldCheck,
  Lock,
  Building2,
  KeyRound,
  Settings,
  AlertTriangle,
  Brain,
  BarChart3,
  LayoutDashboard,
  FileSpreadsheet,
  GitBranch,
  Github,
  Repeat,
  Cloud,
  type LucideIcon,
} from "lucide-react";

const categories: {
  title: string;
  tools: { name: string; icon: LucideIcon }[];
}[] = [
  {
    title: "Programming",
    tools: [
      { name: "Python", icon: Code },
      { name: "C++", icon: FileCode2 },
      { name: "Java", icon: Coffee },
      { name: "HTML", icon: Globe },
      { name: "CSS", icon: Paintbrush },
      { name: "MySQL", icon: Database },
      { name: "SQL", icon: Table },
      { name: "Shell Scripting", icon: Terminal },
    ],
  },
  {
    title: "Security Tools",
    tools: [
      { name: "Wireshark", icon: Activity },
      { name: "Nmap", icon: Radar },
      { name: "Kali Linux", icon: Skull },
      { name: "Metasploit", icon: ServerCrash },
      { name: "PuTTY", icon: MonitorSmartphone },
      { name: "PowerShell", icon: TerminalSquare },
      { name: "Burp Suite", icon: Bug },
    ],
  },
  {
    title: "Security Domains",
    tools: [
      { name: "Network Security", icon: ShieldCheck },
      { name: "Cryptography", icon: Lock },
      { name: "Security Architecture", icon: Building2 },
      { name: "Access Control", icon: KeyRound },
      { name: "Operations Security", icon: Settings },
      { name: "Risk Assessment", icon: AlertTriangle },
    ],
  },
  {
    title: "Other",
    tools: [
      { name: "AI & LLMs", icon: Brain },
      { name: "Data Analysis", icon: BarChart3 },
      { name: "Power BI", icon: LayoutDashboard },
      { name: "MS Office", icon: FileSpreadsheet },
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: Github },
      { name: "Agile", icon: Repeat },
      { name: "AWS", icon: Cloud },
    ],
  },
];

export function Tools() {
  return (
    <section id="tools" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-deep-purple">
            Tools &amp; Technologies
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <div key={category.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-purple mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.tools.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <span
                      key={tool.name}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-1.5 text-sm text-deep-purple transition-colors hover:bg-thistle/30 hover:border-plum/40"
                    >
                      <Icon size={14} className="text-wisteria shrink-0" />
                      {tool.name}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
