'use client';

import { motion, useReducedMotion } from 'framer-motion';
import AnimatedSection from '@/components/animated-section';
import { skillGroups } from '@/lib/data';

export default function SkillsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatedSection
      id="skills"
      title="Skills & Technologies"
      subtitle="Technologies I work with regularly"
    >
      <div className="space-y-6">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h3 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
              {group.title}
            </h3>

            <div className="flex flex-wrap gap-3">
              {group.skills.map((s) => (
                <motion.div
                  key={s.name}
                  whileHover={reduceMotion ? undefined : { y: -3, scale: 1.04 }}
                  transition={{ type: 'spring', stiffness: 250, damping: 18 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl 
                             bg-secondary/60 border border-border/50 
                             text-sm shadow-sm cursor-default
                             hover:bg-primary/10 hover:border-primary/30
                             hover:shadow-md"
                >
                  <span className="text-base">{s.icon}</span>
                  <span className="font-medium">{s.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
