import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, LineChart } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';
import { Badge } from '../ui/Badge';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="border-b border-zinc-800/80 bg-[#0b0b0e] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 / Experience"
          title="Internship experience & applied ML work."
          description="Hands-on machine learning and NLP engineering experience with associated dataset benchmarks."
        />

        <div className="mt-12 space-y-6">
          {portfolioData.experience.map((exp) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl border border-zinc-800/90 bg-[#111114] p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-6 sm:flex-row sm:items-center">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-lime-400/30 bg-lime-400/10 text-lime-400">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-zinc-100">
                      {exp.role}
                    </h3>
                    <div className="mt-0.5 text-sm font-medium text-lime-300">
                      {exp.organization}
                    </div>
                  </div>
                </div>

                <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1.5 font-mono text-xs text-zinc-300">
                  <Calendar className="h-3.5 w-3.5 text-lime-400" />
                  <span>{exp.duration}</span>
                </div>
              </div>

              <p className="mt-6 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                {exp.summary}
              </p>

              <div className="mt-8 grid gap-6 lg:grid-cols-12">
                {/* Experience & Associated Work */}
                <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-5 lg:col-span-6">
                  <div className="mb-3 font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Experience &amp; Associated Work
                  </div>
                  <ul className="space-y-2.5">
                    {exp.workAreas.map((area) => (
                      <li
                        key={area}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime-400" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Associated Project Results */}
                <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-5 lg:col-span-6">
                  <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
                    <LineChart className="h-3.5 w-3.5 text-lime-400" />
                    <span>Associated Project Results</span>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {exp.associatedResults.map((res) => (
                      <div
                        key={res.label}
                        className="rounded-xl border border-zinc-800/90 bg-[#111115] p-4"
                      >
                        <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                          {res.label}
                        </div>
                        <div className="mt-1 font-display text-xl font-bold text-lime-400">
                          {res.metric}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                          {res.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <Badge key={tech} variant="muted">
                    {tech}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
