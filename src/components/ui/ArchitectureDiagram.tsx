import React, { useState } from 'react';
import { ArrowRight, Cpu, Layers } from 'lucide-react';
import { ArchitectureNode } from '../../types/portfolio';

interface ArchitectureDiagramProps {
  nodes: ArchitectureNode[];
  flow?: string[];
  summary?: string;
  compact?: boolean;
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({
  nodes,
  flow,
  summary,
  compact = false,
}) => {
  const [activeId, setActiveId] = useState<string | null>(nodes[0]?.id ?? null);

  return (
    <div className="rounded-2xl border border-zinc-800/90 bg-[#0d0d10] p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/80 pb-3">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
          <Layers className="h-3.5 w-3.5 text-lime-400" />
          <span>System Architecture Diagram</span>
        </div>
        <span className="rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-400">
          Technical Pipeline View
        </span>
      </div>

      {summary && !compact && (
        <p className="mb-5 text-sm leading-relaxed text-zinc-400">{summary}</p>
      )}

      {/* Node Pipeline Grid */}
      <div
        className={`grid gap-3 ${
          nodes.length >= 5
            ? 'sm:grid-cols-2 lg:grid-cols-5'
            : nodes.length === 4
              ? 'sm:grid-cols-2 lg:grid-cols-4'
              : 'sm:grid-cols-3'
        }`}
      >
        {nodes.map((node, idx) => {
          const isActive = activeId === node.id;
          return (
            <div key={node.id} className="relative flex items-stretch">
              <button
                type="button"
                onClick={() => setActiveId(node.id)}
                className={`group flex w-full flex-col justify-between rounded-xl border p-3.5 text-left transition-all ${
                  isActive
                    ? 'border-lime-400/50 bg-lime-400/[0.06]'
                    : node.accent
                      ? 'border-zinc-700/80 bg-zinc-900/80 hover:border-lime-400/40'
                      : 'border-zinc-800/90 bg-zinc-950/70 hover:border-zinc-700'
                }`}
              >
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      {node.layer}
                    </span>
                    <Cpu
                      className={`h-3.5 w-3.5 ${
                        isActive || node.accent ? 'text-lime-400' : 'text-zinc-600'
                      }`}
                    />
                  </div>
                  <div className="font-display text-sm font-semibold text-zinc-100">
                    {node.label}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {node.sublabel}
                  </p>
                </div>
              </button>

              {idx < nodes.length - 1 && (
                <div className="hidden items-center justify-center px-1 text-zinc-600 lg:flex">
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Explicit Linear Execution Flow */}
      {flow && flow.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-zinc-800/70 bg-zinc-950/80 px-3.5 py-2.5">
          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            Data Flow:
          </span>
          {flow.map((step, i) => (
            <React.Fragment key={step}>
              <span className="font-mono text-xs text-zinc-200">{step}</span>
              {i < flow.length - 1 && (
                <ArrowRight className="h-3 w-3 text-lime-400/80" />
              )}
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
};
