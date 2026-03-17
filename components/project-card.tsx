'use client';

import { motion, useReducedMotion } from 'framer-motion';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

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
  return (
    <motion.div
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <Card className="h-full overflow-hidden border-muted">
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <img
            src={image || '/placeholder.svg'}
            alt={`${title} preview`}
            className="h-full w-full object-cover"
          />
        </div>
        <CardHeader>
          <CardTitle className="text-lg">{title}</CardTitle>
          <CardDescription>{period}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">{description}</p>
          <div className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={t}
                className="rounded-full border bg-secondary px-2 py-0.5 text-xs text-secondary-foreground"
              >
                {t}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
