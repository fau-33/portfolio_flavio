import { useMemo, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import {
  allProjects,
  featuredProjects,
  projectCategoryLabels,
  projectsByCategory,
  type Project,
  type ProjectCategory,
} from '../data/portfolio';

type FilterKey = 'destaques' | 'todos' | ProjectCategory;

const filterOptions: { key: FilterKey; label: string; count: number }[] = [
  { key: 'destaques', label: 'Destaques', count: featuredProjects.length },
  { key: 'todos', label: 'Todos', count: allProjects.length },
  { key: 'frontend', label: projectCategoryLabels.frontend, count: projectsByCategory.frontend.length },
  { key: 'backend', label: projectCategoryLabels.backend, count: projectsByCategory.backend.length },
  { key: 'fundamentos', label: projectCategoryLabels.fundamentos, count: projectsByCategory.fundamentos.length },
  { key: 'python', label: projectCategoryLabels.python, count: projectsByCategory.python.length },
];

const techKeywords: { match: RegExp; tag: string }[] = [
  { match: /next\.js/i, tag: 'Next.js' },
  { match: /react/i, tag: 'React' },
  { match: /typescript/i, tag: 'TypeScript' },
  { match: /redux/i, tag: 'Redux' },
  { match: /node\.js/i, tag: 'Node.js' },
  { match: /sequelize/i, tag: 'Sequelize' },
  { match: /mysql/i, tag: 'MySQL' },
  { match: /\bjwt\b/i, tag: 'JWT' },
  { match: /api|swapi|rest/i, tag: 'REST API' },
  { match: /python/i, tag: 'Python' },
  { match: /html5|html/i, tag: 'HTML5' },
  { match: /css3|css modules|css/i, tag: 'CSS3' },
  { match: /javascript/i, tag: 'JavaScript' },
];

function extractTags(project: Project): string[] {
  const source = `${project.title} ${project.description}`;
  const found = techKeywords
    .filter((entry) => entry.match.test(source))
    .map((entry) => entry.tag);

  if (found.length === 0) {
    return [projectCategoryLabels[project.category]];
  }
  return Array.from(new Set(found)).slice(0, 4);
}

function formatIndex(index: number): string {
  return String(index + 1).padStart(2, '0');
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('destaques');
  const [hoveredArchiveId, setHoveredArchiveId] = useState<string | null>(null);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'destaques') return featuredProjects;
    if (activeFilter === 'todos') return allProjects;
    return projectsByCategory[activeFilter];
  }, [activeFilter]);

  const spotlightProjects = useMemo(() => {
    // Prioritize projects with live demos for the editorial showcase spread
    const withLive = visibleProjects.filter((p) => Boolean(p.liveLink));
    const withoutLive = visibleProjects.filter((p) => !p.liveLink);
    return [...withLive, ...withoutLive].slice(0, 4);
  }, [visibleProjects]);

  const archiveProjects = useMemo(() => {
    const spotlightIds = new Set(spotlightProjects.map((p) => p.id));
    return visibleProjects.filter((p) => !spotlightIds.has(p.id));
  }, [visibleProjects, spotlightProjects]);

  const activePreviewProject = useMemo(() => {
    if (!archiveProjects.length) return null;
    return archiveProjects.find((p) => p.id === hoveredArchiveId) ?? archiveProjects[0];
  }, [archiveProjects, hoveredArchiveId]);

  return (
    <section id="projetos" className="border-b border-white/[0.09] py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Section header */}
        <div
          data-reveal="clip"
          className="grid grid-cols-1 gap-8 border-b border-white/[0.09] pb-10 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <p className="font-mono text-[0.74rem] uppercase tracking-[0.14em] text-[#E8A317]">
              01 // PROJETOS
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold leading-[0.98] tracking-[-0.035em] text-[#F2F2F0] sm:text-5xl md:text-6xl">
              Arquivo de obras selecionadas
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm leading-relaxed text-[#8A8F98] lg:ml-auto lg:max-w-[42ch]">
              Aplicações web, interfaces em React/TypeScript, APIs RESTful e algoritmos em Python
              publicados em produção e código aberto.
            </p>
          </div>
        </div>

        {/* Category Filter Rail */}
        <div
          className="flex flex-wrap items-center gap-2 border-b border-white/[0.09] py-5"
          role="tablist"
          aria-label="Filtrar projetos por categoria"
        >
          {filterOptions.map((option) => {
            const isActive = activeFilter === option.key;
            return (
              <button
                key={option.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveFilter(option.key);
                  setHoveredArchiveId(null);
                }}
                className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] transition-colors duration-200 ${
                  isActive
                    ? 'border-[#E8A317] bg-[#E8A317] font-semibold text-[#0B0C0E]'
                    : 'border-white/12 bg-transparent text-[#8A8F98] hover:border-white/30 hover:text-[#F2F2F0]'
                }`}
              >
                <span>{option.label}</span>
                <span className={isActive ? 'text-[#0B0C0E]/75' : 'text-[#8A8F98]/70'}>
                  {String(option.count).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Editorial Spotlight — Asymmetric alternating spreads */}
        <div className="divide-y divide-white/[0.09]">
          {spotlightProjects.map((project, idx) => {
            const tags = extractTags(project);
            const reverse = idx % 2 === 1;

            return (
              <article
                key={project.id}
                data-reveal="clip"
                className="group grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:items-center lg:gap-12"
              >
                {/* Media Frame */}
                <div
                  className={`relative overflow-hidden border border-white/[0.09] bg-[#121418] lg:col-span-7 ${
                    reverse ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={project.imageUrl}
                      alt={`Prévia do projeto ${project.title}`}
                      loading="lazy"
                      className="h-full w-full object-cover grayscale-[35%] transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#121418] px-4 py-2.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#8A8F98]">
                    <span>FIG.{formatIndex(idx)}</span>
                    <span>{projectCategoryLabels[project.category]}</span>
                  </div>
                </div>

                {/* Editorial Dossier */}
                <div
                  className={`flex flex-col justify-between lg:col-span-5 ${
                    reverse ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-[#8A8F98]">
                      <span className="text-[#E8A317]">{formatIndex(idx)}</span>
                      <span className="h-px w-8 bg-white/15" aria-hidden="true" />
                      <span>{projectCategoryLabels[project.category]}</span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold leading-[1.05] tracking-[-0.03em] text-[#F2F2F0] transition-colors duration-200 group-hover:text-[#E8A317] sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="mt-4 max-w-[48ch] text-[0.96rem] leading-[1.68] text-[#9BA1AB]">
                      {project.description}
                    </p>

                    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tecnologias utilizadas">
                      {tags.map((tag) => (
                        <li
                          key={tag}
                          className="border border-white/12 bg-[#121418] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[#C8CDD6]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 bg-[#F2F2F0] px-4 py-2.5 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#0B0C0E] transition-colors duration-200 hover:bg-[#E8A317]"
                      >
                        <span>Abrir demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <a
                      href={project.repoLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 border border-white/15 px-4 py-2.5 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#F2F2F0] transition-colors duration-200 hover:border-[#E8A317] hover:text-[#E8A317]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Repositório</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Architectural Index Ledger for remaining projects in filter */}
        {archiveProjects.length > 0 && (
          <div className="mt-12 border-t border-white/[0.09] pt-12">
            <div className="mb-6 flex items-baseline justify-between">
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#8A8F98]">
                Índice completo — {archiveProjects.length} registros adicionais
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-8">
                {archiveProjects.map((project, idx) => {
                  const rowNumber = formatIndex(spotlightProjects.length + idx);
                  const tags = extractTags(project);
                  const isPreviewed = activePreviewProject?.id === project.id;

                  return (
                    <div
                      key={project.id}
                      onMouseEnter={() => setHoveredArchiveId(project.id)}
                      onFocus={() => setHoveredArchiveId(project.id)}
                      className={`group grid grid-cols-1 gap-4 py-5 transition-colors duration-200 sm:grid-cols-12 sm:items-center ${
                        isPreviewed ? 'bg-[#121418]/90 px-3 -mx-3' : ''
                      }`}
                    >
                      <div className="flex items-baseline gap-4 sm:col-span-5">
                        <span className="font-mono text-[0.72rem] text-[#8A8F98] transition-colors group-hover:text-[#E8A317]">
                          {rowNumber}
                        </span>
                        <div>
                          <h4 className="font-display text-lg font-bold tracking-[-0.02em] text-[#F2F2F0] transition-transform duration-200 group-hover:translate-x-1">
                            {project.title}
                          </h4>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#8A8F98]">
                            {project.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5 sm:col-span-4">
                        {tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="border border-white/10 px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-[#9BA1AB]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3 sm:col-span-3 sm:justify-end">
                        <a
                          href={project.repoLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-[#8A8F98] transition-colors hover:text-[#F2F2F0]"
                          aria-label={`Repositório GitHub de ${project.title}`}
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Código</span>
                        </a>
                        {project.liveLink && (
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-[#E8A317] transition-colors hover:text-[#F2F2F0]"
                            aria-label={`Demo ao vivo de ${project.title}`}
                          >
                            <span>Demo</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Sticky Preview Monitor on Desktop */}
              {activePreviewProject && (
                <aside className="hidden lg:col-span-4 lg:block">
                  <div className="sticky top-24 border border-white/[0.09] bg-[#121418]">
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08]">
                      <img
                        src={activePreviewProject.imageUrl}
                        alt={`Prévia de ${activePreviewProject.title}`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#E8A317]">
                        {projectCategoryLabels[activePreviewProject.category]}
                      </p>
                      <h4 className="mt-2 font-display text-xl font-bold tracking-[-0.025em] text-[#F2F2F0]">
                        {activePreviewProject.title}
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-[#8A8F98]">
                        {activePreviewProject.description}
                      </p>
                    </div>
                  </div>
                </aside>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
