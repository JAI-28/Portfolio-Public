'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Folder } from 'lucide-react';

type Props = {
  title: string;
  period: string;
  description: string;
  tags: string[];
  image: string;
};

export default function ProjectCard({
  title,
  period,
  description,
  tags,
  image,
}: Props) {
  const reduceMotion = useReducedMotion();
  const [showAllTags, setShowAllTags] = useState(false);

  const maxTags = 3;
  const visibleTags = showAllTags ? tags : tags.slice(0, maxTags);
  const hasMore = tags.length > maxTags;

  return (
    <motion.div
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="w-full h-full"
    >
      <Card className="h-full flex flex-col overflow-hidden border-muted">
        <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image || '/placeholder.svg'}
            alt={`${title} preview`}
            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>

        <CardHeader>
          <CardTitle className="text-xl md:text-2xl flex items-center gap-2">
            <Folder className="w-6 h-6 text-primary" />
            {title}
          </CardTitle>
          <CardDescription className="text-base font-medium opacity-80 mt-1">
            {period}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 flex-1 flex flex-col justify-between">
          <p className="text-base text-muted-foreground leading-relaxed">
            {description}
          </p>
          <div className="flex flex-wrap gap-2.5 pt-4 border-t border-border/30 mt-auto">
            {visibleTags.map((t) => (
              <span
                key={t}
                className="rounded-full border bg-secondary/50 px-3 py-1 text-sm text-secondary-foreground shadow-sm font-medium"
              >
                {t}
              </span>
            ))}
            {hasMore && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setShowAllTags(!showAllTags);
                }}
                className="rounded-full border bg-primary/10 text-primary px-3 py-1 text-sm shadow-sm font-medium hover:bg-primary/20 transition-colors"
              >
                {showAllTags ? 'Show Less' : `+${tags.length - maxTags}`}
              </button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
