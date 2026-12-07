import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Settings2,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';

export const Contact: React.FC = () => {
  const { contactConfig, socialProfiles, identity } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');

  const socialIcons = {
    github: Github,
    linkedin: Linkedin,
    leetcode: Code2,
  };

  const copyEmail = async () => {
    if (!contactConfig.email) return;
    await navigator.clipboard.writeText(contactConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactConfig.formEndpoint) return;
    setFormState('sending');
    try {
      const res = await fetch(contactConfig.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: senderName, email: senderEmail, message }),
      });
      if (res.ok) {
        setFormState('sent');
        setSenderName('');
        setSenderEmail('');
        setMessage('');
      } else {
        setFormState('error');
      }
    } catch {
      setFormState('error');
    }
  };

  return (
    <section id="contact" className="bg-[#09090b] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="07 / Contact"
          title="Let's build something intelligent."
          description={contactConfig.availabilityNote}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Direct Profiles & Location */}
          <div className="space-y-4 lg:col-span-6">
            <div className="rounded-2xl border border-zinc-800/90 bg-[#111114] p-6">
              <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Direct Channels
              </div>
              <div className="mt-4 space-y-3">
                {socialProfiles.map((profile) => {
                  const Icon = socialIcons[profile.id];
                  return (
                    <a
                      key={profile.id}
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-zinc-800/90 bg-zinc-950/80 px-4 py-3 transition-colors hover:border-lime-400/40"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="h-4 w-4 text-lime-400" />
                        <div>
                          <div className="text-sm font-medium text-zinc-100">
                            {profile.name}
                          </div>
                          <div className="font-mono text-xs text-zinc-500">
                            {profile.handle}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime-400" />
                    </a>
                  );
                })}
              </div>

              <div className="mt-5 border-t border-zinc-800/80 pt-4 text-xs text-zinc-400">
                Based in <span className="text-zinc-200">{identity.location}</span>
              </div>
            </div>
          </div>

          {/* Editable Contact Configuration Panel */}
          <div className="lg:col-span-6">
            {contactConfig.formEndpoint ? (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-zinc-800/90 bg-[#111114] p-6 space-y-4"
              >
                <div className="font-display text-lg font-semibold text-zinc-100">
                  Send a Message
                </div>
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs text-zinc-400"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 focus:border-lime-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs text-zinc-400"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 focus:border-lime-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs text-zinc-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 focus:border-lime-400 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={formState === 'sending'}
                  className="inline-flex w-full items-center justify-center rounded-xl bg-lime-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-lime-300 disabled:opacity-50"
                >
                  {formState === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
                {formState === 'sent' && (
                  <p className="text-xs text-lime-300">Message sent successfully.</p>
                )}
                {formState === 'error' && (
                  <p className="text-xs text-red-400">
                    Unable to send right now. Please connect via LinkedIn.
                  </p>
                )}
              </form>
            ) : (
              <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#111114] p-6">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-lime-400">
                    <Settings2 className="h-4 w-4" />
                    <span>Editable Contact Configuration</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-zinc-100">
                    {contactConfig.email
                      ? 'Direct Email Configured'
                      : 'Email & Form Provider Pending Setup'}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {contactConfig.preferredChannelsNote}
                  </p>

                  {contactConfig.email ? (
                    <div className="mt-5 flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <Mail className="h-4 w-4 text-lime-400" />
                        <span className="font-mono text-sm text-zinc-100">
                          {contactConfig.email}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1 font-mono text-xs text-zinc-300 hover:text-white"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-lime-400" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    <div className="mt-5 rounded-xl border border-zinc-800/80 bg-zinc-950/90 p-4 font-mono text-xs text-zinc-400">
                      <div className="text-zinc-500">// src/data/portfolioData.ts</div>
                      <div className="mt-1">
                        contactConfig: &#123;
                        <br />
                        &nbsp;&nbsp;email: <span className="text-amber-300">null</span>,{' '}
                        <span className="text-zinc-600">// add verified email</span>
                        <br />
                        &nbsp;&nbsp;formEndpoint:{' '}
                        <span className="text-amber-300">null</span>{' '}
                        <span className="text-zinc-600">// add Formspree/API URL</span>
                        <br />
                        &#125;
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-zinc-800/80 pt-4">
                  <a
                    href={socialProfiles[1].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-lime-400 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-lime-300"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>Message on LinkedIn</span>
                  </a>
                  <a
                    href={socialProfiles[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:text-white"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
