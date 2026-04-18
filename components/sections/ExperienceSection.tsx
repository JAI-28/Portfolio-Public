'use client';

import AnimatedSection from '@/components/animated-section';
import ExperienceItem from '@/components/experience-item';
import { experience } from '@/lib/data';

export default function ExperienceSection() {
  return (
    <AnimatedSection
      id="experience"
      title="Experience"
      subtitle="Impact and responsibilities"
    >
      <div className="flex flex-col w-full mx-auto pt-8 md:pt-12">
        {experience.map((e, idx) => (
          <ExperienceItem
            key={e.company + e.role}
            {...e}
            isLast={idx === experience.length - 1}
            isReversed={idx % 2 !== 0}
          />
        ))}
      </div>
    </AnimatedSection>
  );
}
