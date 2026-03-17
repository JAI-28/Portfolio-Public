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
  company: string;
  role: string;
  period: string;
  bullets: string[];
};

export default function ExperienceItem({
  company,
  role,
  period,
  bullets,
}: Props) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      whileHover={reduceMotion ? undefined : { y: -2 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
    >
      <Card className="h-full border-muted">
        <CardHeader>
          <CardTitle className="text-lg">{role}</CardTitle>
          <CardDescription>
            {company} — {period}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="list-disc space-y-2 pl-5 text-sm">
            {bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </motion.div>
  );
}
