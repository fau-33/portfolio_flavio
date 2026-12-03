import { ArrowDownRight, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { allProjects, featuredProjects, profile } from '../data/portfolio';
import HeroScene from './HeroScene';

interface HeroProps {
  onNavigate?: (hash: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const handleProjectsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('#projetos');
    }
  };

  return (
    <section
      id="topo"
      className="relative overflow-x-clip border-b border-white/[0.09] pt-24 pb-16 md:pt-28 md:pb-20"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="overflow-hidden">
              <p
                data-hero-reveal
                className="font-mono text-[0.74rem] uppercase tracking-[0.14em] text-[#8A8F98]"
              >
                {profile.greeting}
              </p>
            </div>

            <div className="mt-5 overflow-hidden">
              <h1
                data-hero-reveal
                className="font-display text-[clamp(3.25rem,8.2vw,6.85rem)] font-extrabold leading-[0.9] tracking-[-0.045em] text-[#F2F2F0]"
              >
                Flávio
                <br />
                Félix
              </h1>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/[0.09] pt-7 sm:grid-cols-12">
              <div className="sm:col-span-4">
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-[#E8A317]">
                  Full Stack Developer
                </p>
                <p className="mt-2 font-mono text-[0.72rem] tracking-[0.06em] text-[#8A8F98]">
                  {allProjects.length} projetos catalogados
                  <br />
                  {featuredProjects.length} em destaque
                </p>
              </div>

              <div className="sm:col-span-8">
                <p
                  data-hero-reveal
                  className="max-w-[54ch] text-[1.02rem] leading-[1.68] text-[#B8BDC6]"
                >
                  {profile.heroSummary}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#projetos"
                    onClick={handleProjectsClick}
                    className="group inline-flex items-center gap-3 bg-[#E8A317] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.11em] text-[#0B0C0E] transition-colors duration-200 hover:bg-[#F2F2F0]"
                  >
                    <span>Ver projetos</span>
                    <ArrowDownRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={profile.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-white/15 px-4 py-3.5 font-mono text-xs uppercase tracking-[0.1em] text-[#F2F2F0] transition-colors duration-200 hover:border-[#E8A317] hover:text-[#E8A317]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8A8F98]" aria-hidden="true" />
                  </a>

                  <a
                    href={profile.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-white/15 px-4 py-3.5 font-mono text-xs uppercase tracking-[0.1em] text-[#F2F2F0] transition-colors duration-200 hover:border-[#E8A317] hover:text-[#E8A317]"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8A8F98]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right reserved 3D stage column */}
          <div className="lg:col-span-5" data-hero-reveal>
            <HeroScene />
          </div>
        </div>
      </div>
    </section>
  );
}
