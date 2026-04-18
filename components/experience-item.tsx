'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Building2, Calendar, ChevronRight, User } from 'lucide-react';

type Props = {
  company: string;
  role: string;
  period: string;
  bullets: string[];
  isLast?: boolean;
  isReversed?: boolean;
};

export default function ExperienceItem({
  company,
  role,
  period,
  bullets,
  isLast,
  isReversed,
}: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      className="relative md:grid md:grid-cols-[1fr_auto_1fr] md:gap-8 items-start group"
    >
      {/* Date (Desktop) */}
      <div
        className={`hidden md:flex pt-3 ${isReversed ? 'md:order-3 md:justify-start' : 'md:order-1 md:justify-end'}`}
      >
        <div className="flex items-center gap-2 bg-card/40 border border-border/50 px-4 py-2 rounded-full text-sm text-muted-foreground shadow-sm h-fit">
          <Calendar className="w-4 h-4 text-primary" />
          <span className="font-medium">{period}</span>
        </div>
      </div>

      {/* Center Column: Node & Line */}
      <div className="absolute left-0 top-0 md:relative md:flex flex-col items-center ml-2 md:ml-0 h-full md:order-2 z-10">
        {/* Glow Node */}
        <div className="w-12 h-12 shrink-0 rounded-xl border border-primary/50 bg-card text-primary flex items-center justify-center relative z-10 shadow-[0_0_15px_rgba(0,173,181,0.2)] dark:shadow-[0_0_15px_rgba(0,173,181,0.4)] transition-all duration-500 group-hover:scale-110 group-hover:bg-primary/10">
          <User className="w-5 h-5" />
        </div>

        {/* Connecting Line */}
        {!isLast && (
          <div className="absolute top-12 bottom-0 w-px bg-border group-hover:bg-primary/50 transition-colors duration-300" />
        )}
      </div>

      {/* Content */}
      <div
        className={`pb-10 md:pb-12 pl-16 md:pl-0 ${isReversed ? 'md:order-1' : 'md:order-3'}`}
      >
        {/* Date (Mobile) */}
        <div className="md:hidden flex items-center gap-2 text-sm text-muted-foreground mb-4 mt-3">
          <Calendar className="w-4 h-4 text-primary" />
          <span className="font-medium">{period}</span>
        </div>

        <Card className="bg-card/40 border border-border/50 p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group-hover:border-primary/30">
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight">
            {role}
          </h3>
          <p className="flex items-center gap-2 text-primary font-medium mt-2 text-base md:text-lg">
            <Building2 className="w-5 h-5" /> {company}
          </p>

          <ul className="mt-6 space-y-4">
            {bullets.map((b, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-muted-foreground group/item"
              >
                <ChevronRight className="w-5 h-5 text-primary shrink-0 mt-0.5 transition-transform group-hover/item:translate-x-1" />
                <span className="leading-relaxed text-[15px] md:text-base">
                  {b}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </motion.div>
  );
}
