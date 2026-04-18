'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import ThemeToggle from '@/components/theme-toggle';
import { motion } from 'framer-motion';

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 70);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      let current = '';
      for (const item of navItems) {
        const id = item.href.slice(1);
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2) {
            current = id;
          }
        }
      }
      setActiveSection((prev) => (prev !== current ? current : prev));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300
        ${
          scrolled
            ? 'border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/80 shadow-sm'
            : 'bg-transparent border-transparent'
        }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-4
          transition-all duration-300 ease-in-out transform
          ${scrolled ? 'py-3 scale-[0.98]' : 'py-6 scale-100'}
        `}
      >
        <a href="#" className="font-semibold tracking-tight text-balance group">
          <span className="text-primary text-2xl inline-block group-hover:-translate-y-0.5 transition-transform">
            Jayasai
          </span>
          {'  '}
          <span className="text-2xl inline-block group-hover:translate-y-0.5 transition-transform">
            Nagarajan
          </span>
        </a>

        {/* Desktop menu */}
        <nav className="hidden md:flex items-center gap-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.name}
                href={item.href}
                className="relative px-3 py-1.5 text-base font-medium transition-colors"
              >
                <span
                  className={`relative z-10 ${isActive ? 'text-primary font-semibold' : 'text-foreground/70 hover:text-foreground'}`}
                >
                  {item.name}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="navbar-active"
                    className="absolute inset-0 bg-primary/10 rounded-full"
                    transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
                  />
                )}
              </a>
            );
          })}
          <div className="ml-4 border-l border-border pl-4">
            <ThemeToggle />
          </div>
        </nav>

        {/* Mobile menu button */}
        <div className="md:hidden flex flex-row gap-2">
          <div className="w-10">
            <ThemeToggle />
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </Button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div
        className={`absolute md:hidden overflow-hidden transition-all duration-300 ease-in-out w-full ${
          isOpen ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <nav className="flex flex-col items-center gap-4 px-4 pb-4 pt-2 bg-background backdrop-blur border-b">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.name}
                className={`text-base transition-opacity ${isActive ? 'text-primary font-semibold' : 'opacity-80 hover:opacity-100'}`}
                href={item.href}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
