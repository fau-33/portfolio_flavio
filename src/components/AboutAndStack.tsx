import {
  Cloud,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Server,
  ShieldCheck,
  Triangle,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { profile, skills, type Skill, type SkillIconKey } from '../data/portfolio';

interface StackGroup {
  code: string;
  title: string;
  names: string[];
  gridClass: string;
}

const iconMap: Record<SkillIconKey, LucideIcon> = {
  cloud: Cloud,
  server: Server,
  triangle: Triangle,
  globe: Globe,
  workflow: Workflow,
  shield: ShieldCheck,
  cpu: Cpu,
  database: Database,
  layers: Layers,
  code: Code2,
};

const stackGroups: StackGroup[] = [
  {
    code: 'SYS.FE',
    title: 'Frontend & Interface',
    names: [
      'TypeScript',
      'JavaScript',
      'React',
      'Next.js',
      'Tailwind CSS',
      'TanStack Query',
      'HTML5',
      'CSS3',
    ],
    gridClass: 'grid-cols-2 sm:grid-cols-4',
  },
  {
    code: 'SYS.BE',
    title: 'Backend, APIs & Linguagens',
    names: [
      'Node.js',
      'NestJS',
      'Go',
      'Python',
      'FastAPI',
      'Java',
      'Spring Boot',
      'tRPC',
      'APIs REST & JWT',
    ],
    gridClass: 'grid-cols-2 sm:grid-cols-3',
  },
  {
    code: 'SYS.DB',
    title: 'Bancos de Dados & ORMs',
    names: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase', 'Supabase', 'Drizzle ORM'],
    gridClass: 'grid-cols-2 sm:grid-cols-3',
  },
  {
    code: 'SYS.CLOUD',
    title: 'Cloud, DevOps & IA',
    names: [
      'Docker',
      'Oracle Cloud (OCI)',
      'AWS',
      'Vercel',
      'Render',
      'Git & GitHub Actions',
      'Swagger / OpenAPI',
      'Agentes de IA & Gemini',
    ],
    gridClass: 'grid-cols-1 sm:grid-cols-2',
  },
];

function SkillIcon({ skill }: { skill: Skill }) {
  if (skill.iconUrl) {
    return (
      <img
        src={skill.iconUrl}
        alt=""
        loading="lazy"
        className="h-5 w-5 shrink-0 object-contain opacity-80 grayscale-[25%] transition-all duration-200 group-hover:opacity-100 group-hover:grayscale-0"
      />
    );
  }

  const Icon = skill.iconKey ? iconMap[skill.iconKey] : Cloud;
  return (
    <Icon
      className="h-4 w-4 shrink-0 text-[#8A8F98] transition-colors duration-200 group-hover:text-[#E8A317]"
      strokeWidth={1.6}
      aria-hidden="true"
    />
  );
}

export default function AboutAndStack() {
  const skillByName = new Map<string, Skill>(skills.map((skill) => [skill.name, skill]));

  return (
    <section id="sobre" className="border-b border-white/[0.09] py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div
          data-reveal="clip"
          className="grid grid-cols-1 gap-8 border-b border-white/[0.09] pb-10 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-6">
            <p className="font-mono text-[0.74rem] uppercase tracking-[0.14em] text-[#E8A317]">
              02 // SOBRE
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold leading-[0.98] tracking-[-0.035em] text-[#F2F2F0] sm:text-5xl">
              Perfil & Matriz Técnica
            </h2>
          </div>
          <div className="lg:col-span-6 lg:text-right">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-[#8A8F98]">
              Do conceito inicial ao deploy em produção
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Bio + Portrait Column */}
          <div className="lg:col-span-5" data-reveal="clip">
            <div className="flex items-start gap-6">
              <div className="relative h-28 w-28 shrink-0 overflow-hidden border border-white/15 bg-[#121418] sm:h-32 sm:w-32">
                <img
                  src={profile.avatarUrl}
                  alt={`Retrato de ${profile.name}`}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition-all duration-500 hover:grayscale-0"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-0 h-2.5 w-2.5 bg-[#E8A317]"
                />
              </div>

              <div className="pt-1">
                <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-[#F2F2F0]">
                  {profile.name}
                </h3>
                <p className="mt-1 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-[#8A8F98]">
                  Full Stack & AI Engineering
                </p>
                <a
                  href={profile.cvUrl}
                  download="Curriculo_Flavio_Felix.pdf"
                  className="mt-4 inline-block border-b border-[#E8A317] pb-0.5 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#F2F2F0] transition-colors hover:text-[#E8A317]"
                >
                  Currículo em PDF
                </a>
              </div>
            </div>

            <div className="mt-8 space-y-5 border-t border-white/[0.09] pt-8 text-[0.98rem] leading-[1.72] text-[#B8BDC6]">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className="max-w-[56ch]">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Right Technical Matrix Column */}
          <div className="lg:col-span-7" data-reveal="clip">
            <div className="space-y-6">
              {stackGroups.map((group) => {
                const groupSkills = group.names
                  .map((name) => skillByName.get(name))
                  .filter((item): item is Skill => Boolean(item));

                return (
                  <div key={group.code} className="border border-white/[0.09] bg-[#121418]">
                    <div className="flex items-center justify-between border-b border-white/[0.09] px-5 py-3">
                      <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[#F2F2F0]">
                        {group.title}
                      </h3>
                      <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#8A8F98]">
                        [{group.code}]
                      </span>
                    </div>

                    <ul className={`grid gap-px bg-white/[0.07] ${group.gridClass}`}>
                      {groupSkills.map((skill) => (
                        <li
                          key={skill.name}
                          className="group flex items-center gap-3 bg-[#121418] px-4 py-3.5 transition-colors duration-200 hover:bg-[#171A20]"
                        >
                          <SkillIcon skill={skill} />
                          <span className="font-mono text-xs tracking-[0.03em] text-[#D8DCE3] transition-colors group-hover:text-[#F2F2F0]">
                            {skill.name}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
