import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, Github, Trophy } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';

export const Achievements: React.FC = () => {
  const codingProfiles = portfolioData.socialProfiles.filter(
    (p) => p.id === 'github' || p.id === 'leetcode'
  );

  return (
    <section
      id="achievements"
      className="border-b border-zinc-800/80 bg-[#09090b] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 / Achievements & Coding Profiles"
          title="Verified milestones & engineering practice."
          description="Problem-solving consistency, academic performance, and reported project benchmarks."
        />

        {/* Bento Metrics Grid */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioData.achievements.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#111114] p-6 transition-colors hover:border-zinc-700"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-3xl font-bold tracking-tight text-lime-400">
                    {item.metric}
                  </span>
                  <Trophy className="h-4 w-4 text-zinc-600" />
                </div>
                <h3 className="mt-3 font-display text-base font-semibold text-zinc-100">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                  {item.context}
                </p>
              </div>

              {(item.link || item.editableNote) && (
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-zinc-800/70 pt-3.5 text-xs">
                  {item.link ? (
                    <a
                      href={item.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-lime-300 transition-colors hover:text-lime-200"
                    >
                      <span>{item.link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span />
                  )}
                  {item.editableNote && (
                    <span className="font-mono text-[10px] text-zinc-500">
                      Editable in config
                    </span>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Coding Profiles Strip */}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {codingProfiles.map((profile) => {
            const Icon = profile.id === 'github' ? Github : Code2;
            return (
              <a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-zinc-800/90 bg-[#111114] p-5 transition-all hover:border-lime-400/40"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-lime-400 transition-colors group-hover:border-lime-400/40">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display text-base font-semibold text-zinc-100">
                        {profile.name}
                      </span>
                      <span className="font-mono text-xs text-lime-300">
                        {profile.handle}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-zinc-400">{profile.description}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime-400" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
