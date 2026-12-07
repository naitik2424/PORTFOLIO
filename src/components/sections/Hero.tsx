import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Cpu,
  Download,
  Github,
  GraduationCap,
  Info,
  Linkedin,
  MapPin,
  Network,
  Sparkles,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

const PIPELINE_NODES = [
  {
    id: 'vision',
    tag: 'EDGE VISION',
    title: 'DR Screen',
    detail: 'MobileNetV3-Small • ONNX CPU (~1.3 ms)',
    metrics: '1.52M params / 6.09 MB',
    x: '12%',
    y: '16%',
  },
  {
    id: 'solver',
    tag: 'ML + CP-SAT',
    title: 'RailSync AI',
    detail: 'Random Forest Risk → OR-Tools Scheduler',
    metrics: '1,600 records • 26 tests',
    x: '54%',
    y: '8%',
  },
  {
    id: 'mobile',
    tag: 'OFFLINE ANDROID',
    title: 'iTantra',
    detail: 'Bluetooth RFCOMM • AES-256-GCM • Sherpa-ONNX',
    metrics: '10 Indian Languages',
    x: '52%',
    y: '62%',
  },
  {
    id: 'agent',
    tag: 'LOCAL LLM AGENT',
    title: 'Ollama Assistant',
    detail: 'Qwen3 4B • Streaming Tool Execution Loop',
    metrics: 'MAX_STEPS = 5',
    x: '10%',
    y: '68%',
  },
];

export const Hero: React.FC = () => {
  const { identity, socialProfiles, resumeConfig } = portfolioData;
  const [selectedNode, setSelectedNode] = useState(PIPELINE_NODES[0]);
  const [resumeNotice, setResumeNotice] = useState(false);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleResumeClick = () => {
    if (resumeConfig.pdfUrl) {
      const link = document.createElement('a');
      link.href = resumeConfig.pdfUrl;
      link.download = 'Naitik_Kumar_Resume.pdf';
      link.click();
    } else {
      setResumeNotice((prev) => !prev);
    }
  };

  const socialIcons = {
    github: Github,
    linkedin: Linkedin,
    leetcode: Code2,
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-zinc-800/80 bg-[#09090b] pt-14 pb-20 sm:pt-20 sm:pb-28"
    >
      {/* Subtle grid + controlled radial lime wash */}
      <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-60" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(163,230,53,0.22) 0%, rgba(16,185,129,0.06) 45%, transparent 75%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Identity, Headline, CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Positioning Pills */}
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 font-mono text-xs text-lime-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime-400" />
                AI/ML Engineer
              </span>
              <span className="inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900/80 px-3 py-1 font-mono text-xs text-zinc-300">
                Software Developer
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 text-xs text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                Greater Noida, India
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {identity.heroHeadline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {identity.heroSubheading}
            </p>

            {/* Academic & Positioning Metadata Strip */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-zinc-800/80 py-3.5 text-sm text-zinc-300">
              <span className="inline-flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-lime-400" />
                <span>{identity.degreeShort}</span>
              </span>
              <span className="hidden text-zinc-700 sm:inline">•</span>
              <span className="text-zinc-400">{identity.university}</span>
              <span className="hidden text-zinc-700 sm:inline">•</span>
              <span className="font-mono text-xs text-lime-300">CGPA {identity.cgpa}</span>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleScrollTo('projects')}
                className="inline-flex items-center gap-2 rounded-xl bg-lime-400 px-5 py-3 text-sm font-semibold text-zinc-950 transition-all hover:bg-lime-300 focus:outline-none focus:ring-2 focus:ring-lime-400/50"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleResumeClick}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-zinc-900/90 px-5 py-3 text-sm font-medium text-zinc-100 transition-colors hover:border-lime-400/50 hover:text-lime-200"
              >
                <Download className="h-4 w-4 text-lime-400" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={() => handleScrollTo('contact')}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-transparent px-4 py-3 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-900/60 hover:text-white"
              >
                <span>Let&apos;s Connect</span>
              </button>
            </div>

            {resumeNotice && (
              <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-zinc-800 bg-zinc-900/90 p-3 text-xs text-zinc-300">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-lime-400" />
                <div>
                  <span className="font-medium text-zinc-100">Resume PDF Pending: </span>
                  {resumeConfig.unavailableMessage}
                </div>
              </div>
            )}

            {/* Social Links */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Profiles:
              </span>
              {socialProfiles.map((profile) => {
                const Icon = socialIcons[profile.id];
                return (
                  <a
                    key={profile.id}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={profile.name}
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-800/90 bg-zinc-900/50 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-lime-400/40 hover:text-lime-300"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{profile.name}</span>
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Interactive AI Engineering Topology Widget */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl border border-zinc-800/90 bg-[#101014]/95 p-5 shadow-2xl">
              {/* Top Bar */}
              <div className="mb-4 flex items-center justify-between border-b border-zinc-800/80 pb-3">
                <div className="flex items-center gap-2 font-mono text-xs text-zinc-300">
                  <Network className="h-4 w-4 text-lime-400" />
                  <span>intelligent-systems.topology</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 font-mono text-[10px] text-lime-300">
                  <Sparkles className="h-3 w-3" />
                  Interactive
                </span>
              </div>

              {/* Animated SVG Node Graph */}
              <div className="bg-dot-matrix relative h-64 overflow-hidden rounded-xl border border-zinc-800/80 bg-[#09090b] p-3">
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  viewBox="0 0 400 250"
                  fill="none"
                >
                  {/* Connecting edges between system nodes */}
                  <motion.path
                    d="M 95 65 C 165 65, 185 45, 255 45"
                    stroke="rgba(163, 230, 53, 0.35)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    animate={{ strokeDashoffset: [0, -16] }}
                    transition={{ repeat: Infinity, duration: 2.8, ease: 'linear' }}
                  />
                  <motion.path
                    d="M 275 75 C 275 115, 275 130, 270 165"
                    stroke="rgba(163, 230, 53, 0.35)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    animate={{ strokeDashoffset: [0, -16] }}
                    transition={{ repeat: Infinity, duration: 3.2, ease: 'linear' }}
                  />
                  <motion.path
                    d="M 95 75 C 125 125, 195 160, 235 178"
                    stroke="rgba(255, 255, 255, 0.14)"
                    strokeWidth="1.25"
                  />
                  <motion.path
                    d="M 90 185 C 145 185, 185 185, 225 182"
                    stroke="rgba(163, 230, 53, 0.28)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    animate={{ strokeDashoffset: [0, 16] }}
                    transition={{ repeat: Infinity, duration: 2.5, ease: 'linear' }}
                  />
                </svg>

                {PIPELINE_NODES.map((node) => {
                  const active = selectedNode.id === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNode(node)}
                      style={{ left: node.x, top: node.y }}
                      className={`absolute w-[42%] rounded-lg border px-2.5 py-2 text-left transition-all ${
                        active
                          ? 'z-10 border-lime-400/70 bg-zinc-900/95 shadow-[0_0_20px_rgba(163,230,53,0.12)]'
                          : 'border-zinc-800/90 bg-zinc-950/90 hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-mono text-[9px] tracking-wider text-lime-400">
                          {node.tag}
                        </span>
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            active ? 'bg-lime-400' : 'bg-zinc-600'
                          }`}
                        />
                      </div>
                      <div className="mt-0.5 font-display text-xs font-semibold text-zinc-100">
                        {node.title}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Node Telemetry Readout */}
              <div className="mt-4 rounded-xl border border-zinc-800/90 bg-zinc-950/80 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-lime-400" />
                    <span className="font-display text-sm font-semibold text-zinc-100">
                      {selectedNode.title}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-lime-300">
                    {selectedNode.metrics}
                  </span>
                </div>
                <p className="mt-1.5 font-mono text-xs text-zinc-400">
                  {selectedNode.detail}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
