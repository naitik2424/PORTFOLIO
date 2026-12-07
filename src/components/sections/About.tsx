import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Cpu, Layers, MapPin, Server } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';

const PILLAR_ICONS = [Cpu, Layers, Bot, Server];

export const About: React.FC = () => {
  const { identity } = portfolioData;

  return (
    <section id="about" className="border-b border-zinc-800/80 bg-[#09090b] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 / About"
          title="Building intelligent systems from model weights to shipping software."
          description="Focused on practical machine learning, edge inference, optimization pipelines, and clean backend engineering."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#111114] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-zinc-300">
              {identity.bioParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-zinc-800/80 pt-6 sm:grid-cols-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Location
                </div>
                <div className="mt-1 flex items-center gap-1.5 text-sm font-medium text-zinc-100">
                  <MapPin className="h-3.5 w-3.5 text-lime-400" />
                  <span>Greater Noida</span>
                </div>
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Degree
                </div>
                <div className="mt-1 text-sm font-medium text-zinc-100">
                  {identity.degreeShort}
                </div>
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Timeline
                </div>
                <div className="mt-1 font-mono text-sm font-medium text-zinc-100">
                  2024–2028
                </div>
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  CGPA
                </div>
                <div className="mt-1 font-mono text-sm font-semibold text-lime-400">
                  {identity.cgpa} / 10
                </div>
              </div>
            </div>
          </motion.div>

          {/* Engineering Focus Bento Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {identity.focusPillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="rounded-2xl border border-zinc-800/90 bg-[#111114]/90 p-5 transition-colors hover:border-zinc-700"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-lime-400">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-semibold text-zinc-100">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
