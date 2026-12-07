import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Terminal } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Achievements', id: 'achievements' },
  { label: 'Contact', id: 'contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (!isHome) return;

      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: Math.abs(el.getBoundingClientRect().top - 120) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0] && offsets[0].top < 600) {
        setActiveSection(offsets[0].id);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    if (isHome) {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-zinc-800/80 bg-[#09090b]/85 backdrop-blur-md'
          : 'border-b border-transparent bg-[#09090b]/60 backdrop-blur-sm'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <Link
          to="/"
          onClick={() => handleNavClick('home')}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-lime-400 transition-colors group-hover:border-lime-400/50">
            <Terminal className="h-4 w-4" />
          </span>
          <div className="leading-none">
            <span className="font-display text-sm font-semibold tracking-tight text-zinc-100">
              {portfolioData.identity.name}
            </span>
            <span className="mt-0.5 block font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
              AI/ML & Software
            </span>
          </div>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              (isHome && activeSection === item.id) ||
              (!isHome && item.id === 'projects' && location.pathname.startsWith('/projects'));
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-zinc-900 text-lime-400'
                    : 'text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={portfolioData.socialProfiles[0].url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 font-mono text-xs text-zinc-200 transition-colors hover:border-lime-400/40 hover:text-lime-300"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/90 p-2 text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-zinc-800/80 bg-[#09090b]/95 px-4 pb-5 pt-3 backdrop-blur-md md:hidden">
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = isHome && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-zinc-900 text-lime-400'
                      : 'text-zinc-300 hover:bg-zinc-900/70 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] text-zinc-600">#{item.id}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
