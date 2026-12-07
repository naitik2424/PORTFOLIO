import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  FlaskConical,
  Github,
  Maximize2,
  X,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Badge } from '../components/ui/Badge';
import { ArchitectureDiagram } from '../components/ui/ArchitectureDiagram';
import { ProjectScreenshot } from '../types/portfolio';

export const ProjectCaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [lightbox, setLightbox] = useState<ProjectScreenshot | null>(null);

  const projects = portfolioData.projects;
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? projects[projectIndex] : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [slug]);

  if (!project) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold text-zinc-100">
          Case study not found
        </h1>
        <p className="mt-3 text-sm text-zinc-400">
          The requested project route does not match an entry in portfolioData.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-lime-400 px-5 py-2.5 text-sm font-semibold text-zinc-950"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>
      </main>
    );
  }

  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  return (
    <main className="bg-[#09090b] pb-24 pt-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Back Breadcrumb */}
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-lime-400/40 hover:text-lime-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Projects</span>
        </Link>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-8 border-b border-zinc-800/80 pb-8"
        >
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">{project.category}</Badge>
            <Badge variant="muted">{project.statusLabel}</Badge>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 text-lg font-medium text-lime-300 sm:text-xl">
            {project.subtitle}
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-300">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-lime-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-lime-300"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Open Live Demo</span>
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-lime-400/40 hover:text-lime-200"
            >
              <Github className="h-4 w-4" />
              <span>View GitHub Repository</span>
            </a>
          </div>
        </motion.header>

        {/* Highlight Metrics Strip */}
        <section className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {project.highlightMetrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-zinc-800/90 bg-[#111114] p-4"
            >
              <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                {m.label}
              </div>
              <div className="mt-1 font-display text-xl font-bold text-lime-300">
                {m.value}
              </div>
            </div>
          ))}
        </section>

        {/* Problem & Proposed Solution */}
        <section className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-zinc-800/90 bg-[#111114] p-6">
            <div className="font-mono text-xs uppercase tracking-wider text-lime-400">
              01 / Problem Statement
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {project.caseStudy.problemStatement}
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-800/90 bg-[#111114] p-6">
            <div className="font-mono text-xs uppercase tracking-wider text-lime-400">
              02 / Proposed Solution
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {project.caseStudy.proposedSolution}
            </p>
          </div>
        </section>

        {/* Architecture Diagram */}
        <section className="mt-10">
          <div className="mb-3 font-mono text-xs uppercase tracking-wider text-lime-400">
            03 / System Architecture
          </div>
          <ArchitectureDiagram
            nodes={project.caseStudy.architectureNodes}
            flow={project.caseStudy.architectureFlow}
            summary={project.caseStudy.architectureSummary}
          />
        </section>

        {/* Technology Stack & Development Workflow */}
        <section className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-zinc-800/90 bg-[#111114] p-6 lg:col-span-5">
            <div className="font-mono text-xs uppercase tracking-wider text-lime-400">
              04 / Technology Stack
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1.5 font-mono text-xs text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-800/90 bg-[#111114] p-6 lg:col-span-7">
            <div className="font-mono text-xs uppercase tracking-wider text-lime-400">
              05 / Development Workflow
            </div>
            <ol className="mt-4 space-y-3">
              {project.caseStudy.developmentWorkflow.map((step, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 font-mono text-[10px] text-lime-400">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Features */}
        <section className="mt-10">
          <div className="mb-4 font-mono text-xs uppercase tracking-wider text-lime-400">
            06 / Features &amp; Implementation Status
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {project.caseStudy.features.map((feat) => {
              const status = feat.status ?? 'implemented';
              return (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-zinc-800/90 bg-[#111114] p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-zinc-100">
                      {feat.title}
                    </h3>
                    {status === 'implemented' && (
                      <Badge variant="accent">
                        <CheckCircle2 className="h-3 w-3" />
                        Implemented
                      </Badge>
                    )}
                    {status === 'in-development' && (
                      <Badge variant="amber">
                        <Clock className="h-3 w-3" />
                        In Development
                      </Badge>
                    )}
                    {status === 'prototype' && (
                      <Badge variant="muted">
                        <FlaskConical className="h-3 w-3" />
                        Prototype
                      </Badge>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Engineering Benchmarks */}
        <section className="mt-10">
          <div className="mb-4 font-mono text-xs uppercase tracking-wider text-lime-400">
            07 / Engineering Benchmarks &amp; Reported Metrics
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {project.caseStudy.benchmarks.map((b) => (
              <div
                key={b.label}
                className="rounded-2xl border border-zinc-800/90 bg-[#111114] p-5"
              >
                <div className="font-mono text-xs text-zinc-500">{b.label}</div>
                <div className="mt-1 font-display text-2xl font-bold text-lime-300">
                  {b.value}
                </div>
                {b.note && (
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">{b.note}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Screenshots Gallery (if real repository screenshots exist) */}
        {project.screenshots.length > 0 && (
          <section className="mt-10">
            <div className="mb-4 font-mono text-xs uppercase tracking-wider text-lime-400">
              08 / Application Screenshots &amp; Artifacts
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {project.screenshots.map((shot) => (
                <div
                  key={shot.src}
                  className="group overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#111114]"
                >
                  <button
                    type="button"
                    onClick={() => setLightbox(shot)}
                    className="relative block w-full overflow-hidden bg-zinc-950 text-left"
                  >
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-950/85 px-2.5 py-1 font-mono text-[11px] text-zinc-200">
                      <Maximize2 className="h-3 w-3 text-lime-400" />
                      <span>Expand</span>
                    </span>
                  </button>
                  <div className="border-t border-zinc-800/80 p-3.5 text-xs text-zinc-400">
                    {shot.caption}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Caveats & Honest Engineering Scope */}
        {project.caseStudy.caveatsAndScope.length > 0 && (
          <section className="mt-10">
            <div className="rounded-2xl border border-amber-400/25 bg-amber-400/[0.05] p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-amber-300">
                <AlertTriangle className="h-4 w-4" />
                <span>Scope, Limitations &amp; Engineering Notes</span>
              </div>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-amber-100/85">
                {project.caseStudy.caveatsAndScope.map((caveat, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                    <span>{caveat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Prev / Next Case Study Navigation */}
        <nav
          aria-label="Case study pagination"
          className="mt-14 grid gap-4 border-t border-zinc-800/80 pt-8 sm:grid-cols-2"
        >
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.slug}`}
              className="group rounded-2xl border border-zinc-800/90 bg-[#111114] p-5 transition-colors hover:border-lime-400/40"
            >
              <div className="flex items-center gap-1.5 font-mono text-xs text-zinc-500">
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Previous Case Study</span>
              </div>
              <div className="mt-1.5 font-display text-lg font-semibold text-zinc-100 group-hover:text-lime-300">
                {prevProject.title}
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="group rounded-2xl border border-zinc-800/90 bg-[#111114] p-5 text-right transition-colors hover:border-lime-400/40"
            >
              <div className="flex items-center justify-end gap-1.5 font-mono text-xs text-zinc-500">
                <span>Next Case Study</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
              <div className="mt-1.5 font-display text-lg font-semibold text-zinc-100 group-hover:text-lime-300">
                {nextProject.title}
              </div>
            </Link>
          )}
        </nav>
      </div>

      {/* Screenshot Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded-2xl border border-zinc-700 bg-[#111114]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close screenshot preview"
              onClick={() => setLightbox(null)}
              className="absolute right-3 top-3 z-10 rounded-lg border border-zinc-700 bg-zinc-950/90 p-2 text-zinc-200 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-h-[78vh] w-full object-contain bg-zinc-950"
            />
            <div className="border-t border-zinc-800 px-5 py-3 text-sm text-zinc-300">
              {lightbox.caption}
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
