import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, GraduationCap, ImagePlus } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';
import { Badge } from '../ui/Badge';

export const EducationCerts: React.FC = () => {
  return (
    <section
      id="education"
      className="border-b border-zinc-800/80 bg-[#0b0b0e] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="06 / Education & Certifications"
          title="Academic foundation & credential registry."
          description="Undergraduate Computer Science specialization alongside an extensible registry for AICTE and ICAC certificates."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Education Card */}
          {portfolioData.education.map((edu) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl border border-zinc-800/90 bg-[#111114] p-6 sm:p-7 lg:col-span-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-lime-400/30 bg-lime-400/10 text-lime-400">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-zinc-100">
                      {edu.degree}
                    </h3>
                    <div className="mt-0.5 text-sm font-medium text-lime-300">
                      {edu.specialization}
                    </div>
                    <div className="mt-1 text-sm text-zinc-400">
                      {edu.institution}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-y border-zinc-800/80 py-3.5">
                <Badge variant="default">{edu.duration}</Badge>
                <Badge variant="accent">CGPA {edu.cgpa}</Badge>
                <Badge variant="muted">{edu.location}</Badge>
              </div>

              <div className="mt-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Core Coursework &amp; Focus
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {edu.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-300"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Certifications Registry */}
          <div className="space-y-4 lg:col-span-6">
            {portfolioData.certifications.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="rounded-2xl border border-dashed border-zinc-800 bg-[#101014] p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-400">
                      {cert.imageSrc ? (
                        <Award className="h-5 w-5 text-lime-400" />
                      ) : (
                        <ImagePlus className="h-5 w-5 text-zinc-500" />
                      )}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-display text-base font-semibold text-zinc-100">
                          {cert.name}
                        </h3>
                        <Badge
                          variant={cert.status === 'configured' ? 'accent' : 'muted'}
                        >
                          {cert.issuer}
                        </Badge>
                      </div>
                      <p className="mt-1 font-mono text-xs text-zinc-500">
                        {cert.date}
                      </p>
                      {cert.note && (
                        <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                          {cert.note}
                        </p>
                      )}
                    </div>
                  </div>

                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1 font-mono text-xs text-lime-300 hover:border-lime-400/40"
                    >
                      <span>Verify</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>

                {cert.imageSrc && (
                  <div className="mt-4 overflow-hidden rounded-xl border border-zinc-800">
                    <img
                      src={cert.imageSrc}
                      alt={cert.name}
                      className="h-44 w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
