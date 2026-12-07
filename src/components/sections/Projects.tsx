import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { Project, ProjectCategory } from '../../types/portfolio';
import { SectionHeading } from '../ui/SectionHeading';
import { Badge } from '../ui/Badge';
import { ArchitectureDiagram } from '../ui/ArchitectureDiagram';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Edge AI & Vision',
  'Optimization & ML',
  'Android & Systems',
  'NLP & Recommenders',
  'GenAI & Agents',
];

const ProjectLinks: React.FC<{ project: Project }> = ({ project }) => (
  <div className="flex flex-wrap items-center gap-2.5">
    <Link
      to={`/projects/${project.slug}`}
      className="inline-flex items-center gap-1.5 rounded-xl bg-lime-400 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-lime-300"
    >
      <span>Read Case Study</span>
      <ArrowRight className="h-3.5 w-3.5" />
    </Link>
    {project.liveUrl && (
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700/90 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-100 transition-colors hover:border-lime-400/40 hover:text-lime-200"
      >
        <ExternalLink className="h-3.5 w-3.5 text-lime-400" />
        <span>Live Demo</span>
      </a>
    )}
    <a
      href={project.repoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
    >
      <Github className="h-3.5 w-3.5" />
      <span>GitHub</span>
    </a>
  </div>
);

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return portfolioData.projects;
    return portfolioData.projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const flagship = portfolioData.projects.find((p) => p.tier === 'flagship');
  const featured = portfolioData.projects.filter((p) => p.tier === 'featured');
  const directory = portfolioData.projects.filter((p) => p.tier === 'directory');

  return (
    <section id="projects" className="border-b border-zinc-800/80 bg-[#09090b] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="03 / Featured Engineering & Directory"
            title="Systems designed, built, and documented."
            description="Prioritizing flagship Edge AI, constraint optimization, and offline Android systems alongside applied ML, NLP, and local LLM agent experiments."
          />

          {/* Category Filters */}
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Project categories">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? 'border-lime-400/50 bg-lime-400/10 text-lime-300'
                      : 'border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tiered Layout when viewing All */}
        {activeCategory === 'All' ? (
          <div className="mt-12 space-y-10">
            {/* 1. Flagship Spotlight: DR Screen */}
            {flagship && (
              <motion.article
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.45 }}
                className="relative overflow-hidden rounded-3xl border border-lime-400/30 bg-gradient-to-b from-[#131518] to-[#0e0f12] p-6 sm:p-8 lg:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accent">
                      <Sparkles className="h-3 w-3" />
                      Flagship Project
                    </Badge>
                    <Badge variant="default">{flagship.category}</Badge>
                  </div>
                  <span className="font-mono text-xs text-zinc-400">
                    {flagship.statusLabel}
                  </span>
                </div>

                <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-6">
                    <h3 className="font-display text-2xl font-bold text-zinc-50 sm:text-3xl">
                      {flagship.title}
                    </h3>
                    <p className="mt-1 text-base font-medium text-lime-300">
                      {flagship.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                      {flagship.shortDescription}
                    </p>

                    {/* Engineering Specs Grid */}
                    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {flagship.highlightMetrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-zinc-800/90 bg-zinc-950/80 p-3"
                        >
                          <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                            {m.label}
                          </div>
                          <div className="mt-1 font-display text-base font-bold text-lime-300">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Honest Prototype Disclaimer */}
                    <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-400/25 bg-amber-400/[0.06] p-3.5 text-xs leading-relaxed text-amber-200/90">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                      <span>
                        Academic screening prototype only. Current ONNX artifact uses an
                        un-fine-tuned 5-class head and is not clinically validated for medical
                        diagnosis.
                      </span>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {flagship.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7">
                      <ProjectLinks project={flagship} />
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <ArchitectureDiagram
                      nodes={flagship.caseStudy.architectureNodes}
                      flow={flagship.caseStudy.architectureFlow}
                      compact
                    />
                  </div>
                </div>
              </motion.article>
            )}

            {/* 2. Tier 1 Featured: RailSync AI & iTantra */}
            <div className="grid gap-6 lg:grid-cols-2">
              {featured.map((project, idx) => (
                <motion.article
                  key={project.slug}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#111114] p-6 transition-colors hover:border-zinc-700"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="accent">Featured System</Badge>
                      <span className="font-mono text-[11px] text-zinc-400">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-semibold text-zinc-100">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-lime-300">
                      {project.subtitle}
                    </p>

                    {/* Screenshot OR Honest Architecture Card */}
                    <div className="mt-5">
                      {project.screenshots.length > 0 ? (
                        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
                          <img
                            src={project.screenshots[0].src}
                            alt={project.screenshots[0].alt}
                            className="aspect-[16/9] w-full object-cover object-top"
                            loading="lazy"
                          />
                          <div className="flex items-center justify-between border-t border-zinc-800/80 bg-zinc-950/95 px-3 py-2 font-mono text-[11px] text-zinc-400">
                            <span>Actual Application Screenshot</span>
                            <span>{project.screenshots.length} views in case study</span>
                          </div>
                        </div>
                      ) : (
                        <div className="rounded-xl border border-zinc-800/90 bg-zinc-950/90 p-4">
                          <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-zinc-400">
                            <span className="inline-flex items-center gap-1.5">
                              <ShieldCheck className="h-3.5 w-3.5 text-lime-400" />
                              <span>Architecture Preview (No Fabricated Mockups)</span>
                            </span>
                            <span className="text-amber-300">Active Dev</span>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            {project.caseStudy.architectureNodes.map((n) => (
                              <div
                                key={n.id}
                                className="rounded-lg border border-zinc-800/80 bg-[#111115] p-2.5"
                              >
                                <div className="font-mono text-[10px] text-lime-400">
                                  {n.layer}
                                </div>
                                <div className="mt-0.5 text-xs font-semibold text-zinc-100">
                                  {n.label}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                      {project.shortDescription}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {project.highlightMetrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-lg border border-zinc-800/80 bg-zinc-950/70 px-3 py-2"
                        >
                          <div className="font-mono text-[10px] text-zinc-500">
                            {m.label}
                          </div>
                          <div className="mt-0.5 font-mono text-xs font-semibold text-zinc-100">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 7).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 7 && (
                        <span className="rounded border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-500">
                          +{project.technologies.length - 7} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-zinc-800/80 pt-5">
                    <ProjectLinks project={project} />
                  </div>
                </motion.article>
              ))}
            </div>

            {/* 3. Tier 2 Directory: Remaining Applied ML, NLP, & GenAI Projects */}
            <div>
              <div className="mb-5 flex items-center justify-between border-b border-zinc-800/80 pb-3">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
                  <Layers className="h-4 w-4 text-lime-400" />
                  <span>Applied ML, NLP &amp; AI Engineering Directory</span>
                </div>
                <span className="font-mono text-xs text-zinc-500">
                  {directory.length} Projects
                </span>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {directory.map((project, idx) => (
                  <DirectoryProjectCard key={project.slug} project={project} index={idx} />
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Filtered View */
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project, idx) => (
              <DirectoryProjectCard key={project.slug} project={project} index={idx} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

const DirectoryProjectCard: React.FC<{ project: Project; index: number }> = ({
  project,
  index,
}) => (
  <motion.article
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ duration: 0.35, delay: index * 0.05 }}
    className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#111114] p-6 transition-colors hover:border-zinc-700"
  >
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge variant={project.tier === 'flagship' ? 'accent' : 'default'}>
          {project.category}
        </Badge>
        <span className="font-mono text-[11px] text-zinc-500">
          {project.statusLabel}
        </span>
      </div>

      <h3 className="mt-4 font-display text-xl font-semibold text-zinc-100">
        {project.title}
      </h3>
      <p className="mt-0.5 text-xs font-medium text-lime-300">{project.subtitle}</p>

      {project.screenshots.length > 0 && (
        <div className="mt-4 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
          <img
            src={project.screenshots[0].src}
            alt={project.screenshots[0].alt}
            className="h-44 w-full object-cover object-top"
            loading="lazy"
          />
        </div>
      )}

      <p className="mt-3.5 text-sm leading-relaxed text-zinc-400">
        {project.shortDescription}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {project.highlightMetrics.slice(0, 4).map((m) => (
          <div
            key={m.label}
            className="rounded-lg border border-zinc-800/80 bg-zinc-950/70 px-3 py-2"
          >
            <div className="font-mono text-[10px] text-zinc-500">{m.label}</div>
            <div className="font-mono text-xs font-semibold text-zinc-100">{m.value}</div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>

    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/80 pt-4">
      <Link
        to={`/projects/${project.slug}`}
        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-lime-300 transition-colors hover:text-lime-200"
      >
        <span>Open Case Study</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>

      <div className="flex items-center gap-2">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-[11px] text-zinc-300 hover:border-lime-400/40 hover:text-lime-200"
          >
            <span>Live</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        )}
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-[11px] text-zinc-300 hover:border-zinc-700 hover:text-white"
        >
          <Github className="h-3 w-3" />
          <span>Code</span>
        </a>
      </div>
    </div>
  </motion.article>
);
