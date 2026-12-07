import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  Code2,
  Database,
  Layout,
  Server,
  Smartphone,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  languages: Code2,
  'ai-ml': Brain,
  genai: Sparkles,
  frontend: Layout,
  backend: Server,
  android: Smartphone,
  databases: Database,
  tools: Wrench,
};

export const Skills: React.FC = () => {
  const [selectedGroup, setSelectedGroup] = useState<string>('all');

  const visibleCategories =
    selectedGroup === 'all'
      ? portfolioData.skills
      : portfolioData.skills.filter((c) => c.id === selectedGroup);

  return (
    <section id="skills" className="border-b border-zinc-800/80 bg-[#0b0b0e] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="02 / Technical Stack"
            title="Tools, frameworks, and runtimes across the stack."
            description="Organized by engineering domain — from model training and local LLM tooling to backend APIs and offline Android development."
          />

          {/* Compact Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedGroup('all')}
              className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                selectedGroup === 'all'
                  ? 'border-lime-400/50 bg-lime-400/10 text-lime-300'
                  : 'border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
              }`}
            >
              All ({portfolioData.skills.length})
            </button>
            {portfolioData.skills.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedGroup(cat.id)}
                className={`rounded-lg border px-2.5 py-1.5 font-mono text-xs transition-colors ${
                  selectedGroup === cat.id
                    ? 'border-lime-400/50 bg-lime-400/10 text-lime-300'
                    : 'border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                }`}
              >
                {cat.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            const isHighlighted = category.id === 'ai-ml' || category.id === 'genai';
            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                  isHighlighted
                    ? 'border-zinc-700/80 bg-[#121317] hover:border-lime-400/40'
                    : 'border-zinc-800/90 bg-[#101013] hover:border-zinc-700'
                } ${
                  selectedGroup !== 'all' ? 'md:col-span-2 lg:col-span-4' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-widest text-zinc-500">
                      {category.eyebrow}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-lime-400">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-base font-semibold text-zinc-100">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    {category.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-zinc-800/70 pt-4">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-zinc-800/90 bg-zinc-950/90 px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:border-lime-400/35 hover:text-lime-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
