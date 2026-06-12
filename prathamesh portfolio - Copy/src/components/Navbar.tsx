import { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const NAV_ITEMS = [
  { label: 'About',      href: 'about' },
  { label: 'Skills',     href: 'skills' },
  { label: 'Projects',   href: 'projects' },
  { label: 'Activities', href: 'activities' },
  { label: 'Contact',    href: 'contact' },
];

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // Only show sticky navbar after scrolling past hero
    const handler = () => {
      const heroH = document.getElementById('hero')?.offsetHeight ?? window.innerHeight;
      setVisible(window.scrollY > heroH * 0.8);
    };
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* ── Sticky pill (appears after hero) ─────────── */}
      <header
        className={`fixed top-4 inset-x-0 z-50 flex justify-center transition-all duration-500 ${
          visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <nav className="liquid-glass bg-black/80 rounded-full px-5 py-2.5 md:px-8 flex items-center gap-5 sm:gap-8 md:gap-10 shadow-2xl">
          {/* Logo */}
          <span
            className="text-sm font-semibold text-[#E1E0CC] mr-2 shrink-0"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            PI<sup className="text-[8px]">®</sup>
          </span>

          {NAV_ITEMS.map(item => (
            <button
              key={item.href}
              onClick={() => scrollTo(item.href)}
              className="text-[11px] sm:text-xs md:text-sm bg-transparent border-0 cursor-pointer transition-colors duration-200 hidden sm:block"
              style={{ color: 'rgba(225,224,204,0.75)' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#E1E0CC')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(225,224,204,0.75)')}
            >
              {item.label}
            </button>
          ))}

          {/* Theme toggle */}
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="text-[#E1E0CC]/70 hover:text-[#E1E0CC] transition-colors ml-2 shrink-0"
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>

          {/* Mobile hamburger */}
          <button
            className="sm:hidden text-[#E1E0CC]/80"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Menu"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </nav>
      </header>

      {/* ── Mobile fullscreen drawer ──────────────────── */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center gap-10 sm:hidden">
          {NAV_ITEMS.map(item => (
            <button
              key={item.href}
              onClick={() => scrollTo(item.href)}
              className="text-4xl text-[#E1E0CC]/80 hover:text-[#E1E0CC] bg-transparent border-0 cursor-pointer transition-colors"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
