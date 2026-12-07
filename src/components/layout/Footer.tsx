import React from 'react';
import { ArrowUpRight, Code2, Github, Linkedin } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export const Footer: React.FC = () => {
  const { identity, socialProfiles, otherRepositories } = portfolioData;

  const iconMap = {
    github: Github,
    linkedin: Linkedin,
    leetcode: Code2,
  };

  return (
    <footer className="border-t border-zinc-800/80 bg-[#070709]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="font-display text-lg font-semibold text-zinc-100">
              {identity.name}
            </div>
            <p className="mt-1 font-mono text-xs text-lime-400">
              {identity.positioning.join(' | ')}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              {identity.degreeShort} at {identity.university} ({identity.duration}). Focused on
              practical ML systems, Edge AI inference, and reliable software engineering.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              Additional Repositories
            </h3>
            <ul className="mt-3 space-y-2.5">
              {otherRepositories.map((repo) => (
                <li key={repo.url}>
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-start gap-1.5 text-sm text-zinc-300 transition-colors hover:text-lime-300"
                  >
                    <span>{repo.name}</span>
                    <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime-400" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              Profiles
            </h3>
            <div className="mt-3 flex flex-col gap-2.5">
              {socialProfiles.map((profile) => {
                const Icon = iconMap[profile.id];
                return (
                  <a
                    key={profile.id}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-lg border border-zinc-800/90 bg-zinc-900/50 px-3 py-2 text-sm text-zinc-300 transition-colors hover:border-lime-400/40 hover:text-white"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Icon className="h-4 w-4 text-lime-400" />
                      <span>{profile.name}</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-zinc-800/70 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {identity.name}. Built with React, TypeScript, Tailwind CSS & Framer Motion.
          </p>
          <p className="font-mono text-[11px] text-zinc-500">
            Content driven by <code className="text-zinc-400">src/data/portfolioData.ts</code>
          </p>
        </div>
      </div>
    </footer>
  );
};
