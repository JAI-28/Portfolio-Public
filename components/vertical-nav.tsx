'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function VerticalNav() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      let current = 'home';
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2) {
            current = section.id;
          }
        }
      }
      setActiveSection((prev) => (prev !== current ? current : prev));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once to set initial state
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80, // Offset for header
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-3 p-2 bg-background/20 backdrop-blur-sm border border-border/30 rounded-full shadow-sm">
      <TooltipProvider delayDuration={100}>
        {sections.map(({ id, label }) => {
          const isActive = activeSection === id;
          return (
            <Tooltip key={id}>
              <TooltipTrigger asChild>
                <a
                  href={`#${id}`}
                  onClick={(e) => handleClick(e, id)}
                  aria-label={`Scroll to ${label}`}
                  className="relative p-2 flex items-center justify-center outline-none group"
                >
                  <div
                    className={`transition-all duration-300 rounded-full ${
                      isActive
                        ? 'w-3 h-3 bg-primary'
                        : 'w-2 h-2 bg-muted-foreground/40 group-hover:bg-primary/60 group-hover:scale-125'
                    }`}
                  />
                  {isActive && (
                    <motion.div
                      layoutId="vertical-nav-active"
                      className="absolute inset-0 border-2 border-primary rounded-full opacity-50"
                      transition={{
                        type: 'spring',
                        bounce: 0.2,
                        duration: 0.6,
                      }}
                    />
                  )}
                </a>
              </TooltipTrigger>
              <TooltipContent side="left" className="mr-2">
                <p className="text-sm font-medium">{label}</p>
              </TooltipContent>
            </Tooltip>
          );
        })}
      </TooltipProvider>
    </div>
  );
}
