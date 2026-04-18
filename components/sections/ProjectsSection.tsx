'use client';

import { useState } from 'react';
import AnimatedSection from '@/components/animated-section';
import ProjectCard from '@/components/project-card';
import { Button } from '@/components/ui/button';
import { projects } from '@/lib/data';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const maxInitial = 5;
  const visibleProjects = showAll ? projects : projects.slice(0, maxInitial);

  return (
    <AnimatedSection
      id="projects"
      title="Projects"
      subtitle="Selected work"
      className="relative"
    >
      <motion.div layout className="grid gap-4 md:grid-cols-3">
        <AnimatePresence>
          {visibleProjects.map((p) => (
            <motion.div
              key={p.title}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard {...p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {projects.length > maxInitial && (
        <div className="mt-8 flex justify-center">
          <Button
            variant="outline"
            onClick={() => setShowAll(!showAll)}
            className="rounded-full shadow-sm hover:shadow-md transition-all gap-2"
          >
            {showAll ? (
              <>
                Show Less <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                +{projects.length - maxInitial} More Projects{' '}
                <ChevronDown className="w-4 h-4" />
              </>
            )}
          </Button>
        </div>
      )}
    </AnimatedSection>
  );
}
